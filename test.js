// Logic tests for Backplan. Run: node test.js
// Extracts the pure functions from index.html so the tests always
// exercise the exact code that ships.
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const pure = html.split('// PURE-START')[1].split('// PURE-END')[0];
const { backplan, classifyDays, parseImport, buildIcs, encodeState, decodeState, iso } =
  new Function(pure + '\nreturn { backplan, classifyDays, parseImport, buildIcs, encodeState, decodeState, iso };')();

let passed = 0;
function check(name, cond) {
  if (!cond) { console.error('FAIL: ' + name); process.exitCode = 1; }
  else { passed++; console.log('ok: ' + name); }
}

// Fits case: 8 work days, 2 protected, 1 buffer, 15 day window
const fit = backplan({
  start: '2026-12-20', deadline: '2027-01-03', bufferDays: 1,
  offDays: ['2026-12-24', '2026-12-25', '2027-01-01'],
  steps: [
    { name: 'a', days: 1 }, { name: 'b', days: 1 }, { name: 'c', days: 1 },
    { name: 'd', days: 1 }, { name: 'e', days: 2 }, { name: 'f', days: 1 },
    { name: 'g', days: 1 }
  ]
});
check('preset fits', fit.fits === true);
check('preset slack is 3', fit.slackDays === 3);
check('last step ends before buffer', iso(fit.placed[6].end) === '2027-01-02');
check('no work on protected days', fit.placed.every(s =>
  s.workDates.every(d => !['2026-12-24', '2026-12-25', '2027-01-01'].includes(d))));

// Infeasible case
const no = backplan({
  start: '2027-01-01', deadline: '2027-01-03', bufferDays: 0,
  offDays: [], steps: [{ name: 'big', days: 5 }]
});
check('infeasible detected', no.fits === false && no.slackDays === -2);

// Step spanning a protected day keeps its work day count
const span = backplan({
  start: '2026-12-20', deadline: '2026-12-27', bufferDays: 0,
  offDays: ['2026-12-25'], steps: [{ name: 'x', days: 3 }]
});
check('span skips protected day', JSON.stringify(span.placed[0].workDates) ===
  JSON.stringify(['2026-12-24', '2026-12-26', '2026-12-27']));

// Import parser
const imp = parseImport('- Research sources - 2 days\n- Outline - 1 day\nFirst draft (2 days)\n[ ] Final polish\n3 days: Build the board\n\n- Ship it | 1');
check('import count', imp.length === 6);
check('import days', JSON.stringify(imp.map(s => s.days)) === '[2,1,2,1,3,1]');
check('import names clean', imp[0].name === 'Research sources' && imp[4].name === 'Build the board');
check('import empty', parseImport('  \n\n').length === 0);

// Heatmap classification
const heat = classifyDays({
  start: '2026-12-20', deadline: '2027-01-03',
  offDays: ['2026-12-24', '2026-12-25', '2027-01-01'], placed: fit.placed
});
const kind = d => heat.find(h => h.date === d).kind;
check('heat protected', kind('2026-12-25') === 'off');
check('heat buffer', kind('2027-01-03') === 'buffer');
check('heat work', kind('2027-01-02') === 'work');
check('heat spare', kind('2026-12-20') === 'spare');

// Share link round trip, including unicode
const state = { goal: 'Essai café', steps: [{ name: 'écrire', days: 2 }] };
check('share round trip', JSON.stringify(decodeState(encodeState(state))) === JSON.stringify(state));

// Calendar file
const ics = buildIcs('Goal, with comma', fit.placed);
check('ics events', (ics.match(/BEGIN:VEVENT/g) || []).length === 7);
check('ics escapes comma', ics.includes('Goal\\, with comma'));
check('ics CRLF', ics.includes('\r\n'));

console.log(passed + ' checks passed');

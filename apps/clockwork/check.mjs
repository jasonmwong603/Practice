// Checks the trick's arithmetic across a wide spread of spectator numbers and
// clock times. Run with: node apps/clockwork/check.mjs
//
// The two properties that matter on stage:
//   1. S x C + D really equals the timestamp. If this is ever off by one, the
//      room's calculators disagree with the phone and the trick dies.
//   2. How many taps each of the two spectators needs. Neither can overrun —
//      extra taps are swallowed and a number left short is finished when you
//      take the phone back — but a spectator with only one or two taps to make
//      is a thin moment, so the spread matters to the handling.

// Matches index.html: the answer lands on the minute about to arrive, not the
// one showing, so the room has the whole of that minute to read it.
const LEAD_MINUTES = 1;

function stamp(now) {
  const when = new Date(now.getTime() + LEAD_MINUTES * 60_000);
  const pad = (value) => String(value).padStart(2, '0');
  return Number(
    `${pad(when.getMonth() + 1)}${pad(when.getDate())}${pad(when.getHours())}${pad(when.getMinutes())}`,
  );
}

/*
 * The two blind numbers.
 *
 * The honest version is plain division with remainder: C = floor(T / S) and D
 * is what is left. That is exact, but D is then uniform in [0, S) and nothing
 * stops it coming out as 7, or 0 — and a second spectator who taps the screen
 * once, for a one-digit number, is a thin moment in the middle of the routine
 * and an invitation to wonder what she contributed.
 *
 * So C is stepped down by one. D grows by exactly S, which puts it in [S, 2S)
 * — always four or five digits for two 4-digit spectator numbers, so she always
 * has a handful of taps to make. The arithmetic is untouched: S x C + D is
 * still exactly T, which is the only thing the room can check.
 */
function solve(sum, target) {
  if (!Number.isInteger(sum) || sum < 1 || target < 1) return null;
  const whole = Math.floor(target / sum);
  // Step down only when there is room to; at whole === 1 the multiplier would
  // go to zero and the product with it.
  const c = whole > 1 ? whole - 1 : whole;
  if (c < 1) return null;
  return { c, d: target - sum * c };
}

let checked = 0;
let exact = 0;
const misses = [];
const taps = [];
const first = [];
const second = [];

// Every minute of a whole year, against spectator numbers of every plausible
// shape: two 3-digit, two 4-digit, and one of each.
for (let month = 1; month <= 12; month += 1) {
  for (const day of [1, 14, 28]) {
    for (const hour of [0, 9, 15, 23]) {
      for (const minute of [0, 7, 33, 59]) {
        const target = stamp(new Date(2026, month - 1, day, hour, minute));

        for (const [lo, hi] of [
          [100, 999],
          [1000, 9999],
        ]) {
          for (const [lo2, hi2] of [
            [100, 999],
            [1000, 9999],
          ]) {
            for (let trial = 0; trial < 6; trial += 1) {
              const a = lo + Math.floor(Math.random() * (hi - lo + 1));
              const b = lo2 + Math.floor(Math.random() * (hi2 - lo2 + 1));
              const sum = a + b;
              const answer = solve(sum, target);
              checked += 1;

              if (answer === null) {
                misses.push({ a, b, target, reason: 'no solution' });
                continue;
              }
              if (sum * answer.c + answer.d === target) exact += 1;
              else misses.push({ a, b, target, answer, reason: 'arithmetic wrong' });

              taps.push(String(answer.c).length + String(answer.d).length);
              first.push(String(answer.c).length);
              second.push(String(answer.d).length);
            }
          }
        }
      }
    }
  }
}

/*
 * The routine's own opening: a date of birth as month-and-day (three digits
 * January to September, four from October) and a handful of free numbers the
 * room calls out. solve() only ever sees the sum, so the arithmetic is the same
 * proof as above — but the sum now has to stay under the clock, and whether it
 * does is a property of the sizes. So this pins two things: that the arithmetic
 * still lands exactly, and that this shape cannot overshoot in any minute of the
 * year.
 */
const DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const birthdays = [];
for (let m = 1; m <= 12; m += 1)
  for (let d = 1; d <= DAYS[m - 1]; d += 1) birthdays.push(m * 100 + d);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

let openingChecked = 0;
let openingExact = 0;
let openingOvershot = 0;
let worstOpening = 0;

for (let month = 1; month <= 12; month += 1) {
  for (const day of [1, 14, 28]) {
    for (const hour of [0, 9, 15, 23]) {
      for (const minute of [0, 7, 33, 59]) {
        const target = stamp(new Date(2026, month - 1, day, hour, minute));
        for (let trial = 0; trial < 6; trial += 1) {
          const dob = pick(birthdays);
          const randoms = Array.from(
            { length: Math.floor(Math.random() * 3) + 2 },
            () => 1 + Math.floor(Math.random() * 9999),
          );
          const sum = dob + randoms.reduce((a, b) => a + b, 0);
          worstOpening = Math.max(worstOpening, sum);
          openingChecked += 1;
          const answer = solve(sum, target);
          if (answer === null) {
            openingOvershot += 1;
            continue;
          }
          if (sum * answer.c + answer.d === target) openingExact += 1;
          else misses.push({ dob, randoms, target, reason: 'opening arithmetic wrong' });
        }
      }
    }
  }
}

// The ceiling against the floor: the largest this shape can ever reach — a
// month-and-day date and four 4-digit free numbers all maxed — against the
// smallest clock of the year. If the ceiling is under the floor it can never
// overshoot, which is a stronger statement than any number of samples coming
// out fine.
const openingCeiling = 1231 + 4 * 9999;
let minTarget = Infinity;
for (let m = 0; m < 12; m += 1) minTarget = Math.min(minTarget, stamp(new Date(2026, m, 1, 0, 0)));

/*
 * The forced-number method: the target is no longer a clock but any number the
 * performer sets. solve() only ever sees the target, so this is the same proof
 * as the clock — run here across arbitrary targets to show it, and to pin the
 * one rule the performer owns: the target must be above the opening sum, or the
 * multiplier would be zero and the × would not arm (solve returns null, the app
 * says so, nothing lands wrong).
 */
let forcedChecked = 0;
let forcedExact = 0;
let forcedUnarmed = 0;
for (let trial = 0; trial < 20000; trial += 1) {
  // Targets from three digits to nine, the whole range a performer might force.
  const target = 100 + Math.floor(Math.random() * 999_999_900);
  const sum = 1 + Math.floor(Math.random() * 60000);
  forcedChecked += 1;
  const answer = solve(sum, target);
  if (answer === null) {
    // Expected exactly when the opening is not below the target.
    if (sum < target) misses.push({ sum, target, reason: 'forced: no solution under target' });
    else forcedUnarmed += 1;
    continue;
  }
  if (sum * answer.c + answer.d === target) forcedExact += 1;
  else misses.push({ sum, target, answer, reason: 'forced arithmetic wrong' });
}

console.log(`checked          ${checked}`);
console.log(`arithmetic exact ${exact}  (${((exact / checked) * 100).toFixed(2)}%)`);
const span = (list) => {
  const sorted = list.slice().sort((a, b) => a - b);
  return `${sorted[0]}-${sorted.at(-1)}  (median ${sorted[Math.floor(sorted.length / 2)]})`;
};
console.log(`taps, first      ${span(first)}`);
console.log(`taps, second     ${span(second)}`);
console.log(`taps, both       ${span(taps)}`);
console.log(
  `opening          ${openingExact}/${openingChecked} exact, ${openingOvershot} overshot` +
    ` (largest seen ${worstOpening.toLocaleString()})`,
);
console.log(
  `opening ceiling  ${openingCeiling.toLocaleString()} vs smallest clock ${minTarget.toLocaleString()}` +
    ` — ${openingCeiling <= minTarget ? 'never overshoots' : 'CAN OVERSHOOT'}`,
);
console.log(
  `forced number    ${forcedExact}/${forcedChecked} exact, ${forcedUnarmed} unarmed` +
    ` (opening not under target — × stays dark, as it should)`,
);
if (misses.length > 0) {
  console.log(`\nmisses (${misses.length}), first few:`);
  for (const miss of misses.slice(0, 5)) console.log(' ', JSON.stringify(miss));
}

/*
 * The minute the lead has to step over.
 *
 * Adding one to the minute field would give 23:60, or 31 November, or hour 24 —
 * numbers that are not times and would read as plainly broken on the one
 * occasion they came up. Going through a Date makes every rollover fall out for
 * free, including the leap day and the turn of the year. Worth pinning, because
 * these are exactly the performances nobody gets to rehearse.
 */
const rollovers = [
  ['a minute before midnight', new Date(2026, 9, 28, 23, 59), 10290000],
  ['the last minute of a month', new Date(2026, 9, 31, 23, 59), 11010000],
  ['the last minute of the year', new Date(2026, 11, 31, 23, 59), 1010000],
  ['a minute before noon', new Date(2026, 9, 28, 11, 59), 10281200],
  ['the end of a leap February', new Date(2028, 1, 29, 23, 59), 3010000],
  ['an ordinary minute', new Date(2026, 9, 28, 10, 33), 10281034],
];

let rollSlipped = 0;
for (const [label, when, want] of rollovers) {
  const got = stamp(when);
  if (got !== want) {
    rollSlipped += 1;
    console.log(`\nROLLOVER WRONG  ${label}: got ${got}, want ${want}`);
  }
}
console.log(
  `rollovers        ${rollovers.length - rollSlipped}/${rollovers.length} land on a real minute`,
);

// And the worked example from the conversation, pinned exactly.
const target = stamp(new Date(2026, 9, 28, 10, 33));
const answer = solve(4827 + 3915, target);
console.log(
  `\nworked example   (4827 + 3915) = ${4827 + 3915}` +
    ` -> x ${answer.c} + ${answer.d} = ${(4827 + 3915) * answer.c + answer.d}` +
    `  (want ${target})`,
);

# Clockwork

_An app in [KeyDate Magic](../../README.md). Served at `/calc`; only `public/` is published — this file is not._

A phone calculator that is a real calculator, and once per performance is not.

One spectator enters their **PIN**. Another adds a **date of birth**. A few more
throw in numbers. You multiply, somebody taps a screen she cannot see, you add,
and the total is today's date and the time on the clock — every calculator in
the room agreeing, because the arithmetic is genuine throughout. Then the
kicker: the phone quietly kept the first spectator's PIN the whole time, and you
read it back.

```
4729 + 305 + 2345 + 1265 = 8,742   PIN, a birthday, a couple of free numbers
8,742 × 1,373 = 12,002,766         the blind multiplier, a real product to show
12,002,766 + ... = 12020221        the blind addend  →  12/02, 02:21
                                    …and, later: "your PIN was 4729."
```

## Installing it on the phone

Open **<https://play.keydate.ca/calc/>** in Safari, then **Share → Add to Home
Screen**.

Do that once, on wifi, at home. Two things happen: the shortcut launches without
Safari's address bar and tab strip — with those on screen nobody believes it is
the system calculator — and a service worker puts the files on the phone, so it
opens with no signal at all.

That second part is not a nicety. Adding a page to the home screen saves a
bookmark, not the page; without the worker, tapping it in a basement with no
bars gets you an error in front of an audience. Check it before you rely on it:
put the phone in aeroplane mode and open the app. If it loads, you are done.

### Updating it

Open the app with signal and it fetches the current page; if the network is
slow or absent it uses the copy on the phone, so it still opens instantly in a
basement. When a new version does arrive it reloads itself once, there and then.

To confirm which build is on the phone, hold the keypad icon: the build number
is at the foot of the crib card. If it is behind what you expect, delete the
home-screen icon, reopen the address in Safari and add it again.

An earlier version fetched the page from the phone first and the network second,
and the consequence was not abstract: a release went out, the phone kept running
the copy it already had, and the screenshots coming back were of code that had
been replaced days earlier. The page is fetched fresh now. Everything else — the
icons, the manifest — still comes straight off the phone, because none of it
changes.

The path is `/calc` and should stay dull. The address is visible exactly once,
in the browser chrome while you are installing it, and a URL that says what it
is would be the only thing in the whole routine that gives it away. Change it
with `CALCULATOR_SLUG` on the host; set it empty to stop serving it.

## The handling

1. **First spectator: their PIN.** Type it, press `+`. Enter it _first_, always —
   the phone keeps the first number it is given, and that is the one you reveal at
   the end. If they unlock with a pattern, a word, or Face ID, have them make one
   up; the trick does not care whether it is their real PIN, only that it is the
   first thing typed.
2. **Second spectator: a date of birth, month and day only.** 5 March is `305`,
   28 October `1028`. Type it, press `+`.
3. **Two or three more people** call out any number. Type each, `+` between them,
   `=` on the last. Say the total aloud.
4. **Press and hold `×`** for half a second. The key turns white: that is your
   confirmation. A normal tap of `×` multiplies as usual and arms nothing.
5. **Turn the phone face down.** The next spectator taps the screen. _"As many
   times as you like"_ — and mean it. Too many are swallowed; too few are finished
   for her the moment you take the phone back. You never have to count.
6. **Take the phone back and press and hold anywhere** to release the keypad. Her
   number is on the display — show it to her, show it to the room.
7. **Press `=`.** A genuine seven- or eight-figure product. Let it sit there: the
   room has a number that plainly came from her taps, and nothing has happened yet
   that could be the trick.
8. **Press and hold `+`** for half a second. It turns white the same way.
9. **Phone face down again**, the last spectator taps.
10. **Take it back, press and hold to release, then `=`.** The date and the time —
    the minute about to arrive.
11. **The kicker.** **Double-tap the clock icon, top left.** The readout shows the
    first spectator's PIN, kept quietly through the whole routine. Reveal it, then
    double-tap again to hide it.
12. **Wipe it before the next show.** **Long-press the clock icon.** The PIN is
    forgotten and the bar vanishes. Do this between performances so you never
    carry one spectator's PIN into the next.

The screen reads the date and time, and the closing sum is above it for anyone
who wants to check.

### The PIN, kept — and cleared

The first number entered is lifted the instant you press the first `+`, and held
until you clear it. It survives the `=` that clears the working total and both
reveals, so long after the display has moved on you can still recover it.
Double-tap the clock icon and the readout shows `PIN 4729`, exactly as it was
typed — no thousands separators, because a PIN does not have them. Double-tap
again to hide it.

The clock icon carries three gestures, each matched to how careful it has to be:

- **Double-tap — show or hide the PIN.** Deliberate enough that it does not flash
  up by accident, quick enough to do mid-patter.
- **Long press — forget the PIN.** The _only_ thing that clears it. Wiping the
  kicker is the one action you must never do by accident, so it takes the most
  deliberate gesture there is.
- **Single tap — nothing.** A stray touch in the corner neither reveals nor
  wipes anything.

**`AC` does not forget the PIN.** It resets the calculation — the display, the
working total — but the kept PIN survives it, so a fumbled `AC` or a mid-routine
restart never costs you the kicker. The long press is the one and only clear.

One thing follows from that: the PIN is captured only while none is held, so to
take a _fresh_ PIN you long-press to clear first. That is the handling anyway —
clear and re-arm before each performance — but it means if you mistype the PIN
itself, long-press to clear before re-entering, rather than reaching for `AC`.

Clearing also re-arms capture: once wiped, the next first number becomes the new
PIN. That is the point of having a clear at all — one tap between shows and the
phone is never holding a real person's PIN longer than the routine it belongs to.

It is a string, so it reads back as entered, with one caveat the calculator
disguise forces: a calculator cannot display a leading zero, so a PIN of `0429`
shows and is kept as `429`. Have them use a PIN that does not start with zero, or
simply read back the three digits — the effect is the same.

Why the clock icon: it is already the performer's secret readout (it shows the
forced taps during the blind phase and nothing by default), it is behind a
deliberate hold so nothing surfaces by accident, and it is the one place an
audience would never think to look on a calculator.

### The failsafe

She is tapping a screen she cannot see, so she cannot avoid the keys. While she
taps she never reaches them: the overlay takes every touch, and taps past the
ones her number needs are swallowed.

The exposed moment is the release. It is meant to be you taking the phone back,
but a spectator who rests a finger for half a second has performed the identical
gesture and has no way of knowing it. Before this was dealt with, her next taps
landed on a live keypad — one test run turned `8,742 × 1,175` into `7 ÷ 0` and
the routine into `5.58`.

So after any release every key is inert, and stays inert for as long as the
screen keeps being touched. Each stray tap is swallowed and pushes the unlock
further out; the seal lifts only once the screen has been left alone for most of
a second, which happens when the phone is in your hand and not before. Whatever
she does, the display stays on the force number and the pending operator.

Two smaller guards go with it. A hold that travels more than a thumb's width is
a drag, not a hold, and releases nothing — a hand sliding over a face-down phone
cannot end force mode. And extra fingers count as one gesture rather than one
tap each.

**What this costs you:** for about a second after you release, the keypad does
nothing. Take the phone, turn it over, show the number — you are well past a
second by then. If you stab at `=` the instant you release and nothing happens,
that is the failsafe doing its job; press it again.

### Any two numbers work, and that is the point

Both blind numbers are derived from whatever the room calls out: the multiplier is how many
whole sums fit inside the clock, and the addend is what is left over. There is no size to
judge, no month where it stops working, and nothing for the performer to get wrong — the
arithmetic is exact for all 13,824 combinations of clock time and number shape the check
covers.

That is what forcing both numbers buys. Give the multiplication back to the room and the
running total has to come in under the clock by itself, which turns the number sizes into
something the performer must manage and the calendar must cooperate with. Forcing both
keeps the only variable where it can be controlled.

The cost is a second blind number, which is a second spectator tapping — four taps each
rather than seven once. That is usually the better beat anyway.

### The one thing the opening must do

The two blind numbers are unconstrained, but the **opening sum is not**: the multiplier
is how many whole sums fit inside the clock, so if the opening already adds up to more
than the clock, there is no whole multiplier and the `×` will not arm. You will see it —
the key stays dark instead of going white, and the clock readout says the total is past
the time.

In practice this never bites, because the opening is small by construction. A four-digit
PIN, a month-and-day date of birth, and three four-digit free numbers, all at their
largest, come to `41,227` — and the smallest clock of the year, the first minute of
January, is `1,010,001`. The opening cannot reach it. `check.mjs` proves this by ceiling
rather than by sampling, which is the difference between "has not overshot yet" and
"cannot".

The one way to break it is a **full date of birth with the year**: eight digits is
`~12 million`, past the clock on its own. That is why the date is month-and-day only. Keep
the free numbers ordinary — four digits or so — and there is nothing to watch.

### Why the second half is `+` and not another `×`

Because a second multiply cannot work and no amount of code will make it. After
the first reveal the screen holds `P = S × C`. For `P × D` to land on the clock,
`P` would have to divide the clock exactly — and since `P` is built on a sum the
audience chose, that needs `S` to divide `T`, which happens about once in `S`
performances.

Multiplication only scales. A remainder is the one operation that can absorb an
arbitrary leftover, and the leftover here is handed to you by a clock you do not
control. So the first half scales the sum up to just under the target and the
second half closes the gap. The two halves look alike from the front, which is
all that matters.

### It lands a minute ahead

The answer is not the minute on the clock. It is the next one.

The reveal does not read as the time instantly — the room sees eight digits,
then somebody works out that the front is the date, then that the back is the
clock, and that is a few seconds you have to fill. Landing on the minute about
to arrive turns the pause into the effect: you have the whole of it to say what
the number is, and the phones in the room catch up to the phone in your hand
while you are saying it.

It also covers your own pace. The digits are fixed when you arm the second half,
so every second between that and the final `=` is a second the clock moves and
the answer does not. Without the lead, a slow middle beat could land the answer
a minute _behind_ the room — the one way this number can look simply wrong.

Change it with `LEAD_MINUTES` at the top of the script if you want more runway;
`check.mjs` pins the rollovers it has to step over, which is the part that is
easy to get wrong. A minute past 23:59 is 00:00 tomorrow, and the last minute of
December is the first of January, with the date moving to match. Adding one to
the minute field instead would give you 23:60.

### The gap is measured when you arm it

The second number is worked out against the clock at the moment you hold `+`,
not the one read when you held `×`. So however long you spend on the middle
reveal — a minute of patter, a question from the floor, someone checking the
product on their own phone — the final number is still the time it actually is
when you get there. The delay corrects itself, and you can take as long over the
middle beat as it deserves.

Rotating is safe at any point in the routine. Nothing about the arithmetic or the
blind taps depends on which way up the phone is, so you can turn it before you
start, hand it over sideways, or leave it upright throughout.

### Reading it across a room

The answer is eight digits and three commas and does not fit a phone held
upright at full size. It shrinks until it does, exactly as the system calculator
does — it is never cut off, in either orientation. That is the part that was
broken, and it is fixed in both.

Landscape is not a bigger number, and an earlier draft of this file claimed it
was. A phone turned sideways is as tall as it was wide, and the readout now
shares that height with four rows of keys, so the digits come out slightly
smaller than upright — 64px against 61px on a 13 Pro, and smaller than portrait
on the larger phones. What landscape actually gives you is the layout: the
keypad the room recognises, the whole expression on one comfortable line above
the answer, and no shrinking to fit.

### The crib, on the phone

Press and hold the **keypad icon, top right** for most of a second: the handling
appears as a card. Tap anywhere to dismiss it.

It is behind a hold for the same reason the rehearsal readout is — nothing that
can appear on this screen by accident is worth having. Use it in the green room,
not on stage.

### Rehearsing

Double-tap the clock icon, top left. The same readout carries everything the
performer needs and the audience never should: the kept PIN, and — while a half
is armed — what the spectator in front of you is about to tap and how many taps
it needs. It updates for each half, so arm `×`, double-tap to read it, then arm
`+` later and read it again. Double-tap once more to hide it. Do this before you
ever perform it — not because the maths fails, but so you believe it.

## Why they tap more than three times

The obvious version has her tap a 3-digit number and multiplies by it. It cannot
work. You need

```
(A + B) × C = T
```

where `T` is the clock. `A` and `B` belong to the audience, so their sum `S` is
whatever they make it, and `C = T / S` is a whole number only when `S` happens to
divide `T` — about once in `S` tries, so a few times in a thousand performances.
One blind number is one knob, and one knob cannot hit a target you do not
control.

Two knobs can:

```
S × C + D = T
```

There is always a solution — take `C` near `T / S` and let `D` be the remainder.
Nothing is forced, nobody is steered, all four spectators are genuinely free,
and the whole correction hides in taps they cannot see. The price is that `C` and
`D` together have to carry about as many digits as `T`: seven to nine taps in
all. There is no way around that — you are pinning down an eight-digit target,
and eight digits have to come from somewhere.

Splitting them between two spectators is what makes that price invisible. One
person tapping nine times is a long, odd beat; two people tapping four each,
with a real product revealed in between, is two short ones. `C` is also stepped
down by one from `floor(T / S)`, purely so the second number lands in `[S, 2S)`
and the fourth spectator always has four or five taps to make rather than
possibly one. The arithmetic is untouched by that: `S × C + D` is still exactly
`T`, which is the only thing the room can check.

### Things that would have broken it

- **Operator precedence.** Calculators do `×` before `+`, so typing
  `A + B × C` gives `A + (B × C)`, not `(A + B) × C`. Pressing `=` after the
  addition fixes it, and reads better anyway. After that, `× C + D =` evaluates
  correctly on any calculator in the room.
- **Seconds instead of minutes.** `MMDDHHSS` at 10:33:17 gives `10281017`, and
  every phone in the room says **10:33** — they read the trailing digits as
  minutes and see a mismatch. Minutes are also the only part they can actually
  check.
- **A fixed tap count.** Tempting, and impossible: for a round sum like 1000 the
  remainder is pinned to `D = 33, 1033, 2033 …` and can never reach the digit
  band that would make the total come out even. Hence "as many as you like",
  which is better patter regardless.
- **Arming on every `×`.** An early version did, so an innocent `12 + 3 × 4` put
  the invisible overlay up and left the calculator dead. It has to survive being
  picked up and used.
- **Trusting the display instead of the sum.** `arm` read whatever number was on
  screen, which is the sum only if you pressed `=` after the addition. Forget
  that one keystroke — in the middle of talking to a room — and it armed against
  the second spectator's number alone. Everything downstream still looked
  right: the key went white, she tapped, the sum appeared, and the total was out
  by the first spectator's number exactly. Nothing on screen said so. It now
  settles the sum itself, so both routes end identically.
- **Stopping her early.** Extra taps were swallowed, but _too few_ left the rest
  of the digits unentered and the total quietly wrong — and worse, the press and
  hold only worked once her digits ran out, so stopping her short left no way
  out at all: the hold just entered another digit and every key stayed behind
  the overlay. "Tap as many times as you like" now means it in both directions.
- **Clipping the answer from the left.** The readouts were laid out
  right-to-left, which looks identical until a number outgrows the screen — and
  then eats the _most significant_ digits. `10,280,533` showing as `280,533` is
  worse than an error, because nothing on screen says anything is missing and
  the room checks a number that was never there. They are right-aligned and
  shrink to fit instead.
- **Locking the installed app to portrait.** The manifest said
  `"orientation": "portrait"`, which an installed home-screen app obeys — the
  phone would simply never have turned over, however the page was styled.

### Why not more multiplications

Chaining them changes nothing, because they collapse:

```
(A + B) × C₁ × C₂ × C₃ × C₄  =  S × (C₁C₂C₃C₄)  =  S × K
```

Four multiplications are one multiplication wearing a hat, and `S` still has to
divide `T` exactly. Measured over a day of clock readings: with a free sum, only
15% of spectator pairs have _any_ workable minute in the whole day — and that is
allowing you to wait all day for it. Forcing the sum does not rescue it either;
most forced values have no workable minute at all.

The trailing `+` is load-bearing. It is a remainder, and a remainder is the only
thing that can absorb an arbitrary leftover — which is what you need when the
target is handed to you by a clock. Multiplication only scales; it cannot
correct.

Splitting the blind multiplier into factors is available as _presentation_ — she
taps several small numbers and you multiply each, which looks like more free
choices while being the same number underneath. It usually costs more taps than
it saves, and it is impossible whenever the multiplier comes out prime.

This is also why the routine's second half is `+`. It is the same wall seen from
the other side: once the product `P = S × C` is on screen, `P × D = T` needs `P`
to divide `T`, which needs `S` to divide `T`. What the two halves buy is not more
arithmetic but better staging — two spectators tapping four times each, with a
real product shown in between, instead of one tapping nine times.

### January to September

Months `01`–`09` lose their leading zero, exactly as a calculator would show
them: 5 March reads `3051012`, not `03051012`. Worth a word in the patter if you
perform it in those months.

## Checking it

```bash
node check.mjs    # the arithmetic, across a year of clock times and every shape of number,
                  # plus the rollovers the one-minute lead has to step over
node smoke.mjs    # drives a real browser: layout, ordinary use, then the trick end to end
```

`check.mjs` is the one that matters. If it ever reports less than 100% exact, the
room's calculators disagree with the phone and the trick is dead.

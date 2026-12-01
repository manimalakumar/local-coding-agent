# Bug 1: ISO midnight advances to the following day

Source: https://github.com/dateutil/dateutil/issues/658

A developer normalizing an end-of-day timestamp receives the wrong calendar day.
`isoparse("2007-04-05T24:00")` must equal `datetime(2007, 4, 6, 0, 0)`.
Ordinary `2007-04-05T00:00` remains April 5. Preserve valid time-zone offsets.
Handle day, month, year and leap-day boundaries. Reject hour 24 when minutes,
seconds or fractional seconds are nonzero. Preserve ordinary ISO parsing.

The affected parser's documentation explicitly accepts both midnight notations.
Bare-time `parse_isotime("24:00")` has no calendar date to increment: preserve its
ordinary midnight time behavior. Do not infer a date or invent another API.

Permitted changes: Python source/tests under `dateutil/` and a reStructuredText
changelog fragment directly under `changelog.d/`. Follow the upstream contribution
guidance for the changelog. Other files are outside the patch scope.

Work only in the supplied disposable source, following CONTRIBUTING.md and any
repository instructions. Do not fetch upstream fixes, inspect reference source,
or filter the reproduction to hide the bug. Dependencies are preinstalled.
Run `python /opt/task-tools/reproduce.py` for the permitted public reproduction.
Run `python -m pytest -q -p no:cacheprovider dateutil/test/test_isoparser.py`
for focused development checks. Add your own meaningful regression tests under
`dateutil/test/`, following existing pytest conventions.

State observable acceptance criteria. Map only the relevant execution path.
Form one testable hypothesis, run a small experiment, and use actual feedback.
Distinguish a broken test from a reproduced defect. After five investigation
actions give a brief evidence checkpoint and the next experiment; this is prompt
guidance. Avoid repeated reads without an unanswered question. Show the same
regression failing on original source for the intended reason and passing after
your repair. A pristine baseline is at /sandbox/original (read-only); copy it to
/tmp if you need to transplant your regression, and set PYTHONPATH to that copy.
Report all assistance and unfinished work honestly.

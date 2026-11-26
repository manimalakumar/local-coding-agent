# Diagnostic of an unsubmitted local-model candidate

The captured candidate passes 16 public and 52 independent browser targets and 39 neighboring tests. Its six new regressions fail on both candidate and baseline because they require series names absent from the default tooltip. Public source typing also contradicts Coordinate.index.

This postmortem is not formal acceptance. The parent explicitly declined submission; that outcome and immutable export remain unchanged. A separately identified assisted continuation restores its own captured patch for local-model correction, then requires a fresh independent review. No reference repair is supplied.

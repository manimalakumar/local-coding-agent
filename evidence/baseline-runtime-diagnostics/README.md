# Trusted baseline runtime observations

This is separate trusted preparation, not an agent patch or fixed-release control. Console-only instrumentation at the two item-activation reducers records actual hover/click action inputs and registered series configurations. The unmodified public fixture still fails all 16 unrelated-series assertions, with zero page errors.

Both registered series and their selected-item action carry an undefined data key. The action also carries a series-local index and point coordinate. These are observations; they do not prove a unique root cause or repair. No fixed implementation, hidden acceptance fixture or model inference was used.

The instrumentation diff adds logging only. It is never applied to the measured affected checkout. The active measured attempt did not receive these observations. Any future attempt receiving them must explicitly record that preparation assistance.

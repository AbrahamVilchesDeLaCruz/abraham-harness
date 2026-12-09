# Performance as experienced on the screen

Check the critical task under a cold load, a slow connection and representative CPU constraints. A quiet screenshot can hide late content or an unresponsive control. Record the route, state, conditions and trace or measurement. Treat a single lab run as diagnostic evidence. Field data, when available, shows what users experience across visits.

| Observation | Investigate | Intervention and verification |
|---|---|---|
| Product information appears late | Identify the actual Largest Contentful Paint (LCP) element and inspect discovery, transfer and render delay. | Expose the main content early. Size image candidates for their display width. Avoid lazy-loading an above-the-fold LCP image. Compare the waterfall and LCP before and after. |
| The payment control moves as media or status loads | Inspect layout-shift entries and identify what expanded above the displaced control. | Reserve a media aspect ratio, use a realistically sized placeholder, and choose compatible font fallbacks. Replay loading with cache disabled and watch the button's position. |
| Filtering a large order list feels sticky | Inspect interaction input delay, event processing and the delay to the next paint. | Acknowledge the control immediately, avoid mounting hidden duplicates, batch rendering work and defer unrelated work. Verify rapid changes, keyboard input and focus retention. |
| A long gallery exhausts bandwidth or stalls scrolling | Compare actual display size, downloaded bytes and the number of images decoded at once. | Supply responsive images, defer below-the-fold media, preserve intrinsic dimensions and load heavy optional viewers on demand. Check that the first visible item still loads promptly. |
| A transition drops frames | Profile the interaction while it runs, including repeated use and reduced motion. | Prefer simple compositor-friendly changes when motion explains state. Remove decorative work that competes with input. Verify the same task without motion. |

The Core Web Vitals reference points for a good experience are LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1 at the 75th percentile, segmented by device class. Use project budgets when tighter and distinguish lab timings from population measurements. Static captures cannot substantiate a Core Web Vitals claim. [LCP](https://web.dev/articles/optimize-lcp), [INP](https://web.dev/articles/optimize-inp) and [CLS](https://web.dev/articles/optimize-cls).

## Choose a loading treatment

Render useful stable content progressively before optional enrichment. Reserve known media dimensions. Use a skeleton for a predictable structure and meaningful wait; match the final geometry, hide decorative bones from assistive technology and avoid indefinite shimmer. When the result shape is unknown, prefer an explicit loading status with recovery on error. Use optimistic UI for reversible, low-risk actions with a clear rollback and retry; wait for confirmation before announcing a payment or irreversible completion. Compare the cold and warm flow, font swap, rapid repeated input and reduced motion.

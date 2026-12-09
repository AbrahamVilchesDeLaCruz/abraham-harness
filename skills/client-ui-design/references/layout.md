# Layout primitives, spacing ownership and intrinsic responsiveness

Pick a layout relationship before choosing a UI component. A primitive can be an existing class or a few declarations on a semantic element. These names describe behavior. Introduce a shared implementation only when callers share a stable contract. [Every Layout on composition](https://every-layout.dev/rudiments/composition/).

| Primitive | Contract and suitable example | Failure to test |
|---|---|---|
| Stack | Lay out siblings along the block axis with one parent-owned gap. Stack payment field groups. | A child's outer margin doubles the gap. |
| Cluster | Wrap a sequence of intrinsic-width items with row and column gaps. Use for order filters. | Long labels push the last action outside its parent. |
| Grid | Align comparable items in two dimensions. Add product columns only while a tile's content fits. | A tall description stretches unrelated controls. |
| Split | Give complementary regions explicit proportions and a collapse order. Pair an editable order and preview. | At the first tight width both panes become unusable. |
| Sidebar | Keep one supporting track bounded and let the main region take the remainder. Show product facets beside results. | The rail crowds the results when its labels grow. |
| Center | Bound and center a region with automatic inline margins. Set a reading measure inside a guide. | Centering the container also centers paragraphs. |
| Container | Own the page's maximum inline size and outer gutters. Align an order heading and its list. | Nested containers apply the gutter twice. |
| Section | Own the vertical boundary at a change of topic. Group payment history beneath the current balance. | A heading's margin repeats the section's own padding. |
| Frame | Reserve a media aspect ratio. Fit an entire product diagram or crop a decorative photo deliberately. | Cropping removes labels or the subject's focal point. |
| Cover | Vertically arrange a focal item and optional top/bottom content in a deliberately immersive region. | Long copy or landscape phones push entry actions out of reach. Allow growth. |
| Switcher | Let peers switch from adjacent to stacked when their combined minimum widths and gap no longer fit. Compare two shipping options. | A breakpoint follows the viewport while the component sits in a narrow pane. |
| Reel | Scroll an intrinsically horizontal sequence within its region. Use for product detail thumbnails with visible continuation and keyboard access. | A hidden last item or body-wide horizontal scroll. |
| Box | Own a surface's internal inset and optional boundary. Use for one order warning with distinct contents. | A stack of decorative boxes spends width on padding. |

## Assign one owner per boundary

The shell owns outer gutters. The section controls the transition to the next subject. The layout parent owns sibling gaps. A component owns its internal padding. Text flow owns paragraph rhythm. A reusable payment field can have padding around its input and a label-to-input gap. Its distance from the next field belongs to the form. A component with a hard-coded bottom margin breaks when reused as the last item in a dialog.

Inspect the computed box model from one visible edge to the next. List each contributor (container inset, child margin, track gap, line box). Temporarily remove each, then assign responsibility to the smallest parent that knows both neighbors. Use logical block/inline properties and existing scale roles. Preserve intentional optical offsets and spacing required for focus and touch. [Carbon spacing guidance](https://carbondesignsystem.com/elements/spacing/overview/).

## Choose the point of reflow from content

1. Put the longest supported title, action and formatted amount in the narrowest host. Let items wrap and text-bearing regions shrink. Avoid stretching media or giving text a fixed block size.
2. Grow the region until two items can use their intended minimum widths plus a gutter. Use flexible tracks or wrapping first. For example, a product list can use `repeat(auto-fit, minmax(min(100%, var(--product-tile-min)), 1fr))` with a project-defined minimum. A flexible text track beside a fixed action can use `minmax(0, 1fr) auto`. Allow an unusually long identifier to wrap where appropriate.
3. Choose a container query if the same component appears in a sidebar and the page body. Choose a viewport query for a shell-wide change, such as persistent navigation. Record the observed failure that motivates either. At wide widths constrain prose, then use available space for meaningful comparisons or related regions.
4. Keep source, reading and keyboard order coherent when regions move. Test below, at and above the switch, with one and many records, text zoom, narrow landscape and intermediate widths. Keep intrinsically two-dimensional data scrollable inside its own labeled region. [MDN container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) and [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

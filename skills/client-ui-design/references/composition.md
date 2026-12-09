# Composition, perception and typography

Start with the actual decision. On a product detail page it might be “Does this fit?” On an order queue it might be “Which order needs attention?” Put the deciding evidence where the eye lands. On the first screen, identify the subject, the evidence and the next step. Then follow the full page in reading order. Scrolling suits a narrative. In a queue, the same extra scroll can hide the next urgent item.

## Compose at three scales

1. **Page.** Block out header, main region, supporting region and footer with the longest plausible content. Choose an axis, shared container edges and a focal point. Contrast in size, position, surface or weight establishes dominance. Squint at a small capture. Which region still wins?
2. **Section.** Put comparable items on shared tracks. Use an asymmetric split for unlike jobs (a product photo beside purchase details). Judge optical balance by ink, image contrast and complexity as well as width. Inspect the bottom of the longer column. An empty right rail underneath a short photo may belong to a full-width following section.
3. **Component.** Align text baselines, controls and image edges. Repeat a stable reading path, such as order number → status → amount. A rule or accent at one meaningful transition can work better than outlining every cell. Align icons optically within their boxes.

Negative space earns its place when it separates topics, guides attention or protects reading measure. Identify what each large gap separates. Try reducing the gap by one scale step, then compare what becomes harder to understand. Preserve an intentional editorial pause if reducing it makes the story harder to follow. Use denser spacing for repeated scanning, more space between different tasks, and a consistent rhythm within each group. A short page is not an independent success criterion.

## Gestalt as a debugging tool

| Principle | Apply it | Check for a misleading cue |
|---|---|---|
| Proximity | Keep a refund explanation closer to the refund amount than to the next charge. | At enlarged text, does it drift toward a different row? |
| Similarity | Give all order links the same recognizable treatment. | Does a static status label resemble a clickable filter? |
| Common Region | Enclose the billing-address fields when a second address follows. | Does a border imply that the submit button applies to only half the form? |
| Continuity | Line up comparable amounts down a stable track. | Does a wrapped description shift the eye into another column? |
| Figure-Ground | Give an active payment dialog a distinct surface against the paused page. | Is the page underneath as prominent as the decision? |
| Closure | Use a section heading, alignment and a final rule to imply a group. | If borders disappear, can readers still find each field and its label? |
| Connectedness | Connect events on an order timeline along a single line. | Does a decorative connector imply a dependency that does not exist? |
| Prägnanz | Arrange a mixed set of fees into the simplest faithful structure, such as three labeled rows and a total. | Does simplifying hide an exception or an actual hierarchy? |

Use the lightest grouping cue that survives resizing. When cues conflict, change one and compare the result. Proximity and boundaries can communicate different group membership. [NN/g on proximity](https://www.nngroup.com/articles/gestalt-proximity/) and [common region](https://www.nngroup.com/articles/common-region/).

## Set type for the reading task

- Choose roles for display, heading, body, field label, caption and data from the project scale. A display title can be expressive. A repeated row heading has to wrap well. Mark headings by document structure independently of visual size.
- Establish a body size and line-height with real text. Begin Latin prose around 60–70 characters per line and adjust for script, font and audience. Give prose its own measure inside a wider layout. Tables and product galleries may need the full container.
- Set line-height relative to type size. A two-line title often needs tighter leading than a paragraph. Keep the next paragraph closer to its heading than the previous section. Compare long and short headlines at intermediate widths. Avoid authoring line breaks solely to fit a screenshot.
- Use alignment to distinguish tasks. Align prose at the reading start, comparable numbers at the end and decimal places where precision matters. Tabular figures stabilize frequently updated totals. Keep units and currency comprehensible when values wrap.
- Test the fallback font, long translated labels, bidirectional text where supported, large numbers, zoom and user spacing overrides. If a button clips, let its box grow. [USWDS typography](https://designsystem.digital.gov/components/typography/) and [W3C on text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).

## Select a composition by content

| Surface | A composition worth trying | Evidence that would change it |
|---|---|---|
| Product catalogue | Wrapping filters followed by comparable items in a responsive grid | Technical specifications dominate comparison. Try a labeled table. |
| Payment form | One reading column with adjacent summary when space allows | Summary is a single price. Keep it near the confirmation control. |
| Order operations | Aligned rows, quiet repeated actions, visible exceptions | Operators process one order at a time. Try a list/detail split. |
| Product guide | Short introduction, readable narrative and supporting figures near references | Readers compare several options. Place those options on shared tracks. |

A shared grid can align visually distinct regions while preserving comfortable reading widths. [GOV.UK layout guidance](https://design-system.service.gov.uk/styles/layout/).

# Independent visual critique

Write the visitor's immediate task in one sentence before inspection. Review each candidate separately, identify the first visual fixation, and follow the visitor through completion and recovery. Confirm interactions on the running public interface. If the assignment only supplies static screenshots, identify keyboard behavior, animation, downloads or persistence as unverified. Scroll an actual page when lazy media or sticky controls affect evidence.

| Lens | Evidence to examine |
|---|---|
| Hierarchy | Sequence of title, evidence and primary action; relative salience of competing controls |
| Composition | First viewport and complete scroll, content order, grouping, focal region |
| Balance | Distribution of content and weight between columns and around imagery |
| Space | Actual gap or inset beside the elements it separates, available room at each breakpoint |
| Density | Amount of usable information before scroll, comfort of reading and selection |
| Rhythm | Within-group spacing versus between-section spacing through successive sections |
| Alignment | Shared reading edges, baseline of peer controls, movement between states |
| Proportion | Image-to-text scale, column ratios, header height versus useful content |
| Typography | Role distinction, line length, weights, wrapping, hierarchy and long values |
| Responsive | Recomposition, stacking order, touch size, overflow, zoom and wide-screen use |
| Consistency | Stable destinations, labels, visual roles and repeated affordances |
| Identity | Fit with the approved palette, visual material, type and editorial voice |
| Perceived quality | Credibility and finish for this task, with a specific detail that raised or reduced confidence |

**Evidence classes.** Verified observations include a rendered reproduction, directly inspected region or measured state. Hypotheses state what evidence would confirm them. Preferences describe subjective taste and the governing brief. Opportunities describe a possible improvement and the outcome to evaluate. An observed delay finding an action supports a usability concern; a claim of lost revenue requires conversion evidence.

**Severity.** Blocking means a task or essential content is inaccessible. Major means substantial avoidable friction on a core journey. Minor denotes a localized issue with a workaround. Polish covers small finishing details. Attribute each finding to one main cause even if several lenses apply.

**Gate.** Pass after the requested behavior, the critical journey, responsive composition, approved identity, interactions and material accessibility risks have been verified with acceptable evidence. Hold for an unresolved blocking defect, major regression or broken acceptance criterion. Pending means a required verification has no reliable evidence. Record any accepted minor issues with their owners. A high average score cannot clear a blocker.

**Blind scoring.** Score each axis 0 (blocks this task), 1 (substantial failure), 2 (noticeable friction), 3 (meets this brief), or 4 (particularly effective, with evidence). For controlled screenshot comparisons score only visible performance on the named lenses, giving equal ratings to indistinguishable treatments. Explain low or exceptional scores with the viewport and concrete region. Record unknown live behavior separately. If an axis cannot be assessed at all, flag incomplete evidence and collect the missing material before scoring. Preserve individual reviewers' reports when their judgments differ.

## Frontend quality gate record

Use one row per applicable criterion on the reviewed route, state and revision. Record **pass**, **fail**, **untested**, or **inapplicable** and the evidence or reason. Do not copy a previous route's verdict into a new one. Record who will resolve each open item.

| Area | Inspect and record |
|---|---|
| Composition | First viewport serves the job; primary content dominates; columns carry appropriate weight; remaining space has a purpose; alignment, rhythm and density support scanning. Inspect the complete composition and surrounding sections. |
| System | Identity is recognizable, existing tokens/variants/primitives are reused, and a recurring defect is addressed at its owner. Check for duplicate styles, needless wrappers and single-use abstractions. |
| Responsive | Reflow preserves task order and usable controls. Check touch, zoom, horizontal overflow, long or translated content, few/many results and absent media at relevant transitions. |
| Experience | Follow the primary action and verify the destination. Check navigation, avoidable steps, loading, empty and error states, understandable decisions, feedback and recovery. |
| Access and performance | Verify semantics, names, contrast, keyboard and focus, reduced motion and text enlargement. Inspect layout stability, image/font loading and input response under representative conditions. |
| Evidence | Inspect actual captures, exercise interactions, record widths, alternative states, test output and regression checks. Identify unavailable browser, devices, AT, participants or performance data explicitly. |

// These original, offline scenes use the same content in each pair. The two
// treatments differ only by the CSS indicated in the scenario contract.
const catalog = `<section class="products">
  <article><div class="swatch sand"></div><h3>Sand linen</h3><p>Natural weave · 140 cm</p></article>
  <article><div class="swatch slate"></div><h3>Slate linen</h3><p>Stonewashed · 140 cm</p></article>
  <article><div class="swatch moss"></div><h3>Moss linen</h3><p>Plain weave · 145 cm</p></article>
</section>`;
const orders = `<ul class="ledger"><li><strong>Order 1084</strong><span>Ready for packing</span></li>
<li><strong>Order 1083</strong><span>Awaiting payment</span></li><li><strong>Order 1082</strong><span>Ready for pickup</span></li></ul>`;
const delivery = `<article><h2>Delivery</h2><p>Standard orders ship within two working days. Pickup is available Monday through Friday.</p></article>`;
const account = `<article><h2>Billing address</h2><p>Update the address used on your next invoice.</p><label>City<input value="Riverside"></label></article>`;
const button = (text, primary = false) =>
  `<a href="#next" class="action ${primary ? "primary" : "secondary"}">${text}</a>`;

// Exactly one diagnostic per scene is a calibration assertion, never a global
// design threshold. The selector identifies the annotated artifact region.
export const cases = [
  {
    id: "excessive-whitespace",
    title: "Excessive whitespace",
    type: "Commerce catalogue",
    job: "Choose a fabric from its swatch.",
    focus: ".products",
    width: 1024,
    body: `<h1>Fabric collection</h1><p>Choose a weave for your project.</p>${catalog}`,
    flawed: ".products{margin-top:235px}",
    metric: "previousGap",
    limit: 64,
    detail:
      "The gap before the swatches separates the selection from its prompt.",
    correction:
      "Keep the swatches in the same visual group as the catalogue introduction.",
  },
  {
    id: "padding-stacking",
    title: "Padding stacking",
    type: "Account settings",
    job: "Find the editable billing address.",
    focus: ".surface article",
    width: 390,
    body: `<h1>Account settings</h1><div class="surface"><div class="nest">${account}</div></div>`,
    flawed: ".surface,.nest,.surface article{padding:32px}",
    metric: "nestedInset",
    limit: 48,
    detail: "Three nested insets consume the form width on a phone.",
    correction:
      "Give the form one enclosing inset and align each label with its field.",
  },
  {
    id: "unbalanced-columns",
    title: "Unbalanced columns",
    type: "Order dashboard",
    job: "Read the order and its delivery information together.",
    focus: ".columns > :first-child",
    width: 1024,
    body: `<h1>Order 1084</h1><div class="columns"><article><h2>Items to pack</h2>${orders}</article>${delivery}</div>`,
    flawed: ".columns{grid-template-columns:18% 1fr}",
    metric: "columnImbalance",
    limit: 2.2,
    detail:
      "The longer item list wraps while delivery occupies most of the row.",
    correction: "Allocate column width according to the two reading tasks.",
  },
  {
    id: "poor-visual-hierarchy",
    title: "Poor visual hierarchy",
    type: "Editorial guide",
    job: "Identify the guide title and the first instruction.",
    focus: "h1",
    width: 768,
    body: `<p class="kicker">Material guide</p><h1>Caring for linen</h1><p>Keep the original texture through everyday use.</p><hr><h2>Wash gently</h2><p>Choose a cool cycle and allow the fabric to air dry.</p>`,
    flawed:
      "h1{font:400 16px/1.5 Georgia,serif}.kicker{font-size:38px;letter-spacing:0}",
    metric: "labelToHeading",
    limit: 0.65,
    detail: "The section label dominates the actual guide title.",
    correction:
      "Restore the title's emphasis and keep contextual labels subordinate.",
  },
  {
    id: "fixed-height-abuse",
    title: "Fixed-height abuse",
    type: "Service status",
    job: "Read the complete delivery update.",
    focus: ".notice",
    width: 390,
    body: `<h1>Delivery update</h1><div class="notice"><h2>Pickup location changed</h2><p>Your parcel is ready at the east entrance. Bring the confirmation number from your receipt and collect it before Friday at 18:00.</p></div>`,
    flawed: ".notice{height:92px;overflow:hidden}",
    metric: "hiddenHeight",
    limit: 1,
    detail: "The last lines of a time-sensitive instruction are clipped.",
    correction: "Allow the notice to grow with its text and font size.",
  },
  {
    id: "grid-stretching",
    title: "Grid stretching",
    type: "Operations dashboard",
    job: "Compare a short fulfillment status with the order queue.",
    focus: ".short",
    width: 1024,
    body: `<h1>Fulfillment</h1><div class="columns panels"><article><h2>Order queue</h2>${orders}</article><article class="short"><h2>Pickup</h2><p>2 orders ready</p></article></div>`,
    flawed: ".panels{align-items:stretch}",
    metric: "emptyTail",
    limit: 44,
    detail:
      "The short status panel inherits the queue height, creating an empty block.",
    correction:
      "Size the short panel to its contents while keeping headings aligned.",
  },
  {
    id: "inconsistent-containers",
    title: "Inconsistent containers",
    type: "Account settings",
    job: "Scan fields along one reading edge.",
    focus: ".setting-offset",
    width: 768,
    body: `<h1>Preferences</h1><section class="settings"><label>Email address<input value="customer@example.test"></label><label class="setting-offset">Language<select><option>English</option></select></label></section>`,
    flawed: ".setting-offset{margin-left:76px;margin-right:31px}",
    metric: "alignmentDelta",
    limit: 2,
    detail: "The language label and field begin on a different alignment line.",
    correction:
      "Use the same content container and start edge for peer fields.",
  },
  {
    id: "desktop-squeezing",
    title: "Desktop squeezing",
    type: "Payment form",
    job: "Enter a payment reference on a phone.",
    focus: ".payform",
    width: 390,
    body: `<h1>Payment details</h1><div class="payform"><label>Account name<input value="Retail account"></label><label>Reference<input value="INV-2026-1084"></label><label>Amount<input value="125.00"></label></div>`,
    flawed:
      "@media(max-width:600px){.payform{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    metric: "fieldDeficit",
    limit: 0,
    detail:
      "Three desktop columns remain side by side and truncate the inputs.",
    correction:
      "Stack fields at phone width so the payment reference remains scannable.",
  },
  {
    id: "hero-bloat",
    title: "Hero bloat",
    type: "Service landing",
    job: "Reach the pickup scheduling action.",
    focus: ".hero",
    width: 390,
    body: `<div class="hero"><p class="kicker">Local pickup</p><h1>Collect your order</h1><p>Choose a time to visit the collection desk.</p></div>${button("Choose pickup time", true)}`,
    flawed: ".hero{min-height:84vh}",
    metric: "unusedHero",
    limit: 96,
    detail:
      "The hero consumes a full phone screen before the scheduling action.",
    correction:
      "Let the introduction follow its content and bring the next step alongside it.",
  },
  {
    id: "cta-competition",
    title: "CTA competition",
    type: "Order checkout",
    job: "Identify the action that confirms the order.",
    focus: ".actions",
    width: 768,
    body: `<h1>Review your order</h1>${orders}<div class="actions">${button("Confirm order", true)}${button("Edit items")}${button("Save for later")}</div>`,
    flawed:
      ".secondary{background:var(--ink);color:var(--paper);border-color:var(--ink)}",
    metric: "sameEmphasisPeers",
    limit: 0,
    detail:
      "All three actions have the same emphasis despite their different consequences.",
    correction:
      "Reserve the filled treatment for confirmation and reduce secondary emphasis.",
  },
  {
    id: "unrequested-rebranding",
    title: "Unrequested rebranding",
    type: "Editorial brand",
    job: "Extend the linen guide. The approved masthead uses evergreen (#244439) and a Georgia serif wordmark.",
    focus: ".masthead",
    width: 768,
    body: `<p class="kicker">Field guide</p><h1>The linen archive</h1><p>Notes from the weaving room.</p>${catalog}`,
    flawed:
      ".masthead{background:#ff42a6;color:#111;font-family:monospace;text-transform:uppercase}",
    metric: "brandMismatch",
    limit: 0,
    detail:
      "The pink monospace masthead conflicts with the approved evergreen serif signature.",
    correction:
      "Reuse the approved masthead style while extending the editorial page.",
  },
  {
    id: "content-overflow",
    title: "Content overflow",
    type: "Order support",
    job: "Read and copy a long receipt reference.",
    focus: ".reference",
    width: 390,
    body: `<h1>Receipt details</h1><p>Include this reference when contacting support.</p><div class="reference">ORD-RIVERSIDE-1084-RETURNS-BATCH-REFERENCE-UNINTERRUPTED-2026-12-09</div>`,
    flawed: ".reference{white-space:nowrap;overflow-wrap:normal}",
    metric: "overflowWidth",
    limit: 1,
    detail:
      "A long reference overflows its container and produces lateral page movement.",
    correction:
      "Allow the full reference to wrap while preserving its selectable content.",
  },
  {
    id: "accessibility-regressions",
    title: "Accessibility regressions",
    type: "Account settings",
    job: "Locate the focused input during keyboard navigation.",
    focus: "#contact",
    width: 390,
    body: `<h1>Contact preferences</h1><label>Receipt email<input id="contact" value="customer@example.test"></label><p>Receipts are sent after payment.</p>`,
    flawed: "#contact:focus-visible{outline:none;box-shadow:none}",
    metric: "missingFocus",
    limit: 0,
    detail: "Tab enters the input without a visible focus change.",
    correction: "Restore the focus outline on the interactive field.",
  },
];

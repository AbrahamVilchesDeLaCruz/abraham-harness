import { readFileSync } from "node:fs";
const css = readFileSync(
  new URL("../assets/fixture.css", import.meta.url),
  "utf8",
);

export function html(scene, variant) {
  if (!["flawed", "corrected"].includes(variant))
    throw new Error("Unknown fixture treatment");
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${scene.title}</title><style>${css}
${variant === "flawed" ? scene.flawed : ""}</style><header class="masthead">Myapp &nbsp; / &nbsp; ${scene.type}</header><main>${scene.body}<span id="next"></span></main></html>`;
}

// Runs inside an isolated fixture page. Values are CSS pixels unless noted.
export function measure({ focus, metric }) {
  const element = document.querySelector(focus);
  const rect = (e) => e.getBoundingClientRect();
  const box = rect(element);
  const dimensions = {
    x: box.x,
    y: box.y,
    width: box.width,
    height: box.height,
  };
  const styled = (e) => getComputedStyle(e);
  let value;
  switch (metric) {
    case "previousGap":
      value = box.top - rect(element.previousElementSibling).bottom;
      break;
    case "nestedInset":
      value =
        box.left +
        parseFloat(styled(element).paddingLeft) -
        rect(document.querySelector(".surface")).left;
      break;
    case "columnImbalance":
      value = rect(element.nextElementSibling).width / box.width;
      break;
    case "labelToHeading":
      value =
        parseFloat(styled(document.querySelector(".kicker")).fontSize) /
        parseFloat(styled(element).fontSize);
      break;
    case "hiddenHeight":
      value = element.scrollHeight - element.clientHeight;
      break;
    case "emptyTail":
    case "unusedHero":
      value = box.bottom - rect(element.lastElementChild).bottom;
      break;
    case "alignmentDelta":
      value = Math.abs(box.left - rect(element.previousElementSibling).left);
      break;
    case "fieldDeficit":
      value = Math.max(0, 160 - rect(element.querySelector("input")).width);
      break;
    case "sameEmphasisPeers": {
      const primary = styled(element.querySelector(".primary")).backgroundColor;
      value = [...element.querySelectorAll(".secondary")].filter(
        (e) => styled(e).backgroundColor === primary,
      ).length;
      break;
    }
    case "brandMismatch":
      value = Number(
        styled(element).backgroundColor !== "rgb(36, 68, 57)" ||
          !styled(element).fontFamily.toLowerCase().includes("georgia"),
      );
      break;
    case "overflowWidth":
      value = element.scrollWidth - element.clientWidth;
      break;
    case "missingFocus":
      value = Number(
        document.activeElement !== element ||
          styled(element).outlineStyle === "none",
      );
      break;
    default:
      throw new Error("Unknown metric " + metric);
  }
  return { value: Math.round(value * 100) / 100, region: dimensions };
}

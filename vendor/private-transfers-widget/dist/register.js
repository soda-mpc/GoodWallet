import {
  version
} from "./chunk-WZ3OG7CV.js";

// src/register.ts
var DEFAULT_TAG_NAME = "gw-private-transfers";
var goodWidgetMetadata = {
  packageName: "@goodwidget/private-transfers-widget",
  packageVersion: version
};
async function register(tagName = DEFAULT_TAG_NAME) {
  if (typeof customElements === "undefined") return tagName;
  if (!customElements.get(tagName)) {
    const { PrivateTransfersWidgetElement } = await import("./element.js");
    if (!customElements.get(tagName)) {
      customElements.define(tagName, PrivateTransfersWidgetElement);
    }
  }
  return tagName;
}
void register().catch(() => void 0);
export {
  goodWidgetMetadata,
  register
};
//# sourceMappingURL=register.js.map
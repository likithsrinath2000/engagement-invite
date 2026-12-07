import { artwork } from "./art.js";

document.querySelectorAll("[data-art]").forEach((element) => {
  element.innerHTML = artwork(element.dataset.art, `preview-${element.dataset.art}`);
});

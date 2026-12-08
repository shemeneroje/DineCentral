import { loadPartials } from "./partials.js";

document.addEventListener("DOMContentLoaded", async () => {
  await loadPartials();
  // TODO: initialise page-specific modules based on document.body.dataset.page.
});

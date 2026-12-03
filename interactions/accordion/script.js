// Accordion expand: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const h = document.querySelector("#d-acc");
  h.addEventListener("click", () => h.setAttribute("aria-expanded", h.getAttribute("aria-expanded") !== "true"));
}

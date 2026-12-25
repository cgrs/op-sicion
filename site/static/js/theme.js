(() => {
  const storageKey = "op-sicion-theme";
  let preference = "system";

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The selector still works for this page when storage is unavailable.
  }

  function applyTheme() {
    document.documentElement.dataset.theme = preference;
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector("[data-theme-switch]");
    if (!control) return;

    const selector = control.querySelector("select");
    selector.value = preference;
    selector.addEventListener("change", () => {
      preference = selector.value;
      applyTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Storage may be disabled by the browser.
      }
    });
    control.hidden = false;
  });
})();

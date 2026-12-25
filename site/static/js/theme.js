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
    const selector = document.querySelector("[data-theme-switch]");
    if (!selector) return;

    selector.querySelectorAll('input[name="theme"]').forEach((input) => {
      input.checked = input.value === preference;
    });

    selector.addEventListener("change", (event) => {
      preference = event.target.value;
      applyTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Storage may be disabled by the browser.
      }
    });
    selector.hidden = false;
  });
})();

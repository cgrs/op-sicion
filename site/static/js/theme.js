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

    const trigger = control.querySelector("button");
    const icon = control.querySelector("[data-theme-icon]");
    const options = control.querySelector("fieldset");
    const themes = {
      system: { name: "Sistema", icon: "◐" },
      light: { name: "Claro", icon: "☀" },
      dark: { name: "Oscuro", icon: "☾" },
    };

    function updateTrigger() {
      const theme = themes[preference];
      icon.textContent = theme.icon;
      trigger.setAttribute("aria-label", `Tema de color: ${theme.name}`);
    }

    function setOpen(open) {
      options.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
      if (open) options.querySelector("input:checked").focus();
    }

    options.querySelector(`input[value="${preference}"]`).checked = true;
    updateTrigger();

    trigger.addEventListener("click", () => setOpen(options.hidden));
    options.addEventListener("change", (event) => {
      preference = event.target.value;
      applyTheme();
      updateTrigger();
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Storage may be disabled by the browser.
      }
    });
    control.addEventListener("keydown", (event) => {
      if (options.hidden) return;
      if (event.key === "Escape" || (event.key === "Enter" && event.target.matches("input"))) {
        event.preventDefault();
        setOpen(false);
        trigger.focus();
      }
    });
    control.addEventListener("focusout", (event) => {
      if (!control.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener("pointerdown", (event) => {
      if (!options.hidden && !control.contains(event.target)) setOpen(false);
    });
    control.hidden = false;
  });
})();

for (const prompt of document.querySelectorAll("[data-prompt]")) {
  const button = prompt.querySelector("[data-copy]");
  const text = prompt.querySelector("code");
  const status = prompt.querySelector("[data-copy-status]");

  button.hidden = false;
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = "Prompt copiado.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = "Copia el texto manualmente.";
    }
  });
}

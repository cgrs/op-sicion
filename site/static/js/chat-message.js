for (const container of document.querySelectorAll("[data-chat-message]")) {
  const copy = container.querySelector("[data-copy-message]");
  const status = container.querySelector("[data-copy-status]");
  const message = container.querySelector("[data-message-text]");
  const preview = container.querySelector("details");

  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message.textContent.trim());
      status.textContent = "Copiado. Pégalo en tu chat.";
    } catch {
      preview.open = true;
      message.focus();
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(message);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = "Copia el texto manualmente y pégalo en tu chat.";
    }
  });
}

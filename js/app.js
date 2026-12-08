(() => {
  const popups = {
    basic: document.querySelector(".basic-popup"),
    premium: document.querySelector(".premium-popup")
  };

  function dismissPopup(type) {
    const popup = popups[type];
    if (!popup) return;
    popup.classList.add("is-dismissed");
  }

  function restorePopup(type) {
    const popup = popups[type];
    if (!popup) return;
    popup.classList.remove("is-dismissed");
  }

  document.querySelector(".basic-button").addEventListener("click", () => dismissPopup("basic"));
  document.querySelector(".premium-button").addEventListener("click", () => dismissPopup("premium"));

  document.querySelectorAll("[data-restore]").forEach(button => {
    button.addEventListener("click", () => restorePopup(button.dataset.restore));
  });
})();
(() => {
  const menu = document.querySelector(".nav");
  const openButton = document.querySelector(".open-menu");
  const closeButton = document.querySelector(".close-menu");
  const overlay = document.querySelector(".overlay");
  const dropdownButtons = document.querySelectorAll(".nav-item.has-dropdown > .nav-link");

  const setMenuOpen = (isOpen) => {
    menu.classList.toggle("is-open", isOpen);
    overlay.classList.toggle("is-visible", isOpen);
    openButton.setAttribute("aria-expanded", String(isOpen));
    overlay.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  };

  openButton.addEventListener("click", () => setMenuOpen(true));
  closeButton.addEventListener("click", () => setMenuOpen(false));
  overlay.addEventListener("click", () => setMenuOpen(false));

  dropdownButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const shouldOpen = !button.classList.contains("link-open");
      dropdownButtons.forEach((otherButton) => {
        otherButton.classList.remove("link-open");
        otherButton.setAttribute("aria-expanded", "false");
      });
      button.classList.toggle("link-open", shouldOpen);
      button.setAttribute("aria-expanded", String(shouldOpen));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      dropdownButtons.forEach((button) => {
        button.classList.remove("link-open");
        button.setAttribute("aria-expanded", "false");
      });
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) setMenuOpen(false);
  });
})();
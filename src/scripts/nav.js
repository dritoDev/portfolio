const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#mobile-menu");
const body = document.body;
const overlay = document.querySelector("#menu-overlay");

if (toggle && menu && overlay) {
  let focusableElements = [];
  let firstFocusableElement;
  let lastFocusableElement;

  function setFocusTrap() {
    focusableElements = menu.querySelectorAll(
      'a, button, [tabindex]:not([tabindex="-1"])',
    );
    firstFocusableElement = focusableElements[0];
    lastFocusableElement = focusableElements[focusableElements.length - 1];
    firstFocusableElement?.focus();
  }

  function handleFocusTrap(event) {
    if (event.key !== "Tab" || !firstFocusableElement || !lastFocusableElement) return;

    if (event.shiftKey && document.activeElement === firstFocusableElement) {
      event.preventDefault();
      lastFocusableElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastFocusableElement) {
      event.preventDefault();
      firstFocusableElement.focus();
    }
  }

  function openMenu() {
    menu.classList.add("active");
    overlay.classList.add("active");
    toggle.classList.add("active");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Cerrar menú");
    menu.setAttribute("aria-hidden", "false");
    menu.inert = false;
    body.classList.add("menu-open");

    setFocusTrap();
    document.addEventListener("keydown", handleFocusTrap);
  }



  function closeMenu({ restoreFocus = true } = {}) {
    menu.classList.remove("active");
    overlay.classList.remove("active");
    toggle.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;
    body.classList.remove("menu-open");

    document.removeEventListener("keydown", handleFocusTrap);
    if (restoreFocus) toggle.focus();
  }



  toggle.addEventListener("click", () => {
    menu.classList.contains("active") ? closeMenu() : openMenu();
  });

  overlay.addEventListener("click", closeMenu);

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu({ restoreFocus: false }));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("active")) {
      closeMenu();
    }
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
    if (event.matches && menu.classList.contains("active")) closeMenu({ restoreFocus: false });
  });
}

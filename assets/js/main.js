const body = document.body;
const navbar = document.querySelector(".navbar");
const menuBtn = document.getElementById("menuBtn");
const mainMenu = document.getElementById("mainMenu");

if (navbar) {
  const toggleScrolled = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  };

  toggleScrolled();
  window.addEventListener("scroll", toggleScrolled, { passive: true });
}

if (menuBtn && mainMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    body.classList.toggle("menu-open", isOpen);
  });

  mainMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      body.classList.remove("menu-open");
    });
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#mainMenu a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

const reveals = document.querySelectorAll(".reveal");
if (reveals.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  reveals.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 55, 240)}ms`;
    observer.observe(item);
  });
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

window.NaqlatyHelpers = {
  setStatus(box, type, message) {
    if (!box) return;
    box.className = "status-box";
    box.textContent = "";
    if (type && message) {
      box.classList.add(type);
      box.textContent = message;
    }
  },

  setFieldError(field, message = "") {
    const wrapper = field.closest(".field");
    const error = wrapper?.querySelector(".error-text");
    if (!wrapper || !error) return;
    wrapper.classList.toggle("error", Boolean(message));
    field.setAttribute("aria-invalid", message ? "true" : "false");
    error.textContent = message;
  }
};


const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = [...document.querySelectorAll(".gallery-card")];
const lightbox = document.getElementById("lightbox");

if (filterButtons.length && galleryCards.length && lightbox) {
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDescription = document.getElementById("lightboxDescription");
  const lightboxClose = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let visibleCards = [...galleryCards];
  let activeIndex = 0;

  function updateVisibleCards(category = "all") {
    visibleCards = galleryCards.filter((card) => category === "all" || card.dataset.category === category);
    galleryCards.forEach((card) => {
      const show = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !show);
    });
  }

  function renderLightbox(card) {
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.querySelector("img")?.alt || "";
    lightboxTitle.textContent = card.dataset.title || "";
    lightboxDescription.textContent = card.dataset.description || "";
  }

  function openLightbox(card) {
    activeIndex = visibleCards.indexOf(card);
    renderLightbox(card);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  function stepLightbox(direction) {
    if (!visibleCards.length) return;
    activeIndex = (activeIndex + direction + visibleCards.length) % visibleCards.length;
    renderLightbox(visibleCards[activeIndex]);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      updateVisibleCards(button.dataset.filter);
    });
  });

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => stepLightbox(-1));
  nextBtn.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") stepLightbox(-1);
    if (event.key === "ArrowLeft") stepLightbox(1);
  });

  updateVisibleCards("all");
}


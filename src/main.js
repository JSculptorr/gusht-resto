const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const carousel = document.querySelector("[data-carousel]");
const cartCounts = document.querySelectorAll("[data-cart-count]");
const menuProducts = document.querySelector("[data-menu-products]");
const menuTitle = document.querySelector("[data-menu-title]");
const categoryTabs = document.querySelectorAll("[data-category-tab]");
const bookingForm = document.querySelector("[data-booking-form]");
const bookingNote = document.querySelector("[data-booking-note]");

const menuByCategory = {
  all: {
    title: "Все блюда",
    items: [
      { name: "Рибай стейк", price: "185 000 сум", badge: "Хит" },
      { name: "Gusht плов", price: "78 000 сум", badge: "Хит" },
      { name: "Чизбургер от шефа", price: "89 000 сум", badge: "Новое" },
    ],
  },
  grill: {
    title: "Гриль",
    items: [
      { name: "Шашлык из баранины", price: "92 000 сум", badge: "Хит" },
      { name: "Говяжий люля-кебаб", price: "84 000 сум", badge: "Гриль" },
      { name: "Курица на углях", price: "68 000 сум", badge: "Новое" },
    ],
  },
  salads: {
    title: "Салаты",
    items: [
      { name: "Gusht салат", price: "54 000 сум", badge: "Хит" },
      { name: "Греческий салат", price: "48 000 сум", badge: "Легко" },
      { name: "Салат с телятиной", price: "62 000 сум", badge: "Новое" },
    ],
  },
  drinks: {
    title: "Напитки",
    items: [
      { name: "Айран", price: "18 000 сум", badge: "Хит" },
      { name: "Домашний лимонад", price: "32 000 сум", badge: "Fresh" },
      { name: "Чай с травами", price: "24 000 сум", badge: "Warm" },
    ],
  },
  desserts: {
    title: "Десерты",
    items: [
      { name: "Медовик", price: "38 000 сум", badge: "Хит" },
      { name: "Чизкейк", price: "42 000 сум", badge: "New" },
      { name: "Фруктовая тарелка", price: "58 000 сум", badge: "Fresh" },
    ],
  },
};

const cartIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4.2 4l1.4 9.2A3 3 0 0 0 8.6 16h7.5a3 3 0 0 0 2.9-2.3l1.1-5A1.4 1.4 0 0 0 18.7 7H7.2L6.8 4.8A2.2 2.2 0 0 0 4.6 3H3a1 1 0 0 0 0 2h1.2Z" />
  </svg>
`;

function closeMenu() {
  body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileMenu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

if (carousel) {
  const track = carousel.querySelector("[data-carousel-track]");
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const prevButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const title = carousel.querySelector("[data-carousel-title]");
  const text = carousel.querySelector("[data-carousel-text]");
  const dotsWrap = carousel.querySelector("[data-carousel-dots]");
  let activeIndex = 0;
  let touchStartX = 0;

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Показать фото ${index + 1}`);
    dot.addEventListener("click", () => setActiveSlide(index));
    dotsWrap?.append(dot);
    return dot;
  });

  function centerActiveSlide() {
    if (!track) return;

    const activeSlide = slides[activeIndex];
    const carouselWidth = carousel.clientWidth;
    const slideCenter = activeSlide.offsetLeft + activeSlide.offsetWidth / 2;
    const offset = slideCenter - carouselWidth / 2;

    track.style.transform = `translateX(${-offset}px)`;
  }

  function setActiveSlide(index) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeIndex);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeIndex);
    });

    const activeSlide = slides[activeIndex];

    if (title) title.textContent = activeSlide.dataset.title || "";
    if (text) text.textContent = activeSlide.dataset.text || "";

    centerActiveSlide();
  }

  prevButton?.addEventListener("click", () => setActiveSlide(activeIndex - 1));
  nextButton?.addEventListener("click", () => setActiveSlide(activeIndex + 1));

  track?.addEventListener("pointerdown", (event) => {
    touchStartX = event.clientX;
  });

  track?.addEventListener("pointerup", (event) => {
    const distance = event.clientX - touchStartX;

    if (Math.abs(distance) < 42) return;
    setActiveSlide(activeIndex + (distance < 0 ? 1 : -1));
  });

  window.addEventListener("resize", centerActiveSlide);
  setActiveSlide(0);
}

function renderMenu(category) {
  if (!menuProducts) return;

  const currentCategory = menuByCategory[category] || menuByCategory.all;

  if (menuTitle) {
    menuTitle.textContent = currentCategory.title;
  }

  menuProducts.innerHTML = currentCategory.items
    .map(
      (item) => `
        <article class="product-card">
          <div class="product-visual">
            <span class="product-badge">${item.badge}</span>
            <div class="product-empty">Фото скоро</div>
            <button class="cart-button" type="button" data-add-cart aria-label="Добавить ${item.name} в корзину">
              ${cartIcon}
            </button>
          </div>
          <h3>${item.name}</h3>
          <p>${item.price}</p>
        </article>
      `
    )
    .join("");
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.getAttribute("data-category-tab") || "all";

    categoryTabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    renderMenu(category);
  });
});

menuProducts?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-cart]");

  if (!button) return;

  const currentCount = Number(cartCounts[0]?.textContent || 0);
  const nextCount = currentCount + 1;

  cartCounts.forEach((count) => {
    count.textContent = String(nextCount);
  });

  button.classList.add("is-added");
  setTimeout(() => button.classList.remove("is-added"), 420);
});

renderMenu("all");

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (bookingNote) {
    bookingNote.textContent = "Спасибо. Заявка принята, администратор скоро свяжется с вами.";
  }

  bookingForm.reset();
});

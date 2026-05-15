import "./styles.css";
import { categories, profile, works } from "./portfolio-data.js";

const tabs = document.querySelector("#categoryTabs");
const grid = document.querySelector("#worksGrid");
const countText = document.querySelector("#countText");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxTitle = document.querySelector("#lightboxTitle");
const lightboxMeta = document.querySelector("#lightboxMeta");
const closeLightbox = document.querySelector("#closeLightbox");
const prevLightbox = document.querySelector("#prevLightbox");
const nextLightbox = document.querySelector("#nextLightbox");

let activeCategory = "all";
let visibleWorks = [...works];
let activeIndex = 0;

document.querySelector("#profileName").textContent = profile.name;
document.querySelector("#profileTitle").textContent = profile.title;
document.querySelector("#brandLogo").src = profile.logo;
document.querySelector("#heroLogo").src = profile.logo;
document.querySelector("#heroImage").src = profile.heroImage;
document.querySelector("#heroImage").alt = `${profile.name} 个人写真`;
document.querySelector("#emailLink").href = `mailto:${profile.email}`;
document.querySelector("#emailLink").textContent = profile.email;
document.querySelector("#phoneLink").href = `tel:${profile.phone}`;
document.querySelector("#phoneLink").textContent = profile.phone;
document.querySelector("#totalCount").textContent = String(works.length);
document.querySelector("#categoryCount").textContent = String(categories.length - 1);

function getCategory(id) {
  return categories.find((category) => category.id === id) ?? categories[0];
}

function renderTabs() {
  tabs.innerHTML = categories
    .map(
      (category) => `
        <button
          class="category-tab ${category.id === activeCategory ? "is-active" : ""}"
          type="button"
          data-category="${category.id}"
          aria-pressed="${category.id === activeCategory}"
        >
          <span>${category.label}</span>
          <small>${category.count}</small>
        </button>
      `,
    )
    .join("");
}

function renderWorks() {
  visibleWorks = activeCategory === "all" ? [...works] : works.filter((work) => work.category === activeCategory);

  countText.textContent = `${getCategory(activeCategory).label} / ${visibleWorks.length} 件`;
  grid.innerHTML = visibleWorks
    .map(
      (work, index) => `
        <article class="work-card">
          <button class="work-button" type="button" data-index="${index}" aria-label="查看 ${work.title}">
            <img src="${work.image}" alt="${work.title}" loading="lazy" />
            <span>
              <strong>${work.title}</strong>
              <small>${work.categoryLabel}</small>
            </span>
          </button>
        </article>
      `,
    )
    .join("");
}

function setCategory(categoryId) {
  activeCategory = categoryId;
  renderTabs();
  renderWorks();
}

function openLightbox(index) {
  activeIndex = index;
  const work = visibleWorks[activeIndex];

  lightboxImage.src = work.image;
  lightboxImage.alt = work.title;
  lightboxTitle.textContent = work.title;
  lightboxMeta.textContent = work.categoryLabel;

  if (!lightbox.open) {
    lightbox.showModal();
  }
}

function shiftLightbox(direction) {
  activeIndex = (activeIndex + direction + visibleWorks.length) % visibleWorks.length;
  openLightbox(activeIndex);
}

tabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  setCategory(button.dataset.category);
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  openLightbox(Number(button.dataset.index));
});

closeLightbox.addEventListener("click", () => lightbox.close());
prevLightbox.addEventListener("click", () => shiftLightbox(-1));
nextLightbox.addEventListener("click", () => shiftLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

window.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") shiftLightbox(-1);
  if (event.key === "ArrowRight") shiftLightbox(1);
});

renderTabs();
renderWorks();

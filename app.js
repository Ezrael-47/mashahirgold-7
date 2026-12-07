/* ============================================================
   طلای مشاهیر — ویترین، فیلتر، جست‌وجو، ساعت و اسکرول
   ============================================================ */

const products = [
  ["انگشتر «درنا»",    "انگشتر",  "RING (1).jpg"],
  ["انگشتر «مهر»",     "انگشتر",  "RING (2).jpg"],
  ["انگشتر «آرام»",    "انگشتر",  "RING (3).jpg"],
  ["انگشتر «شمس»",     "انگشتر",  "RING (4).jpg"],
  ["انگشتر «نیما»",    "انگشتر",  "RING (5).jpg"],

  ["گردنبند «مهتاب»",  "گردنبند", "necklace-01.jpg"],
  ["گردنبند «پرنده»",  "گردنبند", "necklace-02.jpg"],
  ["گردنبند «آسمان»",  "گردنبند", "necklace-03.jpg"],
  ["گردنبند «سرو»",    "گردنبند", "necklace-04.jpg"],
  ["گردنبند «آتش»",    "گردنبند", "necklace-05.jpg"],

  ["دستبند «پیوند»",   "دستبند",  "bracelet-01.jpg"],
  ["دستبند «خیال»",    "دستبند",  "bracelet-02.jpg"],
  ["دستبند «نسیم»",    "دستبند",  "bracelet-03.jpg"],
  ["دستبند «یاس»",     "دستبند",  "bracelet-04.jpg"],
  ["دستبند «باران»",   "دستبند",  "bracelet-05.jpg"],

  ["گوشواره «قطره»",   "گوشواره", "earring-01.jpg"],
  ["گوشواره «ستاره»",  "گوشواره", "earring-02.jpg"],
  ["گوشواره «گل»",     "گوشواره", "earring-03.jpg"],
  ["گوشواره «ماه»",    "گوشواره", "earring-04.jpg"],
  ["گوشواره «نور»",    "گوشواره", "earring-05.jpg"]
];

const descriptions = [
  "قطعه‌ای که سال‌ها همراهت می‌ماند.",
  "برای روزهای ساده و درست.",
  "جزئیاتی کوچک با حسی بزرگ.",
  "با سلیقه‌ی تو کامل می‌شود.",
  "انتخابی که هر روز دوستش داری."
];

const grid         = document.querySelector("#product-grid");
const searchInput  = document.querySelector("#search-input");
const emptyMessage = document.querySelector("#empty-message");
const progressBar  = document.querySelector("#progress");

let activeCategory = "همه";

/* ---------- Helpers ---------- */

function faDigits(value) {
  return Number(value).toLocaleString("fa-IR", {
    minimumIntegerDigits: 2,
    useGrouping: false
  });
}

function normalize(text) {
  return String(text)
    .toLocaleLowerCase("fa")
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/[\u200c\u200e\u200f\u064B-\u0652]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- Render ---------- */

function renderProducts() {
  const query = normalize(searchInput.value);

  const visible = products.filter(([name, category]) => {
    const matchesCategory =
      activeCategory === "همه" || category === activeCategory;

    const haystack = normalize(`${name} ${category}`);
    return matchesCategory && haystack.includes(query);
  });

  grid.innerHTML = visible.map(([name, category, image], index) => `
    <article class="product-card" style="--i:${index % 9}">
      <div class="product-media">
        <img src="images/products/${image}"
             alt="${name}"
             loading="lazy"
             onerror="this.style.opacity='0'">
        <span class="product-cat">${category}</span>
        <span class="product-no">${faDigits(index + 1)}</span>
      </div>

      <div class="product-body">
        <h3>${name}</h3>
        <p>${descriptions[index % descriptions.length]}</p>
        <a class="product-link"
           href="https://www.instagram.com/mashahirgold/"
           target="_blank" rel="noopener noreferrer">
          دیدن و سفارش <span>↗</span>
        </a>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = visible.length > 0;
}

/* ---------- Filters ---------- */

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

/* ---------- Search ---------- */

searchInput.addEventListener("input", renderProducts);

/* ---------- Persian clock ---------- */

function updateClock() {
  const now = new Date();

  const date = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(now);

  const time = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);

  const clock = document.querySelector("#persian-clock");
  if (clock) clock.textContent = `${date} · ${time}`;
}

/* ---------- Reveal ---------- */

function setupReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Scroll progress ---------- */

function updateProgress() {
  const el = document.documentElement;
  const max = el.scrollHeight - el.clientHeight;
  const ratio = max > 0 ? el.scrollTop / max : 0;

  if (progressBar) progressBar.style.width = `${ratio * 100}%`;
}

/* ---------- Loader ---------- */

function hideLoader() {
  document.querySelector("#loader")?.classList.add("is-hidden");
}

/* ---------- Init ---------- */

renderProducts();
updateClock();
setupReveal();
updateProgress();

setInterval(updateClock, 1000);

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

window.addEventListener("load", () => {
  setTimeout(hideLoader, 650);
});

setTimeout(hideLoader, 3000);
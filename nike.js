const nav = document.getElementById("nav");
const heroVisual = document.getElementById("heroVisual");
const heroShoe = document.querySelector(".hero-shoe");
const heroOrb = document.querySelector(".hero-orb");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

window.addEventListener("mousemove", (event) => {
  if (window.innerWidth < 651) return;
  const x = (event.clientX / window.innerWidth - 0.5);
  const y = (event.clientY / window.innerHeight - 0.5);
  heroShoe.style.transform = `translateY(-46%) rotate(${-12 + x * 3}deg) translate(${x * 12}px, ${y * 8}px)`;
  heroOrb.style.transform = `translateY(-48%) translate(${x * -18}px, ${y * -12}px)`;
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
document.getElementById("searchBtn").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  setTimeout(() => searchInput.focus(), 450);
});
document.getElementById("closeSearch").addEventListener("click", closeSearch);
function closeSearch() {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSearch();
});

const bagCount = document.getElementById("bagCount");
const toast = document.getElementById("toast");
let bagItems = 0;
let toastTimer;

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    bagItems += 1;
    bagCount.textContent = String(bagItems);
    bagCount.classList.add("visible");
    toast.textContent = `${card.dataset.name} added to bag`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
});

const productTrack = document.getElementById("productTrack");
document.getElementById("nextBtn").addEventListener("click", () => {
  productTrack.scrollBy({ left: 360, behavior: "smooth" });
});
document.getElementById("prevBtn").addEventListener("click", () => {
  productTrack.scrollBy({ left: -360, behavior: "smooth" });
});

document.getElementById("playBtn").addEventListener("click", () => {
  toast.textContent = "Campaign film coming soon";
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
});
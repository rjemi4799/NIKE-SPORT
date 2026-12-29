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
let toastTimer;
const bagPanel = document.getElementById("bagPanel");
const bagOverlay = document.getElementById("bagOverlay");
const bagItemsElement = document.getElementById("bagItems");
const bagFooter = document.getElementById("bagFooter");
const bagSubtotal = document.getElementById("bagSubtotal");

let bagItems = [];
try {
  const storedBag = JSON.parse(localStorage.getItem("nikeBag") || "[]");
  if (Array.isArray(storedBag)) bagItems = storedBag;
} catch {
  bagItems = [];
}

function saveBag() {
  localStorage.setItem("nikeBag", JSON.stringify(bagItems));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openBag() {
  bagPanel.classList.add("open");
  bagOverlay.classList.add("open");
  bagPanel.setAttribute("aria-hidden", "false");
  bagOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeBag").focus();
}

function closeBag() {
  bagPanel.classList.remove("open");
  bagOverlay.classList.remove("open");
  bagPanel.setAttribute("aria-hidden", "true");
  bagOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.getElementById("bagBtn").focus();
}

function renderBag() {
  const quantity = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  bagCount.textContent = String(quantity);
  bagCount.classList.toggle("visible", quantity > 0);

  if (bagItems.length === 0) {
    bagItemsElement.innerHTML = '<div class="bag-empty"><strong>Your bag is empty</strong><span>Add a pair to get moving.</span></div>';
    bagFooter.classList.add("hidden");
    return;
  }

  bagFooter.classList.remove("hidden");
  bagItemsElement.innerHTML = bagItems.map((item, index) => `
    <article class="bag-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="bag-item-main">
        <div class="bag-item-top">
          <div>
            <h3>${item.name}</h3>
            <p class="bag-item-category">${item.category}</p>
          </div>
          <strong class="bag-item-price">$${item.price}</strong>
        </div>
        <div class="bag-item-actions">
          <div class="quantity-controls" aria-label="Quantity for ${item.name}">
            <button type="button" data-action="decrease" data-index="${index}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
          </div>
          <button class="bag-remove" type="button" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </div>
    </article>
  `).join("");

  const total = bagItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  bagSubtotal.textContent = `$${total}`;
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const name = card.dataset.name;
    const existing = bagItems.find((item) => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      bagItems.push({
        name,
        price: Number(card.dataset.price.replace(/[^0-9.]/g, "")),
        image: card.querySelector("img").src,
        category: card.querySelector(".product-info p").textContent,
        quantity: 1
      });
    }

    saveBag();
    renderBag();
    showToast(`${name} added to bag`);
  });
});

bagItemsElement.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const index = Number(button.dataset.index);
  const action = button.dataset.action;

  if (action === "increase") bagItems[index].quantity += 1;
  if (action === "decrease") {
    bagItems[index].quantity -= 1;
    if (bagItems[index].quantity < 1) bagItems.splice(index, 1);
  }
  if (action === "remove") bagItems.splice(index, 1);

  saveBag();
  renderBag();
});

document.getElementById("bagBtn").addEventListener("click", openBag);
document.getElementById("closeBag").addEventListener("click", closeBag);
bagOverlay.addEventListener("click", closeBag);
document.getElementById("bagCheckout").addEventListener("click", () => {
  showToast("Checkout is ready for your next step");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bagPanel.classList.contains("open")) closeBag();
});

renderBag();

const productTrack = document.getElementById("productTrack");
document.getElementById("nextBtn").addEventListener("click", () => {
  productTrack.scrollBy({ left: 360, behavior: "smooth" });
});
document.getElementById("prevBtn").addEventListener("click", () => {
  productTrack.scrollBy({ left: -360, behavior: "smooth" });
});

const playBtn = document.getElementById("playBtn");
if (playBtn) {
  playBtn.addEventListener("click", () => {
    showToast("Campaign film coming soon");
  });
}
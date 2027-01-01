const PRODUCTS = [
  { id: "sky-button-bodycon", name: "Sky Button Bodycon", category: "Mini", price: 2890, filename: "sky-tie-front-midi.png" },
  { id: "blue-tiered-tube", name: "Blue Tiered Tube", category: "Mini", price: 3490, filename: "stripe-bow-back-mini.png" },
  { id: "cherry-ditsy-mini", name: "Cherry Ditsy Mini", category: "Mini", price: 3690, filename: "crimson-puff-midi.png" },
  { id: "bluebell-tie-strap", name: "Bluebell Tie Strap", category: "Mini", price: 3890, filename: "crimson-tiered-halter.png" },
  { id: "lemon-gingham-mini", name: "Lemon Gingham Mini", category: "Mini", price: 3290, filename: "berry-strap-midi.png" },
  { id: "rose-set-cardigan", name: "Rose Set with Cardigan", category: "Midi", price: 5890, filename: "olive-corset-midi.png" },
  { id: "ruby-puff-sleeve", name: "Ruby Puff Sleeve", category: "Midi", price: 4790, filename: "ruby-ruffle-hem-dress.png" },
  { id: "blossom-balloon-sleeve", name: "Blossom Balloon Sleeve", category: "Midi", price: 4990, filename: "cherry-lace-back-midi.png" },
  { id: "scarlet-ruched-midi", name: "Scarlet Ruched Midi", category: "Midi", price: 4590, filename: "scarlet-ruched-midi.png" },
  { id: "burgundy-tie-neck", name: "Burgundy Tie-Neck Midi", category: "Midi", price: 4790, filename: "burgundy-tie-neck-midi.png" }
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

const state = {
  filter: "All",
  selectedFrock: PRODUCTS[0],
  activeSize: "M",
  bag: [],
  markingShoulders: false
};

const formatRs = (n) => "Rs. " + Number(n).toLocaleString("en-LK");

function attachDrag(el, target) {
  let dragging = false, startX = 0, rotY = 0;
  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY = Math.max(-32, Math.min(32, rotY + (e.clientX - startX) * 0.45));
    startX = e.clientX;
    target.style.transform = `perspective(900px) rotateY(${rotY}deg) scale(1.03)`;
  });
  const end = () => {
    dragging = false;
    rotY = 0;
    target.style.transform = "perspective(900px) rotateY(0deg) scale(1)";
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}

function renderPicker() {
  const wrap = document.getElementById("frockPicker");
  wrap.innerHTML = PRODUCTS.map((p, idx) => `
    <button type="button" class="frock-thumb ${idx === 0 ? "active" : ""}" data-id="${p.id}" title="${p.name}">
      <img src="images/${p.filename}" alt="${p.name}" />
    </button>
  `).join("");
  wrap.querySelectorAll(".frock-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".frock-thumb").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const p = PRODUCTS.find((item) => item.id === btn.dataset.id) || PRODUCTS[0];
      state.selectedFrock = p;
      document.getElementById("tryonDressLayer").src = "images/" + p.filename;
    });
  });
}

function renderFrocks() {
  const grid = document.getElementById("frocksGrid");
  const list = state.filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === state.filter);
  grid.innerHTML = list.map((p) => `
    <article class="frock-card">
      <div class="frock-photo-wrap">
        <img src="images/${p.filename}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="frock-name">${p.name}</div>
      <div class="frock-price">${formatRs(p.price)}</div>
      <button type="button" class="frock-link" onclick="openSheet('${p.id}')">View in 3D</button>
    </article>
  `).join("");
}

function openSheet(id) {
  const p = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
  state.selectedFrock = p;
  state.activeSize = "M";
  document.getElementById("sheetImg").src = "images/" + p.filename;
  document.getElementById("sheetImg").alt = p.name;
  document.getElementById("sheetTitle").textContent = p.name;
  document.getElementById("sheetPrice").textContent = formatRs(p.price);

  const sizesEl = document.getElementById("sheetSizes");
  sizesEl.innerHTML = SIZES.map((s) => `
    <button type="button" class="size-pill ${s === "M" ? "active" : ""}" onclick="pickSize(this, '${s}')">${s}</button>
  `).join("");

  document.getElementById("sheetModal").classList.add("open");
}

function pickSize(el, size) {
  document.querySelectorAll(".size-pill").forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  state.activeSize = size;
}

function addToBag(product, size) {
  const found = state.bag.find((i) => i.id === product.id && i.size === size);
  if (found) found.qty += 1;
  else state.bag.push({ id: product.id, name: product.name, price: product.price, size, qty: 1 });
  renderBag();
  document.getElementById("bagDrawer").classList.add("open");
}

const DELIVERY_CHARGE = 450;

function initBrandLogo() {
  const img = document.getElementById("brandLogoImg");
  const txt = document.getElementById("brandLogoText");
  if (!img || !txt) return;
  const candidates = ["images/logo.png", "images/logo.jpg", "images/logo.jpeg", "images/logo.webp"];
  let idx = 0;
  const tryNext = () => {
    if (idx >= candidates.length) {
      img.classList.add("hidden");
      txt.classList.remove("hidden");
      return;
    }
    const src = candidates[idx++];
    const probe = new Image();
    probe.onload = () => {
      img.src = src;
      img.classList.remove("hidden");
      txt.classList.add("hidden");
    };
    probe.onerror = tryNext;
    probe.src = src;
  };
  tryNext();
}

function renderBag() {
  const count = state.bag.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = count > 0 ? DELIVERY_CHARGE : 0;
  const total = subtotal + delivery;
  document.getElementById("bagCount").textContent = count;
  const subEl = document.getElementById("bagSubtotal");
  const delEl = document.getElementById("bagDelivery");
  if (subEl) subEl.textContent = formatRs(subtotal);
  if (delEl) delEl.textContent = formatRs(delivery);
  document.getElementById("bagTotal").textContent = formatRs(total);
  const box = document.getElementById("bagItems");
  if (!state.bag.length) {
    box.innerHTML = '<p style="color:#6e667d;">Your bag is empty.</p>';
    return;
  }
  box.innerHTML = state.bag.map((i, idx) => `
    <div class="bag-item">
      <div><strong>${i.name}</strong><div style="font-size:0.8rem;color:#6e667d;">Size ${i.size} × ${i.qty}</div></div>
      <div style="display:flex;align-items:center;gap:8px;">
        <strong>${formatRs(i.price * i.qty)}</strong>
        <button type="button" class="size-pill" style="padding:4px 9px;" onclick="removeBag(${idx})">✕</button>
      </div>
    </div>
  `).join("");
}

function removeBag(idx) {
  state.bag.splice(idx, 1);
  renderBag();
}

document.addEventListener("DOMContentLoaded", () => {
  initBrandLogo();
  renderPicker();
  renderFrocks();
  renderBag();

  attachDrag(document.getElementById("heroStage"), document.getElementById("heroImg"));
  attachDrag(document.getElementById("sheetStage"), document.getElementById("sheetImg"));

  document.getElementById("heroView3dBtn").addEventListener("click", () => openSheet(state.selectedFrock.id));
  document.getElementById("previewFrockBtn").addEventListener("click", () => openSheet(state.selectedFrock.id));
  document.getElementById("closeSheetBtn").addEventListener("click", () => document.getElementById("sheetModal").classList.remove("open"));
  document.getElementById("sheetAddBtn").addEventListener("click", () => {
    addToBag(state.selectedFrock, state.activeSize);
    document.getElementById("sheetModal").classList.remove("open");
  });

  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      renderFrocks();
    });
  });

  const layer = document.getElementById("tryonDressLayer");
  const sSize = document.getElementById("sizeSlider");
  const sWidth = document.getElementById("widthSlider");
  const sLen = document.getElementById("lengthSlider");
  const sTilt = document.getElementById("tiltSlider");
  const updateFit = () => {
    layer.style.transform = `scale(${sSize.value}) scaleX(${sWidth.value}) scaleY(${sLen.value}) rotate(${sTilt.value}deg)`;
  };
  [sSize, sWidth, sLen, sTilt].forEach((el) => el.addEventListener("input", updateFit));

  document.getElementById("photoInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = document.getElementById("userPhotoLayer");
    img.src = URL.createObjectURL(file);
    img.classList.remove("hidden");
  });

  document.getElementById("markShouldersBtn").addEventListener("click", () => {
    state.markingShoulders = true;
    document.getElementById("shoulderLeft").classList.remove("hidden");
    document.getElementById("shoulderRight").classList.remove("hidden");
  });

  document.getElementById("tryonStage").addEventListener("click", (e) => {
    if (!state.markingShoulders) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const dot = x < 50 ? document.getElementById("shoulderLeft") : document.getElementById("shoulderRight");
    dot.style.left = x + "%";
    dot.style.top = y + "%";
    dot.classList.remove("hidden");
  });

  const consent = document.getElementById("aiConsentCheck");
  const aiBtn = document.getElementById("aiPhotoBtn");
  consent.addEventListener("change", () => aiBtn.classList.toggle("ready", consent.checked));
  aiBtn.addEventListener("click", () => {
    if (!consent.checked) {
      alert("කරුණාකර AI Try-On consent checkbox එක tick කරන්න.");
      return;
    }
    alert("AI Try-On preview mode ready — FASHN API key connect කළාම photo generate වෙයි.");
  });

  document.getElementById("openBagBtn").addEventListener("click", () => document.getElementById("bagDrawer").classList.add("open"));
  document.getElementById("closeBagBtn").addEventListener("click", () => document.getElementById("bagDrawer").classList.remove("open"));
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!state.bag.length) return;
    const subtotal = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    const total = subtotal + DELIVERY_CHARGE;
    document.getElementById("checkoutMsg").textContent = `Cash-on-Delivery order reserved! Total (incl. Rs. 450 delivery): ${formatRs(total)}`;
  });
});

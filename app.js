const PRODUCTS = [
  {
    "id": "crimson-puff-midi",
    "name": "Crimson Puff Sleeve Midi",
    "category": "Midi",
    "price": 4990,
    "badge": "New",
    "filename": "crimson-puff-midi.png",
    "desc": "Square sweetheart neckline with puffed 3/4 sleeves, fitted waist, and flowing A-line midi skirt.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "olive-corset-midi",
    "name": "Olive Lace-Back Midi",
    "category": "Midi",
    "price": 4690,
    "badge": "Bestseller",
    "filename": "olive-corset-midi.png",
    "desc": "Structured square-neck bodice with an adjustable criss-cross tie back and full gathered skirt.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "sky-tie-front-midi",
    "name": "Sky Blue Tie-Front Midi",
    "category": "Midi",
    "price": 4490,
    "badge": "New",
    "filename": "sky-tie-front-midi.png",
    "desc": "Soft sky-blue linen-feel midi with puff sleeves, front tie detail, side slit, and lace-up back.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "stripe-bow-back-mini",
    "name": "Blue Stripe Bow-Back Mini",
    "category": "Mini",
    "price": 3890,
    "badge": "Trending",
    "filename": "stripe-bow-back-mini.png",
    "desc": "Crisp blue-and-white striped mini with ruffled puff sleeves, tiered hem, and statement back bow.",
    "sizes": ["XS", "S", "M", "L"]
  },
  {
    "id": "ruby-ruffle-hem-dress",
    "name": "Ruby Ruffle Hem Dress",
    "category": "Midi",
    "price": 5190,
    "badge": "Limited",
    "filename": "ruby-ruffle-hem-dress.png",
    "desc": "Rich ruby dress with dramatic puff sleeves, cinched waist, and a soft ruffled hemline.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "scarlet-ruched-midi",
    "name": "Scarlet Ruched Midi",
    "category": "Midi",
    "price": 4590,
    "badge": "Classic",
    "filename": "scarlet-ruched-midi.png",
    "desc": "Tailored square-neck midi featuring asymmetrical side ruching and clean back zip.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "burgundy-tie-neck-midi",
    "name": "Burgundy Tie-Neck Midi",
    "category": "Midi",
    "price": 4790,
    "badge": "Popular",
    "filename": "burgundy-tie-neck-midi.png",
    "desc": "Deep burgundy puff-sleeve midi with front drawstring tie, subtle slit, and smocked back.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "berry-strap-midi",
    "name": "Berry Ruched Strap Midi",
    "category": "Midi",
    "price": 4290,
    "badge": "New",
    "filename": "berry-strap-midi.png",
    "desc": "Vibrant berry-pink spaghetti-strap dress with ruched bodice and smocked back panel.",
    "sizes": ["S", "M", "L", "XL"]
  },
  {
    "id": "crimson-tiered-halter",
    "name": "Crimson Tiered Halter",
    "category": "Mini",
    "price": 3990,
    "badge": "Fresh",
    "filename": "crimson-tiered-halter.png",
    "desc": "Playful multi-tier halter mini with an open tie-neck back and breezy movement.",
    "sizes": ["S", "M", "L"]
  },
  {
    "id": "cherry-lace-back-midi",
    "name": "Cherry Lace-Back Midi",
    "category": "Midi",
    "price": 4890,
    "badge": "Bestseller",
    "filename": "cherry-lace-back-midi.png",
    "desc": "Classic cherry-red square-neck midi with puff sleeves, front tie, and corset-style lace back.",
    "sizes": ["S", "M", "L", "XL"]
  }
];

const COLOR_OPTIONS = [
  { id: "original", label: "Original", hex: "linear-gradient(135deg,#e9dffb,#fff)", filter: "none" },
  { id: "red", label: "Red", hex: "#d92338", filter: "hue-rotate(-12deg) saturate(1.85) brightness(0.95)" },
  { id: "blue", label: "Blue", hex: "#2368f6", filter: "hue-rotate(205deg) saturate(1.75) brightness(1.0)" },
  { id: "white", label: "White", hex: "#f7f5fb", filter: "grayscale(0.9) brightness(1.42) contrast(0.88)" },
  { id: "black", label: "Black", hex: "#1b1724", filter: "grayscale(0.65) brightness(0.36) contrast(1.25)" },
  { id: "pink", label: "Pink", hex: "#ff69b4", filter: "hue-rotate(325deg) saturate(1.65) brightness(1.08)" },
  { id: "purple", label: "Purple", hex: "#7d3cff", filter: "hue-rotate(255deg) saturate(1.7) brightness(0.96)" },
  { id: "brown", label: "Brown", hex: "#7b4b2a", filter: "sepia(0.75) saturate(1.25) brightness(0.78)" },
  { id: "yellow", label: "Yellow", hex: "#f5c824", filter: "hue-rotate(35deg) saturate(1.85) brightness(1.12)" },
  { id: "lavender", label: "Lavender", hex: "#b794ff", filter: "hue-rotate(235deg) saturate(1.25) brightness(1.12)" }
];

const state = {
  filter: "All",
  bag: [],
  activeProduct: PRODUCTS[0],
  activeSize: PRODUCTS[0].sizes[0],
  activeColor: COLOR_OPTIONS[0],
  heroIndex: 0
};

const formatRs = (n) => "Rs. " + Number(n).toLocaleString("en-LK");

function applyColorFilter(imgEl, colorObj) {
  if (!imgEl || !colorObj) return;
  imgEl.style.filter = colorObj.filter;
}

function renderColorSwatches(containerId, labelId, onSelect) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  wrap.innerHTML = COLOR_OPTIONS.map((c, idx) => `
    <button
      type="button"
      class="color-chip ${idx === 0 ? "active" : ""}"
      title="${c.label}"
      aria-label="${c.label}"
      style="background:${c.hex};"
      data-color="${c.id}"
    ></button>
  `).join("");

  wrap.querySelectorAll(".color-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".color-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const chosen = COLOR_OPTIONS.find((item) => item.id === btn.dataset.color) || COLOR_OPTIONS[0];
      if (labelId) {
        const lbl = document.getElementById(labelId);
        if (lbl) lbl.textContent = chosen.label;
      }
      onSelect(chosen);
    });
  });
}

function attach3DDrag(containerEl, imgEl) {
  let dragging = false;
  let startX = 0;
  let rotY = 0;
  let rotX = 0;

  const update = () => {
    imgEl.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.03)`;
  };

  containerEl.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    containerEl.setPointerCapture(e.pointerId);
  });
  containerEl.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    startX = e.clientX;
    rotY = Math.max(-34, Math.min(34, rotY + dx * 0.45));
    rotX = Math.max(-12, Math.min(12, -rotY * 0.16));
    update();
  });
  const stop = () => {
    dragging = false;
    rotY = 0;
    rotX = 0;
    imgEl.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  };
  containerEl.addEventListener("pointerup", stop);
  containerEl.addEventListener("pointercancel", stop);
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const list = state.filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === state.filter);

  grid.innerHTML = list.map((p, i) => `
    <article class="glass-card product-card reveal visible" style="animation-delay:${i * 55}ms">
      <div class="product-media">
        <span class="badge">${p.badge}</span>
        <img src="images/${p.filename}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-body">
        <div class="product-top">
          <h3 class="product-title">${p.name}</h3>
          <p class="price">${formatRs(p.price)}</p>
        </div>
        <p class="muted" style="margin:0;font-size:0.92rem;">${p.desc}</p>
        <div class="product-actions">
          <button type="button" class="btn btn-glass" onclick="openQuickView('${p.id}')">View in 3D</button>
          <button type="button" class="btn btn-primary" onclick="addToBag('${p.id}', '${p.sizes[0]}', '${state.activeColor.label}')">Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openQuickView(id) {
  const p = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
  state.activeProduct = p;
  state.activeSize = p.sizes[0];
  state.activeColor = COLOR_OPTIONS[0];

  const modalImg = document.getElementById("modalImg");
  modalImg.src = "images/" + p.filename;
  modalImg.alt = p.name;
  modalImg.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  applyColorFilter(modalImg, COLOR_OPTIONS[0]);

  document.getElementById("modalBadge").textContent = p.badge;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalPrice").textContent = formatRs(p.price);
  document.getElementById("modalDesc").textContent = p.desc;

  const sizesEl = document.getElementById("modalSizes");
  sizesEl.innerHTML = p.sizes.map((s, idx) => `
    <button type="button" class="size-chip ${idx === 0 ? "active" : ""}" onclick="selectSize(this, '${s}')">${s}</button>
  `).join("");

  renderColorSwatches("modalColorSwatches", null, (chosen) => {
    state.activeColor = chosen;
    applyColorFilter(modalImg, chosen);
  });

  document.getElementById("quickModal").classList.add("open");
}

function selectSize(el, size) {
  document.querySelectorAll(".size-chip").forEach((c) => c.classList.remove("active"));
  el.classList.add("active");
  state.activeSize = size;
}

function addToBag(id, size, colorLabel = "Original") {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  const existing = state.bag.find((item) => item.id === id && item.size === size && item.color === colorLabel);
  if (existing) existing.qty += 1;
  else state.bag.push({ id: p.id, name: p.name, price: p.price, size, color: colorLabel, qty: 1 });
  renderBag();
  document.getElementById("bagDrawer").classList.add("open");
}

function removeFromBag(index) {
  state.bag.splice(index, 1);
  renderBag();
}

function renderBag() {
  const count = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const total = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("bagCount").textContent = count;
  document.getElementById("bagTotal").textContent = formatRs(total);

  const itemsEl = document.getElementById("bagItems");
  if (!state.bag.length) {
    itemsEl.innerHTML = '<p class="muted">Your bag is empty.</p>';
    return;
  }
  itemsEl.innerHTML = state.bag.map((item, idx) => `
    <div class="bag-item">
      <div>
        <strong>${item.name}</strong>
        <div class="muted" style="font-size:0.85rem;">Size ${item.size} · ${item.color} × ${item.qty}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <strong>${formatRs(item.price * item.qty)}</strong>
        <button type="button" class="size-chip" onclick="removeFromBag(${idx})">✕</button>
      </div>
    </div>
  `).join("");
}

function setupTryOn() {
  const select = document.getElementById("tryonDressSelect");
  select.innerHTML = PRODUCTS.map((p) => `<option value="${p.id}">${p.name} (${formatRs(p.price)})</option>`).join("");

  const garment = document.getElementById("tryonGarment");
  const scale = document.getElementById("scaleSlider");
  const width = document.getElementById("widthSlider");
  const tilt = document.getElementById("tiltSlider");

  const applyTransform = () => {
    garment.style.transform = `perspective(800px) scale(${scale.value}) scaleX(${width.value}) rotateY(${tilt.value}deg)`;
  };

  renderColorSwatches("tryonColorSwatches", "tryonColorLabel", (chosen) => {
    state.activeColor = chosen;
    applyColorFilter(garment, chosen);
  });

  select.addEventListener("change", () => {
    const p = PRODUCTS.find((item) => item.id === select.value) || PRODUCTS[0];
    garment.src = "images/" + p.filename;
  });

  [scale, width, tilt].forEach((el) => el.addEventListener("input", applyTransform));

  document.getElementById("resetTryonBtn").addEventListener("click", () => {
    scale.value = 1; width.value = 1; tilt.value = 0;
    state.activeColor = COLOR_OPTIONS[0];
    applyColorFilter(garment, COLOR_OPTIONS[0]);
    const lbl = document.getElementById("tryonColorLabel");
    if (lbl) lbl.textContent = "Original";
    document.querySelectorAll("#tryonColorSwatches .color-chip").forEach((b, i) => b.classList.toggle("active", i === 0));
    applyTransform();
  });

  document.getElementById("tryonAddBtn").addEventListener("click", () => addToBag(select.value, "M", state.activeColor.label));

  document.getElementById("tryonPhotoInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const backdrop = document.getElementById("userBackdrop");
    backdrop.src = URL.createObjectURL(file);
    backdrop.classList.remove("hidden");
  });
}

function setupHeroRotation() {
  setInterval(() => {
    state.heroIndex = (state.heroIndex + 1) % PRODUCTS.length;
    const p = PRODUCTS[state.heroIndex];
    document.getElementById("heroImg").src = "images/" + p.filename;
    document.getElementById("heroTitle").textContent = p.name;
    document.getElementById("heroPrice").textContent = formatRs(p.price);
  }, 3500);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderProducts();
  renderBag();
  setupTryOn();
  setupHeroRotation();
  attach3DDrag(document.getElementById("hero3dCard"), document.getElementById("heroImg"));
  attach3DDrag(document.getElementById("modal3dWrap"), document.getElementById("modalImg"));

  document.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      renderProducts();
    });
  });

  document.getElementById("openBagBtn").addEventListener("click", () => document.getElementById("bagDrawer").classList.add("open"));
  document.getElementById("closeBagBtn").addEventListener("click", () => document.getElementById("bagDrawer").classList.remove("open"));
  document.getElementById("closeModalBtn").addEventListener("click", () => document.getElementById("quickModal").classList.remove("open"));

  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToBag(state.activeProduct.id, state.activeSize, state.activeColor.label);
    document.getElementById("quickModal").classList.remove("open");
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!state.bag.length) return;
    document.getElementById("checkoutMsg").textContent = "Order reserved for Cash on Delivery! Connect WhatsApp or backend to dispatch.";
  });

  document.getElementById("menuBtn").addEventListener("click", () => document.querySelector(".nav-links").classList.toggle("open"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});

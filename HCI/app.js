document.addEventListener("DOMContentLoaded", () => {

  let cart = [];
  let favorites = [];
  let currentUser = null;

  const cartIcon = document.querySelector(".icons .fa-cart-shopping");
  const heartNavIcon = document.querySelector(".icons .fa-heart");
  const userIcon = document.querySelector(".icons .fa-user");

  const style = document.createElement("style");
  style.textContent = `
    .sm-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.55);
      z-index: 9998;
      display: none;
      align-items: center;
      justify-content: center;
    }
    .sm-overlay.open { display: flex; }
    .sm-panel {
      background: #fff;
      border-radius: 16px;
      padding: 30px;
      width: 420px;
      max-width: 95vw;
      position: relative;
      animation: smIn 0.3s ease;
      max-height: 90vh;
      overflow-y: auto;
    }
    @keyframes smIn { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    .sm-close {
      position: absolute; top: 14px; right: 18px;
      background: none; border: none;
      font-size: 22px; cursor: pointer; color: inherit;
    }
    .sm-panel h2 {
      font-size: 22px; margin-bottom: 20px;
      background: linear-gradient(to right, #c72092, #6c14d0);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .sm-badge {
      position: absolute; top: -7px; right: -7px;
      background: #c72092; color: #fff;
      font-size: 10px; font-weight: 700;
      width: 17px; height: 17px;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transform: scale(0);
      transition: all 0.3s;
    }
    .sm-badge.show { opacity: 1; transform: scale(1); }
    .sm-icon-wrap { position: relative; display: inline-block; }
    .cart-item {
      display: flex; align-items: center;
      gap: 12px; padding: 10px 0;
      border-bottom: 1px solid #eee;
    }
    .cart-item img { width: 60px; height: 60px; object-fit: contain; border-radius: 8px; }
    .cart-item-info { flex: 1; }
    .cart-item-info h4 { font-size: 14px; margin: 0 0 3px; }
    .cart-item-info p { font-size: 13px; color: #c72092; margin: 0; }
    .cart-item-size { font-size: 12px; color: #6c14d0; font-weight: 600; margin: 2px 0; }
    .cart-remove {
      background: none; border: none;
      color: #999; font-size: 18px; cursor: pointer;
    }
    .cart-remove:hover { color: #c72092; }
    .cart-total {
      text-align: right; margin-top: 14px;
      font-size: 16px; font-weight: 700;
      color: #6c14d0;
    }
    .sm-checkout-btn {
      width: 100%; padding: 11px;
      background: linear-gradient(to right, #c72092, #6c14d0);
      color: #fff; border: none; border-radius: 8px;
      font-size: 15px; font-weight: 700;
      cursor: pointer; margin-top: 12px;
    }
    .sm-checkout-btn:hover { opacity: 0.9; }
    .fav-item {
      display: flex; align-items: center;
      gap: 12px; padding: 10px 0;
      border-bottom: 1px solid #eee;
    }
    .fav-item img { width: 60px; height: 60px; object-fit: contain; border-radius: 8px; }
    .fav-item-info { flex: 1; }
    .fav-item-info h4 { font-size: 14px; margin: 0 0 3px; }
    .fav-item-info p { font-size: 13px; color: #c72092; margin: 0; }
    .fav-remove {
      background: none; border: none;
      color: #e74c3c; font-size: 18px; cursor: pointer;
    }
    .sm-empty {
      text-align: center; color: #999;
      padding: 30px 0; font-size: 14px;
    }
    .sm-input-group { margin-bottom: 14px; }
    .sm-input-group label { display: block; font-size: 13px; margin-bottom: 5px; font-weight: 600; }
    .sm-input-group input,
    .sm-input-group select,
    .sm-input-group textarea {
      width: 100%; padding: 9px 12px;
      border: 2px solid #ddd; border-radius: 8px;
      font-size: 14px; outline: none;
      transition: border-color 0.3s;
      font-family: sans-serif;
    }
    .sm-input-group input:focus,
    .sm-input-group select:focus,
    .sm-input-group textarea:focus { border-color: #c72092; }
    .sm-input-group textarea { resize: vertical; min-height: 70px; }
    .sm-input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .sm-submit {
      width: 100%; padding: 11px;
      background: linear-gradient(to right, #c72092, #6c14d0);
      color: #fff; border: none; border-radius: 8px;
      font-size: 15px; font-weight: 700;
      cursor: pointer; margin-top: 6px;
    }
    .sm-error { color: #e74c3c; font-size: 12px; margin-top: 4px; display: none; }
    .sm-tab-row { display: flex; gap: 10px; margin-bottom: 20px; }
    .sm-tab {
      flex: 1; padding: 9px;
      border: 2px solid #ddd; border-radius: 8px;
      background: none; font-size: 14px; font-weight: 600;
      cursor: pointer; transition: all 0.2s;
    }
    .sm-tab.active {
      background: linear-gradient(to right, #c72092, #6c14d0);
      color: #fff; border-color: transparent;
    }
    .sm-tab-content { display: none; }
    .sm-tab-content.active { display: block; }
    .sm-logged-in { text-align: center; padding: 10px 0; }
    .sm-logged-in p { margin-bottom: 16px; color: #555; }
    .sm-logout {
      padding: 9px 24px;
      border: 2px solid #c72092;
      background: none; border-radius: 8px;
      color: #c72092; font-weight: 700;
      cursor: pointer; transition: 0.3s;
    }
    .sm-logout:hover { background: #c72092; color: #fff; }
    .sm-toast {
      position: fixed; bottom: 80px; left: 50%;
      transform: translateX(-50%) translateY(16px);
      background: rgba(15,15,15,0.92); color: #fff;
      padding: 11px 24px; border-radius: 30px;
      font-size: 13px; font-weight: 500;
      border: 1px solid rgba(199,32,146,0.4);
      z-index: 99999; opacity: 0;
      transition: opacity 0.3s, transform 0.3s;
      pointer-events: none; white-space: nowrap;
    }
    .sm-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .sm-divider { border: none; border-top: 1px solid #eee; margin: 14px 0; }
    .sm-user-info {
      background: linear-gradient(135deg, #f9f0ff, #fff0f8);
      border-radius: 10px; padding: 14px 16px;
      margin-bottom: 16px; text-align: center;
    }
    .sm-user-info h3 { color: #6c14d0; margin-bottom: 4px; }
    .sm-user-info span { font-size: 12px; color: #999; }
    .sm-qty { display: flex; align-items: center; gap: 6px; }
    .sm-qty button {
      width: 24px; height: 24px; border-radius: 50%;
      border: 1.5px solid #c72092; background: none;
      color: #c72092; font-size: 15px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      line-height: 1;
    }
    .sm-qty span { font-size: 14px; font-weight: 600; min-width: 20px; text-align: center; }
    .btn-wishlisted { background: linear-gradient(to right,#e74c3c,#c72092) !important; }

    #addr-overlay .sm-panel { width: 480px; }
    .addr-section-title {
      font-size: 12px; font-weight: 700; letter-spacing: 1.2px;
      text-transform: uppercase; color: #6c14d0;
      margin: 18px 0 10px;
    }
    .addr-section-title:first-of-type { margin-top: 0; }
    .addr-order-summary {
      background: linear-gradient(135deg, #f9f0ff, #fff0f8);
      border-radius: 10px; padding: 14px 16px;
      margin-bottom: 4px;
    }
    .addr-order-row {
      display: flex; justify-content: space-between;
      font-size: 13px; margin-bottom: 6px; color: #444;
    }
    .addr-order-row:last-child { margin-bottom: 0; font-weight: 700; color: #6c14d0; font-size: 15px; }
    .addr-back {
      background: none; border: 2px solid #ddd;
      border-radius: 8px; padding: 10px;
      font-size: 14px; font-weight: 600;
      cursor: pointer; color: #555; width: 100%;
      margin-top: 8px; transition: border-color 0.2s;
    }
    .addr-back:hover { border-color: #c72092; color: #c72092; }
    .sm-input-group select {
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c72092' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 12px center;
      padding-right: 32px;
      cursor: pointer;
    }

    #size-overlay .sm-panel { width: 360px; }
    .size-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin: 16px 0 20px;
    }
    .size-btn {
      padding: 10px 6px;
      border: 2px solid #ddd;
      border-radius: 8px;
      background: none;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;
    }
    .size-btn:hover { border-color: #c72092; color: #c72092; }
    .size-btn.selected {
      background: linear-gradient(to right, #c72092, #6c14d0);
      color: #fff;
      border-color: transparent;
    }
    .size-label-row {
      display: flex; justify-content: space-between;
      font-size: 11px; color: #aaa;
      margin-bottom: 14px;
      padding: 0 2px;
    }
    .size-confirm {
      width: 100%; padding: 11px;
      background: linear-gradient(to right, #c72092, #6c14d0);
      color: #fff; border: none; border-radius: 8px;
      font-size: 15px; font-weight: 700;
      cursor: pointer;
    }
    .size-confirm:disabled { opacity: 0.4; cursor: not-allowed; }
    .size-product-preview {
      display: flex; align-items: center; gap: 12px;
      padding: 12px; background: #f9f0ff;
      border-radius: 10px; margin-bottom: 4px;
    }
    .size-product-preview img { width: 55px; height: 55px; object-fit: contain; }
    .size-product-preview h4 { font-size: 14px; margin: 0 0 2px; }
    .size-product-preview p { font-size: 13px; color: #c72092; margin: 0; }
    .size-error { color: #e74c3c; font-size: 12px; margin-bottom: 8px; display: none; }

    .delivery-tracker {
      background: linear-gradient(135deg, #f0f9ff, #f9f0ff);
      border-radius: 12px;
      padding: 16px;
      margin: 14px 0 4px;
    }
    .delivery-tracker h4 {
      font-size: 13px; font-weight: 700; letter-spacing: 1px;
      text-transform: uppercase; color: #6c14d0;
      margin-bottom: 12px;
    }
    .delivery-steps {
      display: flex;
      justify-content: space-between;
      position: relative;
    }
    .delivery-steps::before {
      content: '';
      position: absolute;
      top: 14px; left: 14px; right: 14px;
      height: 2px;
      background: linear-gradient(to right, #c72092, #6c14d0);
      z-index: 0;
    }
    .delivery-step {
      display: flex; flex-direction: column;
      align-items: center; gap: 6px;
      position: relative; z-index: 1;
      flex: 1;
    }
    .delivery-step-dot {
      width: 28px; height: 28px;
      border-radius: 50%;
      background: linear-gradient(to right, #c72092, #6c14d0);
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 12px;
    }
    .delivery-step-label {
      font-size: 10px; color: #555;
      text-align: center; line-height: 1.3;
      font-weight: 600;
    }
    .delivery-eta {
      margin-top: 14px;
      text-align: center;
      font-size: 13px; color: #444;
    }
    .delivery-eta strong { color: #c72092; }
    .delivery-region-note {
      font-size: 11px; color: #999;
      text-align: center; margin-top: 4px;
    }
  `;
  document.head.appendChild(style);

  const toast = document.createElement("div");
  toast.className = "sm-toast";
  document.body.appendChild(toast);
  let toastTimer;

  function showToast(msg) {
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function makeOverlay(id) {
    const ov = document.createElement("div");
    ov.className = "sm-overlay";
    ov.id = id;
    document.body.appendChild(ov);
    ov.addEventListener("click", (e) => { if (e.target === ov) ov.classList.remove("open"); });
    return ov;
  }

  function wrapIcon(icon) {
    const wrap = document.createElement("span");
    wrap.className = "sm-icon-wrap";
    icon.parentNode.insertBefore(wrap, icon);
    wrap.appendChild(icon);
    return wrap;
  }

  const cartWrap = wrapIcon(cartIcon);
  const cartBadge = document.createElement("span");
  cartBadge.className = "sm-badge";
  cartBadge.textContent = "0";
  cartWrap.appendChild(cartBadge);

  const favWrap = wrapIcon(heartNavIcon);
  const favBadge = document.createElement("span");
  favBadge.className = "sm-badge";
  favBadge.textContent = "0";
  favWrap.appendChild(favBadge);

  function updateCartBadge() {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    cartBadge.textContent = total;
    total > 0 ? cartBadge.classList.add("show") : cartBadge.classList.remove("show");
  }

  function updateFavBadge() {
    favBadge.textContent = favorites.length;
    favorites.length > 0 ? favBadge.classList.add("show") : favBadge.classList.remove("show");
  }

  const eurSizes = [
    { eur: "36", label: "S" },
    { eur: "37", label: "S" },
    { eur: "38", label: "M" },
    { eur: "39", label: "M" },
    { eur: "40", label: "M" },
    { eur: "41", label: "L" },
    { eur: "42", label: "L" },
    { eur: "43", label: "XL" },
    { eur: "44", label: "XL" },
    { eur: "45", label: "XL" },
    { eur: "46", label: "XL" },
    { eur: "47", label: "XL" }
  ];

  const sizeOverlay = makeOverlay("size-overlay");
  const sizePanel = document.createElement("div");
  sizePanel.className = "sm-panel";
  sizePanel.innerHTML = `
    <button class="sm-close" id="size-close">✕</button>
    <h2>👟 Select Size</h2>
    <div class="size-product-preview" id="size-preview">
      <img id="size-preview-img" src="" alt="">
      <div>
        <h4 id="size-preview-name"></h4>
        <p id="size-preview-price"></p>
      </div>
    </div>
    <div class="size-label-row">
      <span>EUR Sizing</span>
      <span>S = Small &nbsp;|&nbsp; M = Medium &nbsp;|&nbsp; L = Large &nbsp;|&nbsp; XL = Extra Large</span>
    </div>
    <div class="size-grid" id="size-grid"></div>
    <div class="size-error" id="size-error">Please select a size before adding to cart.</div>
    <button class="size-confirm" id="size-confirm">Add to Cart</button>
  `;
  sizeOverlay.appendChild(sizePanel);
  document.getElementById("size-close").addEventListener("click", () => sizeOverlay.classList.remove("open"));

  let pendingCartItem = null;
  let selectedSize = null;

  function openSizePicker(item) {
    pendingCartItem = item;
    selectedSize = null;
    document.getElementById("size-preview-img").src = item.img;
    document.getElementById("size-preview-name").textContent = `${item.brand} — ${item.model}`;
    document.getElementById("size-preview-price").textContent = item.price;
    document.getElementById("size-error").style.display = "none";

    const grid = document.getElementById("size-grid");
    grid.innerHTML = eurSizes.map(s =>
      `<button class="size-btn" data-eur="${s.eur}" data-label="${s.label}">
        <div>EUR ${s.eur}</div>
        <div style="font-size:10px;color:#aaa;font-weight:400">${s.label}</div>
      </button>`
    ).join("");

    grid.querySelectorAll(".size-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        grid.querySelectorAll(".size-btn").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedSize = { eur: btn.dataset.eur, label: btn.dataset.label };
        document.getElementById("size-error").style.display = "none";
      });
    });

    sizeOverlay.classList.add("open");
  }

  document.getElementById("size-confirm").addEventListener("click", () => {
    if (!selectedSize) {
      document.getElementById("size-error").style.display = "block";
      return;
    }
    const item = pendingCartItem;
    const sizeKey = `${item.brand}|${item.model}|${selectedSize.eur}`;
    const existing = cart.find(i => i.sizeKey === sizeKey);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...item, size: `EUR ${selectedSize.eur} (${selectedSize.label})`, sizeKey, qty: 1 });
    }
    updateCartBadge();
    sizeOverlay.classList.remove("open");
    showToast(`🛒 ${item.brand} ${item.model} — EUR ${selectedSize.eur} added to cart!`);
    pendingCartItem = null;
    selectedSize = null;
  });

  const cartOverlay = makeOverlay("cart-overlay");
  const cartPanel = document.createElement("div");
  cartPanel.className = "sm-panel";
  cartPanel.innerHTML = `<button class="sm-close">✕</button><h2>🛒 My Cart</h2><div id="cart-items"></div><div class="cart-total" id="cart-total"></div><button class="sm-checkout-btn" id="checkout-btn">Checkout</button>`;
  cartOverlay.appendChild(cartPanel);
  cartPanel.querySelector(".sm-close").addEventListener("click", () => cartOverlay.classList.remove("open"));

  function renderCart() {
    const container = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    if (cart.length === 0) {
      container.innerHTML = `<div class="sm-empty">Your cart is empty 🛒</div>`;
      totalEl.textContent = "";
      return;
    }
    container.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.brand}">
        <div class="cart-item-info">
          <h4>${item.brand} — ${item.model}</h4>
          <p>${item.price}</p>
          <div class="cart-item-size">📐 Size: ${item.size}</div>
          <div class="sm-qty">
            <button data-action="dec" data-index="${i}">−</button>
            <span>${item.qty}</span>
            <button data-action="inc" data-index="${i}">+</button>
          </div>
        </div>
        <button class="cart-remove" data-remove="${i}">✕</button>
      </div>
    `).join("");

    const rawTotal = cart.reduce((sum, item) => {
      const num = parseFloat(item.price.replace(/[^0-9.]/g, ""));
      return sum + (num * item.qty);
    }, 0);
    totalEl.textContent = `Total: ₱${rawTotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;

    container.querySelectorAll(".cart-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        cart.splice(parseInt(btn.dataset.remove), 1);
        updateCartBadge();
        renderCart();
      });
    });

    container.querySelectorAll("[data-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        if (btn.dataset.action === "inc") {
          cart[idx].qty++;
        } else {
          cart[idx].qty--;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        updateCartBadge();
        renderCart();
      });
    });
  }

  const regionDelivery = {
    "NCR – Metro Manila":         { days: "1–2",  note: "Metro Manila — Next day available" },
    "Region III – Central Luzon": { days: "2–3",  note: "Luzon — Standard delivery" },
    "Region IV-A – CALABARZON":   { days: "2–3",  note: "Luzon — Standard delivery" },
    "Region IV-B – MIMAROPA":     { days: "3–5",  note: "Island delivery may vary" },
    "Region I – Ilocos":          { days: "3–4",  note: "Northern Luzon" },
    "Region II – Cagayan Valley": { days: "3–4",  note: "Northern Luzon" },
    "Region V – Bicol":           { days: "3–5",  note: "Southern Luzon" },
    "Region VI – Western Visayas":{ days: "4–6",  note: "Visayas — Inter-island" },
    "Region VII – Central Visayas":{ days: "4–6", note: "Visayas — Inter-island" },
    "Region VIII – Eastern Visayas":{ days: "5–7",note: "Visayas — Inter-island" },
    "Region IX – Zamboanga Peninsula":{ days: "5–7", note: "Mindanao" },
    "Region X – Northern Mindanao":{ days: "4–6", note: "Mindanao" },
    "Region XI – Davao":          { days: "3–5",  note: "Mindanao — Regional hub" },
    "Region XII – SOCCSKSARGEN":  { days: "4–6",  note: "Mindanao" },
    "Region XIII – Caraga":       { days: "5–7",  note: "Mindanao" },
    "BARMM":                      { days: "6–9",  note: "Remote areas may take longer" },
    "CAR – Cordillera":           { days: "4–6",  note: "Highland delivery" }
  };

  function getDeliveryETA(region) {
    const info = regionDelivery[region] || { days: "5–8", note: "Estimated delivery" };
    const today = new Date();
    const minDays = parseInt(info.days.split("–")[0]);
    const maxDays = parseInt(info.days.split("–")[1]);
    const earliest = new Date(today); earliest.setDate(today.getDate() + minDays);
    const latest = new Date(today); latest.setDate(today.getDate() + maxDays);
    const fmt = (d) => d.toLocaleDateString("en-PH", { month: "short", day: "numeric", weekday: "short" });
    return { range: info.days, earliest: fmt(earliest), latest: fmt(latest), note: info.note };
  }

  function buildDeliveryTracker(region) {
    if (!region) return "";
    const eta = getDeliveryETA(region);
    return `
      <div class="delivery-tracker">
        <h4>📍 Delivery Tracking — ${region}</h4>
        <div class="delivery-steps">
          <div class="delivery-step">
            <div class="delivery-step-dot">✓</div>
            <div class="delivery-step-label">Order<br>Placed</div>
          </div>
          <div class="delivery-step">
            <div class="delivery-step-dot">📦</div>
            <div class="delivery-step-label">Packing &<br>Dispatch</div>
          </div>
          <div class="delivery-step">
            <div class="delivery-step-dot">🚚</div>
            <div class="delivery-step-label">In<br>Transit</div>
          </div>
          <div class="delivery-step">
            <div class="delivery-step-dot">🏠</div>
            <div class="delivery-step-label">Out for<br>Delivery</div>
          </div>
          <div class="delivery-step">
            <div class="delivery-step-dot">✅</div>
            <div class="delivery-step-label">Delivered</div>
          </div>
        </div>
        <div class="delivery-eta">
          Estimated arrival: <strong>${eta.earliest} – ${eta.latest}</strong>
        </div>
        <div class="delivery-region-note">${eta.note} · ${eta.range} business days</div>
      </div>
    `;
  }

  const addrOverlay = makeOverlay("addr-overlay");
  const addrPanel = document.createElement("div");
  addrPanel.className = "sm-panel";
  addrPanel.id = "addr-panel";
  addrPanel.innerHTML = `
    <button class="sm-close" id="addr-close">✕</button>
    <h2>📦 Delivery Details</h2>

    <p class="addr-section-title">Order Summary</p>
    <div class="addr-order-summary" id="addr-summary"></div>

    <p class="addr-section-title">Recipient</p>
    <div class="sm-input-group">
      <label>Full Name</label>
      <input type="text" id="addr-name" placeholder="e.g. Juan dela Cruz">
      <div class="sm-error" id="addr-name-err">Full name is required</div>
    </div>
    <div class="sm-input-group">
      <label>Phone Number</label>
      <input type="tel" id="addr-phone" placeholder="e.g. 09XX XXX XXXX" maxlength="13">
      <div class="sm-error" id="addr-phone-err">Phone number must be exactly 11 digits (e.g. 09XXXXXXXXX)</div>
    </div>

    <p class="addr-section-title">Address</p>
    <div class="sm-input-group">
      <label>Street / Barangay / Building</label>
      <input type="text" id="addr-street" placeholder="e.g. 123 Rizal St, Brgy. San Pedro">
      <div class="sm-error" id="addr-street-err">Street address is required</div>
    </div>
    <div class="sm-input-row">
      <div class="sm-input-group">
        <label>City / Municipality</label>
        <input type="text" id="addr-city" placeholder="e.g. Davao City">
        <div class="sm-error" id="addr-city-err">City is required</div>
      </div>
      <div class="sm-input-group">
        <label>Province</label>
        <input type="text" id="addr-province" placeholder="e.g. Davao del Sur">
        <div class="sm-error" id="addr-province-err">Province is required</div>
      </div>
    </div>
    <div class="sm-input-row">
      <div class="sm-input-group">
        <label>ZIP Code</label>
        <input type="text" id="addr-zip" placeholder="e.g. 8000" maxlength="10">
        <div class="sm-error" id="addr-zip-err">ZIP code is required</div>
      </div>
      <div class="sm-input-group">
        <label>Region</label>
        <select id="addr-region">
          <option value="">— Select Region —</option>
          <option>NCR – Metro Manila</option>
          <option>Region I – Ilocos</option>
          <option>Region II – Cagayan Valley</option>
          <option>Region III – Central Luzon</option>
          <option>Region IV-A – CALABARZON</option>
          <option>Region IV-B – MIMAROPA</option>
          <option>Region V – Bicol</option>
          <option>Region VI – Western Visayas</option>
          <option>Region VII – Central Visayas</option>
          <option>Region VIII – Eastern Visayas</option>
          <option>Region IX – Zamboanga Peninsula</option>
          <option>Region X – Northern Mindanao</option>
          <option>Region XI – Davao</option>
          <option>Region XII – SOCCSKSARGEN</option>
          <option>Region XIII – Caraga</option>
          <option>BARMM</option>
          <option>CAR – Cordillera</option>
        </select>
        <div class="sm-error" id="addr-region-err">Region is required</div>
      </div>
    </div>

    <div id="addr-delivery-tracker"></div>

    <div class="sm-input-group">
      <label>Delivery Notes <span style="font-weight:400;color:#aaa">(optional)</span></label>
      <textarea id="addr-notes" placeholder="e.g. Leave at the gate, ring bell twice"></textarea>
    </div>

    <p class="addr-section-title">Payment Method</p>
    <div class="sm-input-group">
      <select id="addr-payment">
        <option value="">— Select Payment —</option>
        <option value="cod">Cash on Delivery (COD)</option>
        <option value="gcash">GCash</option>
        <option value="maya">Maya</option>
        <option value="card">Credit / Debit Card</option>
        <option value="bank">Bank Transfer</option>
      </select>
      <div class="sm-error" id="addr-payment-err">Please select a payment method</div>
    </div>

    <button class="sm-submit" id="addr-place-order">🛍️ Place Order</button>
    <button class="addr-back" id="addr-back">← Back to Cart</button>
  `;
  addrOverlay.appendChild(addrPanel);

  document.getElementById("addr-close").addEventListener("click", () => addrOverlay.classList.remove("open"));
  document.getElementById("addr-back").addEventListener("click", () => {
    addrOverlay.classList.remove("open");
    renderCart();
    cartOverlay.classList.add("open");
  });

  document.getElementById("addr-region").addEventListener("change", function() {
    const trackerEl = document.getElementById("addr-delivery-tracker");
    trackerEl.innerHTML = buildDeliveryTracker(this.value);
  });

  function buildAddrSummary() {
    const rawTotal = cart.reduce((sum, item) => {
      const num = parseFloat(item.price.replace(/[^0-9.]/g, ""));
      return sum + (num * item.qty);
    }, 0);
    const shipping = 99;
    const grandTotal = rawTotal + shipping;
    const summaryEl = document.getElementById("addr-summary");
    summaryEl.innerHTML = cart.map(item =>
      `<div class="addr-order-row"><span>${item.brand} ${item.model} (${item.size}) × ${item.qty}</span><span>${item.price}</span></div>`
    ).join("") +
    `<div class="addr-order-row" style="color:#888;font-size:12px;"><span>Shipping Fee</span><span>₱${shipping.toFixed(2)}</span></div>
     <div class="addr-order-row"><span>Total</span><span>₱${grandTotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</span></div>`;
  }

  document.getElementById("addr-place-order").addEventListener("click", () => {
    const fields = [
      { id: "addr-name",     errId: "addr-name-err",     check: v => v.length > 1 },
      { id: "addr-phone",    errId: "addr-phone-err",    check: v => /^[0-9]{11}$/.test(v.replace(/\s/g, "")) },
      { id: "addr-street",   errId: "addr-street-err",   check: v => v.length > 3 },
      { id: "addr-city",     errId: "addr-city-err",     check: v => v.length > 1 },
      { id: "addr-province", errId: "addr-province-err", check: v => v.length > 1 },
      { id: "addr-zip",      errId: "addr-zip-err",      check: v => v.length > 0 },
      { id: "addr-region",   errId: "addr-region-err",   check: v => v !== "" },
      { id: "addr-payment",  errId: "addr-payment-err",  check: v => v !== "" },
    ];

    fields.forEach(f => document.getElementById(f.errId).style.display = "none");

    let valid = true;
    fields.forEach(f => {
      const el = document.getElementById(f.id);
      if (!f.check(el.value.trim())) {
        document.getElementById(f.errId).style.display = "block";
        valid = false;
      }
    });
    if (!valid) return;

    const region = document.getElementById("addr-region").value;
    const eta = getDeliveryETA(region);

    cart = [];
    updateCartBadge();
    addrOverlay.classList.remove("open");
    showToast(`✅ Order placed! Expected delivery: ${eta.earliest} – ${eta.latest}`);
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) { showToast("⚠️ Your cart is empty!"); return; }
    if (!currentUser) { showToast("⚠️ Please log in to checkout."); cartOverlay.classList.remove("open"); accOverlay.classList.add("open"); return; }
    cartOverlay.classList.remove("open");
    setTimeout(() => {
      const nameEl = document.getElementById("addr-name");
      if (nameEl && currentUser && !nameEl.value) nameEl.value = currentUser.name;
      document.getElementById("addr-delivery-tracker").innerHTML = "";
      buildAddrSummary();
      addrOverlay.classList.add("open");
    }, 50);
  });

  cartIcon.addEventListener("click", () => { renderCart(); cartOverlay.classList.add("open"); });

  const favOverlay = makeOverlay("fav-overlay");
  const favPanel = document.createElement("div");
  favPanel.className = "sm-panel";
  favPanel.innerHTML = `<button class="sm-close">✕</button><h2>❤️ My Favorites</h2><div id="fav-items"></div>`;
  favOverlay.appendChild(favPanel);
  favPanel.querySelector(".sm-close").addEventListener("click", () => favOverlay.classList.remove("open"));

  function renderFavorites() {
    const container = document.getElementById("fav-items");
    if (favorites.length === 0) {
      container.innerHTML = `<div class="sm-empty">No favorites yet ❤️</div>`;
      return;
    }
    container.innerHTML = favorites.map((item, i) => `
      <div class="fav-item">
        <img src="${item.img}" alt="${item.brand}">
        <div class="fav-item-info">
          <h4>${item.brand} — ${item.model}</h4>
          <p>${item.price}</p>
        </div>
        <button class="fav-remove" data-remove="${i}">✕</button>
      </div>
    `).join("");

    container.querySelectorAll(".fav-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const removed = favorites.splice(parseInt(btn.dataset.remove), 1)[0];
        updateFavBadge();
        renderFavorites();
        document.querySelectorAll(".card").forEach(card => {
          const brand = card.querySelector("h2")?.textContent || "";
          const model = card.querySelector("p")?.textContent?.trim() || "";
          if (brand === removed.brand && model === removed.model) {
            const heart = card.querySelector(".small_card .fa-heart");
            if (heart) heart.style.color = "";
          }
        });
        showToast(`💔 Removed from favorites`);
      });
    });
  }

  heartNavIcon.addEventListener("click", () => { renderFavorites(); favOverlay.classList.add("open"); });

  const accOverlay = makeOverlay("acc-overlay");
  const accPanel = document.createElement("div");
  accPanel.className = "sm-panel";
  accPanel.id = "acc-panel";
  accPanel.innerHTML = `
    <button class="sm-close">✕</button>
    <h2>👤 Account</h2>
    <div id="acc-logged-in" style="display:none">
      <div class="sm-user-info">
        <h3 id="acc-welcome-name"></h3>
        <span id="acc-welcome-email"></span>
      </div>
      <p style="font-size:13px;color:#555;margin-bottom:12px">You are logged in. You can now add items to cart and checkout.</p>
      <hr class="sm-divider">
      <button class="sm-logout" id="logout-btn">Log Out</button>
    </div>
    <div id="acc-logged-out">
      <div class="sm-tab-row">
        <button class="sm-tab active" data-tab="login">Login</button>
        <button class="sm-tab" data-tab="register">Register</button>
      </div>
      <div class="sm-tab-content active" id="tab-login">
        <div class="sm-input-group">
          <label>Username</label>
          <input type="text" id="login-user" placeholder="Enter username">
          <div class="sm-error" id="login-user-err">Username is required</div>
        </div>
        <div class="sm-input-group">
          <label>Password</label>
          <input type="password" id="login-pass" placeholder="Enter password">
          <div class="sm-error" id="login-pass-err">Password is required</div>
        </div>
        <button class="sm-submit" id="login-submit">Login</button>
      </div>
      <div class="sm-tab-content" id="tab-register">
        <div class="sm-input-group">
          <label>Full Name</label>
          <input type="text" id="reg-name" placeholder="Enter full name">
          <div class="sm-error" id="reg-name-err">Name is required</div>
        </div>
        <div class="sm-input-group">
          <label>Email</label>
          <input type="email" id="reg-email" placeholder="Enter email">
          <div class="sm-error" id="reg-email-err">Valid email is required</div>
        </div>
        <div class="sm-input-group">
          <label>Username</label>
          <input type="text" id="reg-user" placeholder="Choose a username">
          <div class="sm-error" id="reg-user-err">Username is required</div>
        </div>
        <div class="sm-input-group">
          <label>Password</label>
          <input type="password" id="reg-pass" placeholder="Min 6 characters">
          <div class="sm-error" id="reg-pass-err">Min 6 characters required</div>
        </div>
        <button class="sm-submit" id="reg-submit">Create Account</button>
      </div>
    </div>
  `;
  accOverlay.appendChild(accPanel);
  accPanel.querySelector(".sm-close").addEventListener("click", () => accOverlay.classList.remove("open"));

  accPanel.querySelectorAll(".sm-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      accPanel.querySelectorAll(".sm-tab").forEach(t => t.classList.remove("active"));
      accPanel.querySelectorAll(".sm-tab-content").forEach(c => c.classList.remove("active"));
      tab.classList.add("active");
      accPanel.querySelector(`#tab-${tab.dataset.tab}`).classList.add("active");
    });
  });

  function setLoggedIn(user) {
    currentUser = user;
    document.getElementById("acc-logged-in").style.display = "block";
    document.getElementById("acc-logged-out").style.display = "none";
    document.getElementById("acc-welcome-name").textContent = user.name;
    document.getElementById("acc-welcome-email").textContent = user.username;
    userIcon.style.color = "#c72092";
  }

  function setLoggedOut() {
    currentUser = null;
    document.getElementById("acc-logged-in").style.display = "none";
    document.getElementById("acc-logged-out").style.display = "block";
    userIcon.style.color = "";
  }

  document.getElementById("logout-btn").addEventListener("click", () => {
    setLoggedOut();
    accOverlay.classList.remove("open");
    showToast("👋 Logged out successfully.");
  });

  document.getElementById("login-submit").addEventListener("click", () => {
    const u = document.getElementById("login-user").value.trim();
    const p = document.getElementById("login-pass").value.trim();
    let valid = true;
    document.getElementById("login-user-err").style.display = "none";
    document.getElementById("login-pass-err").style.display = "none";
    if (!u) { document.getElementById("login-user-err").style.display = "block"; valid = false; }
    if (!p) { document.getElementById("login-pass-err").style.display = "block"; valid = false; }
    if (!valid) return;
    setLoggedIn({ name: u, username: u });
    accOverlay.classList.remove("open");
    showToast(`👟 Welcome back, ${u}!`);
  });

  let users = [];

  document.getElementById("reg-submit").addEventListener("click", () => {
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const user = document.getElementById("reg-user").value.trim();
    const pass = document.getElementById("reg-pass").value.trim();
    let valid = true;
    ["reg-name-err","reg-email-err","reg-user-err","reg-pass-err"].forEach(id => {
      document.getElementById(id).style.display = "none";
    });
    if (!name) { document.getElementById("reg-name-err").style.display = "block"; valid = false; }
    if (!email || !email.includes("@")) { document.getElementById("reg-email-err").style.display = "block"; valid = false; }
    if (!user) { document.getElementById("reg-user-err").style.display = "block"; valid = false; }
    if (pass.length < 6) { document.getElementById("reg-pass-err").style.display = "block"; valid = false; }
    if (!valid) return;
    users.push({ name, email, username: user, password: pass });
    setLoggedIn({ name, username: user });
    accOverlay.classList.remove("open");
    showToast(`🎉 Account created! Welcome, ${name}!`);
  });

  userIcon.addEventListener("click", () => {
    if (currentUser) {
      document.getElementById("acc-logged-in").style.display = "block";
      document.getElementById("acc-logged-out").style.display = "none";
      document.getElementById("acc-welcome-name").textContent = currentUser.name;
      document.getElementById("acc-welcome-email").textContent = currentUser.username;
    } else {
      document.getElementById("acc-logged-in").style.display = "none";
      document.getElementById("acc-logged-out").style.display = "block";
    }
    accOverlay.classList.add("open");
  });

  document.querySelectorAll(".card").forEach(card => {
    const addBtn = card.querySelector(".btn");
    const heartBtn = card.querySelector(".small_card .fa-heart");
    const img = card.querySelector(".image img")?.src || "";
    const brand = card.querySelector("h2")?.textContent || "";
    const model = card.querySelector("p")?.textContent?.trim() || "";
    const price = card.querySelector("h3")?.textContent || "";

    if (addBtn) {
      addBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openSizePicker({ brand, model, price, img });
      });
    }

    if (heartBtn) {
      heartBtn.style.cursor = "pointer";
      heartBtn.addEventListener("click", () => {
        const alreadyFaved = favorites.some(i => i.brand === brand && i.model === model);
        if (alreadyFaved) {
          const idx = favorites.findIndex(i => i.brand === brand && i.model === model);
          favorites.splice(idx, 1);
          heartBtn.style.color = "";
          showToast(`💔 Removed from favorites`);
        } else {
          favorites.push({ brand, model, price, img });
          heartBtn.style.color = "#e74c3c";
          heartBtn.animate([{ transform: "scale(1.6)" }, { transform: "scale(1)" }], { duration: 300 });
          showToast(`❤️ ${brand} ${model} added to favorites!`);
        }
        updateFavBadge();
      });
    }
  });

  const existingLoginForm = document.querySelector(".login_form form");
  if (existingLoginForm) {
    const submitBtn = existingLoginForm.querySelector("button[type='submit']");
    submitBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      const u = existingLoginForm.querySelector('input[name="user"]').value.trim();
      const p = existingLoginForm.querySelector('input[name="password"]').value.trim();
      if (!u || !p) { showToast("⚠️ Please fill in all fields."); return; }
      if (p.length < 6) { showToast("⚠️ Password must be at least 6 characters."); return; }
      setLoggedIn({ name: u, username: u });
      existingLoginForm.reset();
      showToast(`👟 Welcome back, ${u}!`);
    });
  }

});
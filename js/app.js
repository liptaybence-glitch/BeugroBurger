/* =========================================================
   Beugró Burger – oldal logika
   (étlap renderelés, szűrés, kosár, rendelés)
   ========================================================= */

(function () {
  "use strict";

  const CART_KEY = "beugro-burger-cart";
  const ORDER_EMAIL = "alfacafe.esztergom@gmail.com";

  const fmt = (n) => n.toLocaleString("hu-HU") + " Ft";
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => s.replace(/"/g, "&quot;");

  const itemById = Object.fromEntries(MENU_ITEMS.map((i) => [i.id, i]));

  /* ---------- Kosár állapot ---------- */
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY)) || {};
      // csak létező tételeket tartunk meg
      return Object.fromEntries(
        Object.entries(raw).filter(([id, qty]) => itemById[id] && qty > 0)
      );
    } catch {
      return {};
    }
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function cartCount() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
  }

  function cartTotal() {
    return Object.entries(cart).reduce(
      (sum, [id, qty]) => sum + itemById[id].price * qty, 0
    );
  }

  function addToCart(id, qty = 1) {
    cart[id] = (cart[id] || 0) + qty;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
    updateCartBadge(true);
  }

  /* ---------- Kedvencek ---------- */
  function renderFavorites() {
    const grid = $("#favoritesGrid");
    grid.innerHTML = FAVORITES.map(({ itemId, cutout, tag }) => {
      const i = itemById[itemId];
      if (!i) return "";
      return `
        <article class="favorite-card">
          <span class="favorite-tag">${tag}</span>
          <div class="favorite-img">
            <img src="${cutout}" alt="${esc(i.name)}" loading="lazy">
          </div>
          <h3>${i.name}</h3>
          <div class="favorite-foot">
            <span class="price-chip">${fmt(i.price)}</span>
            <button class="add-btn" data-add="${i.id}">+ Kosárba</button>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Étlap ---------- */
  let activeCategory = "all";
  let searchTerm = "";

  function renderFilters() {
    const box = $("#categoryFilters");
    box.innerHTML = [{ id: "all", label: "Összes" }, ...MENU_CATEGORIES]
      .map(
        (c) => `
        <button class="filter-pill${c.id === activeCategory ? " active" : ""}"
                data-cat="${c.id}" role="tab"
                aria-selected="${c.id === activeCategory}">
          ${c.label}
        </button>`
      )
      .join("");
  }

  function photoCard(i, idx) {
    return `
      <article class="menu-card" style="animation-delay:${Math.min(idx * 35, 350)}ms">
        <div class="menu-card-media${i.cutout ? " contain" : ""}">
          <img src="${i.img}" alt="${esc(i.name)}" loading="lazy">
          <span class="price-chip">${fmt(i.price)}</span>
        </div>
        <div class="menu-card-body">
          <h3>${i.name}</h3>
          <p>${i.desc}</p>
          <div class="menu-card-foot">
            <button class="add-btn" data-add="${i.id}">+ Kosárba</button>
          </div>
        </div>
      </article>`;
  }

  function compactCard(i, idx) {
    return `
      <article class="menu-card compact" style="animation-delay:${Math.min(idx * 35, 350)}ms">
        <div class="menu-card-body">
          <h3>${i.name}</h3>
          <p>${i.desc}</p>
        </div>
        <span class="compact-price">${fmt(i.price)}</span>
        <button class="add-btn" data-add="${i.id}" aria-label="${esc(i.name)} kosárba">+</button>
      </article>`;
  }

  function renderMenu() {
    const grid = $("#menuGrid");
    const term = searchTerm.trim().toLowerCase();
    const items = MENU_ITEMS.filter((i) => {
      const inCat = activeCategory === "all" || i.cat === activeCategory;
      const inSearch =
        !term ||
        i.name.toLowerCase().includes(term) ||
        i.desc.toLowerCase().includes(term);
      return inCat && inSearch;
    });

    grid.innerHTML = items
      .map((i, idx) => (i.img ? photoCard(i, idx) : compactCard(i, idx)))
      .join("");

    $("#menuEmpty").hidden = items.length > 0;
  }

  /* ---------- Kosár UI ---------- */
  function updateCartBadge(bump = false) {
    const count = cartCount();
    const badge = $("#cartCount");
    badge.textContent = count;
    badge.hidden = count === 0;
    if (bump && count > 0) {
      badge.classList.remove("bump");
      void badge.offsetWidth; // animáció újraindítása
      badge.classList.add("bump");
    }
  }

  function cartThumb(i) {
    if (i.img) {
      return `<img class="cart-item-thumb" src="${i.img}" alt="" loading="lazy">`;
    }
    return `<span class="cart-item-thumb letter" aria-hidden="true">${i.name[0]}</span>`;
  }

  function renderCart() {
    const list = $("#cartItems");
    const entries = Object.entries(cart);
    const hasItems = entries.length > 0;

    $("#cartEmpty").hidden = hasItems;
    $("#cartFooter").hidden = !hasItems;

    list.innerHTML = entries
      .map(([id, qty]) => {
        const i = itemById[id];
        return `
        <div class="cart-item">
          ${cartThumb(i)}
          <div class="cart-item-info">
            <h4>${i.name}</h4>
            <span class="price">${fmt(i.price * qty)}</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" data-dec="${id}" aria-label="${esc(i.name)} mennyiség csökkentése">−</button>
            <span class="qty-value">${qty}</span>
            <button class="qty-btn" data-inc="${id}" aria-label="${esc(i.name)} mennyiség növelése">+</button>
          </div>
        </div>`;
      })
      .join("");

    $("#cartTotal").textContent = fmt(cartTotal());
    updateCartBadge();
  }

  const drawer = $("#cartDrawer");
  const cartOverlay = $("#cartOverlay");

  function openCart() {
    renderCart();
    cartOverlay.hidden = false;
    requestAnimationFrame(() => cartOverlay.classList.add("visible"));
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartOverlay.classList.remove("visible");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => (cartOverlay.hidden = true), 250);
  }

  /* ---------- Rendelés (checkout) ---------- */
  const checkoutOverlay = $("#checkoutOverlay");
  const checkoutForm = $("#checkoutForm");

  function orderLines() {
    return Object.entries(cart).map(([id, qty]) => {
      const i = itemById[id];
      return { name: i.name, qty, sum: i.price * qty };
    });
  }

  function renderCheckoutSummary() {
    const lines = orderLines();
    $("#checkoutSummary").innerHTML = `
      <ul>
        ${lines
          .map(
            (l) =>
              `<li><span>${l.qty} × ${l.name}</span><span>${fmt(l.sum)}</span></li>`
          )
          .join("")}
        <li class="sum"><span>Összesen</span><span>${fmt(cartTotal())}</span></li>
      </ul>`;
  }

  function openCheckout() {
    if (cartCount() === 0) return;
    closeCart();
    renderCheckoutSummary();
    checkoutOverlay.hidden = false;
    requestAnimationFrame(() => checkoutOverlay.classList.add("visible"));
    document.body.style.overflow = "hidden";
  }

  function closeCheckout() {
    checkoutOverlay.classList.remove("visible");
    document.body.style.overflow = "";
    setTimeout(() => (checkoutOverlay.hidden = true), 250);
  }

  function buildOrderText(data) {
    const lines = orderLines()
      .map((l) => `  • ${l.qty} × ${l.name} – ${fmt(l.sum)}`)
      .join("\n");
    return [
      "ÚJ RENDELÉS – Beugró Burger",
      "----------------------------",
      lines,
      "----------------------------",
      `Összesen: ${fmt(cartTotal())}`,
      "",
      `Név: ${data.name}`,
      `Telefon: ${data.phone}`,
      `Átvétel: ${data.mode}`,
      data.mode === "Házhozszállítás" ? `Cím: ${data.address}` : null,
      data.note ? `Megjegyzés: ${data.note}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function readForm() {
    const f = new FormData(checkoutForm);
    return {
      name: (f.get("name") || "").toString().trim(),
      phone: (f.get("phone") || "").toString().trim(),
      mode: (f.get("mode") || "").toString(),
      address: (f.get("address") || "").toString().trim(),
      note: (f.get("note") || "").toString().trim(),
    };
  }

  function validateForm(data) {
    if (!data.name || !data.phone) {
      toast("Kérlek add meg a neved és a telefonszámod! 📞");
      return false;
    }
    if (data.mode === "Házhozszállítás" && !data.address) {
      toast("Házhozszállításhoz add meg a címed! 📍");
      return false;
    }
    return true;
  }

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = readForm();
    if (!validateForm(data)) return;
    const body = buildOrderText(data);
    const subject = `Online rendelés – ${data.name}`;
    window.location.href =
      `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    toast("Megnyitottuk a leveleződ – küldd el a rendelést! ✉️");
  });

  $("#copyOrder").addEventListener("click", async () => {
    const data = readForm();
    if (!validateForm(data)) return;
    const text = buildOrderText(data);
    try {
      await navigator.clipboard.writeText(text);
      toast("Rendelés a vágólapon – hívj minket és diktáld be! 📋");
    } catch {
      toast("A másolás nem sikerült – írd le kézzel, vagy küldd e-mailben.");
    }
  });

  // Cím mező mutatása házhozszállításnál
  checkoutForm.addEventListener("change", (e) => {
    if (e.target.name === "mode") {
      const delivery = e.target.value === "Házhozszállítás";
      const field = $("#addressField");
      field.hidden = !delivery;
      field.querySelector("input").required = delivery;
    }
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2600);
  }

  /* ---------- Nyitvatartás ---------- */
  function updateOpenStatus() {
    // [nyitás, zárás] órában; null = zárva
    const hours = { 0: [11, 19], 1: null, 2: null, 3: [10, 19], 4: [10, 19], 5: [10, 21], 6: [10, 21] };
    const now = new Date();
    const day = now.getDay();
    const h = now.getHours() + now.getMinutes() / 60;

    document.querySelectorAll("#hoursTable tr").forEach((tr) => {
      tr.classList.toggle("today", Number(tr.dataset.day) === day);
    });

    const today = hours[day];
    const note = $("#openNow");
    if (today && h >= today[0] && h < today[1]) {
      note.textContent = `● Most nyitva – ${today[1]}:00-ig várunk!`;
      note.className = "hours-note open";
    } else {
      note.textContent = "● Jelenleg zárva – nézd meg, mikor nyitunk!";
      note.className = "hours-note closed-now";
    }
  }

  /* ---------- Események ---------- */
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      addToCart(add.dataset.add, 1);
      toast(`${itemById[add.dataset.add].name} a kosárban! ✔`);
      return;
    }
    const inc = e.target.closest("[data-inc]");
    if (inc) { addToCart(inc.dataset.inc, 1); return; }
    const dec = e.target.closest("[data-dec]");
    if (dec) { addToCart(dec.dataset.dec, -1); return; }

    const pill = e.target.closest(".filter-pill");
    if (pill) {
      activeCategory = pill.dataset.cat;
      renderFilters();
      renderMenu();
    }
  });

  $("#menuSearch").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderMenu();
  });

  $("#cartButton").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
  $("#cartClear").addEventListener("click", () => {
    cart = {};
    saveCart();
    renderCart();
  });
  $("#checkoutOpen").addEventListener("click", openCheckout);
  $("#checkoutClose").addEventListener("click", closeCheckout);
  checkoutOverlay.addEventListener("click", (e) => {
    if (e.target === checkoutOverlay) closeCheckout();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeCart(); closeCheckout(); }
  });

  // Mobil navigáció
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Fejléc árnyék görgetésre
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal animációk
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          observer.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ---------- Indítás ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderFavorites();
  renderFilters();
  renderMenu();
  renderCart();
  updateOpenStatus();
  setInterval(updateOpenStatus, 60_000);
})();

/* سيلا مول للمفروشات — storefront logic */
(function () {
  "use strict";

  const money = (n) => n.toLocaleString("en-US");
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- year ---------- */
  const yr = $("#yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- offers ---------- */
  const offersGrid = $("#offersGrid");
  if (offersGrid) {
    offersGrid.innerHTML = OFFERS.map((o) => {
      const priceHtml = o.price
        ? `<div class="op">${money(o.price)} <span class="cur">جنيه</span>${o.old ? `<span class="old">${money(o.old)}</span>` : ""}</div>`
        : `<div class="op">${o.priceText || ""}</div>`;
      return `<article class="offer reveal">
        <span class="tag">${o.tag}</span>
        <h3>${o.title}</h3>
        ${priceHtml}
        <p>${o.note || ""}</p>
      </article>`;
    }).join("");
  }

  /* ---------- categories ---------- */
  const catsGrid = $("#catsGrid");
  const counts = {};
  PRODUCTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
  if (catsGrid) {
    catsGrid.innerHTML = CATEGORIES.filter((c) => c.id !== "all").map((c) => `
      <button class="cat reveal" data-cat="${c.id}" type="button">
        <span class="ci">${c.icon}</span>
        <span>
          <span class="cn">${c.name}</span>
          <span class="cc">${counts[c.id] || 0} منتج</span>
        </span>
      </button>`).join("");
  }

  /* ---------- filters ---------- */
  const chips = $("#chips");
  let activeCat = "all";
  let query = "";

  function renderChips() {
    if (!chips) return;
    chips.innerHTML = CATEGORIES.map((c) => {
      const n = c.id === "all" ? PRODUCTS.length : (counts[c.id] || 0);
      return `<button class="chip${c.id === activeCat ? " active" : ""}" data-cat="${c.id}" type="button">${c.name} <span style="opacity:.6">(${n})</span></button>`;
    }).join("");
  }

  /* ---------- products ---------- */
  const grid = $("#grid");

  function priceHtml(p, big) {
    if (p.price) {
      return `<span class="now">${money(p.price)}</span><span class="cur">جنيه</span>${p.old ? `<span class="old">${money(p.old)}</span>` : ""}`;
    }
    return `<span class="ask">السعر على الطلب</span>`;
  }

  function renderProducts() {
    if (!grid) return;
    const q = query.trim();
    const list = PRODUCTS.filter((p) => {
      const okCat = activeCat === "all" || p.cat === activeCat;
      const okQ = !q || (p.name + " " + p.desc + " " + p.catName).includes(q);
      return okCat && okQ;
    });
    if (!list.length) {
      grid.innerHTML = `<div class="empty">مفيش نتايج للبحث ده. جرّب كلمة تانية أو اتصل بينا.</div>`;
      return;
    }
    grid.innerHTML = list.map((p) => `
      <article class="card reveal" data-id="${p.id}">
        <div class="thumb">
          ${p.badge ? `<span class="badge${p.badge.indexOf("خصم") === 0 || p.badge === "عرض" ? " sale" : ""}">${p.badge}</span>` : ""}
          <img src="${p.img}" alt="${p.name}" loading="lazy">
        </div>
        <div class="body">
          <div class="cat-line">${p.catName}</div>
          <h3>${p.name}</h3>
          <p class="desc">${p.desc}</p>
          <div class="foot">
            <div class="price">${priceHtml(p)}</div>
            <button class="add" type="button" data-order="${p.id}">اطلب</button>
          </div>
        </div>
      </article>`).join("");
    revealObserve();
  }

  /* ---------- modal ---------- */
  const modal = $("#modal");
  const mImg = $("#mImg"), mTitle = $("#mTitle"), mCat = $("#mCat"),
        mDesc = $("#mDesc"), mPrice = $("#mPrice"), mFeats = $("#mFeats");

  function openProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || !modal) return;
    mImg.src = p.img; mImg.alt = p.name;
    mCat.textContent = p.catName;
    mTitle.textContent = p.name;
    mDesc.textContent = p.desc;
    mPrice.innerHTML = priceHtml(p);
    mFeats.innerHTML = (p.feats || []).map((f) => `<li>${f}</li>`).join("");
    $("#mOrder").dataset.order = p.id;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close]");
    if (closeBtn) { closeModal(); return; }

    const orderBtn = e.target.closest("[data-order]");
    if (orderBtn) {
      e.preventDefault();
      goToOrder(orderBtn.dataset.order);
      return;
    }

    const card = e.target.closest(".card");
    if (card && !e.target.closest(".add")) {
      openProduct(card.dataset.id);
      return;
    }

    const chip = e.target.closest("[data-cat]");
    if (chip) {
      activeCat = chip.dataset.cat;
      renderChips();
      renderProducts();
      $$(".cat").forEach((c) => c.classList.toggle("active", c.dataset.cat === activeCat));
      const target = $("#products");
      if (target && chip.classList.contains("cat")) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- order form ---------- */
  const select = $("#fitem");
  function fillSelect() {
    if (!select) return;
    select.innerHTML = `<option value="">اختار من المعروضات (اختياري)</option>` +
      PRODUCTS.map((p) => `<option value="${p.id}">${p.name}</option>`).join("") +
      `<option value="custom">طلب مخصص / عرض سعر</option>`;
  }

  function goToOrder(id) {
    closeModal();
    if (select && id) select.value = id;
    const section = $("#order");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => { const n = $("#fname"); if (n) n.focus({ preventScroll: true }); }, 500);
  }

  const form = $("#orderForm");
  const msg = $("#formMsg");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#fname").value.trim();
      const phone = $("#fphone").value.trim();
      const itemId = select ? select.value : "";
      const notes = $("#fnotes").value.trim();
      msg.className = "form-msg";

      if (name.length < 3) {
        msg.classList.add("err");
        msg.textContent = "اكتب اسمك من فضلك.";
        $("#fname").focus();
        return;
      }
      if (!/^[0-9+\s-]{8,}$/.test(phone)) {
        msg.classList.add("err");
        msg.textContent = "اكتب رقم موبايل صحيح.";
        $("#fphone").focus();
        return;
      }

      const item = itemId && itemId !== "custom"
        ? (PRODUCTS.find((p) => p.id === itemId) || {}).name
        : (itemId === "custom" ? "طلب مخصص / عرض سعر" : "استفسار عام");

      const lines = [
        "طلب جديد من موقع سيلا مول للمفروشات",
        "الاسم: " + name,
        "الموبايل: " + phone,
        "الطلب: " + item
      ];
      if (notes) lines.push("تفاصيل: " + notes);

      const url = "https://wa.me/" + STORE.phone.replace(/[^0-9]/g, "") + "?text=" + encodeURIComponent(lines.join("\n"));
      msg.classList.add("ok");
      msg.textContent = "بنفتح واتساب برسالة الطلب…";
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- reveal on scroll ---------- */
  let io = null;
  function revealObserve() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -40px 0px", threshold: 0.08 });
    }
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  }

  /* ---------- search ---------- */
  const q = $("#q");
  if (q) {
    q.addEventListener("input", () => { query = q.value; renderProducts(); });
  }

  /* ---------- boot ---------- */
  renderChips();
  renderProducts();
  fillSelect();
  revealObserve();
})();

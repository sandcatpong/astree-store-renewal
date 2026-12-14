(() => {
  const DATA = window.ASTREE_DATA;
  const fmt = (n) => Number(n).toLocaleString("ko-KR") + "원";

  const GROUP_MAP = {
    apparel_group: ["top", "shorts", "skort", "tracksuit", "outer"],
    outerwear_group: ["tracksuit", "outer"],
    bags_group: ["backpack", "crossbag"],
    cases_group: ["hardcase", "softcase"],
    gear_group: ["backpack", "crossbag", "hardcase", "softcase"]
  };

  const GROUP_LABEL = {
    all: "2026/27 전제품 공식 라인업",
    apparel_group: "탁구의류 전체 라인업 (12종)",
    outerwear_group: "트레이닝복 · 자켓 · 후리스 (3종)",
    bags_group: "백팩 · 크로스백 (4종)",
    cases_group: "4각 하드케이스 · 조롱박 천케이스 (8종)",
    gear_group: "가방 · 라켓케이스 전체 (12종)"
  };

  const state = {
    category: "all",
    grade: "all",
    sort: "catalog",
    query: "",
    activeColorBySku: {},
    cart: [],
    modalSku: null,
    modalColorIdx: 0,
    modalSizeIdx: 0,
    clubPkg: "starter",
    specTab: "all26"
  };

  // Pre-seed 0-based active color
  DATA.products.forEach((p) => { state.activeColorBySku[p.sku] = 0; });

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function gradeClass(g) {
    if (g === "PRO TOUR") return "pro";
    if (g === "CLUB CORE") return "club";
    return "life";
  }

  function getProduct(sku) {
    return DATA.products.find((p) => p.sku === sku);
  }

  // ---------- 1. Mega Dropdown Menu (Hover + Click Friendly) ----------
  function closeAllMega() {
    $$(".nav-item.has-mega.open").forEach((li) => li.classList.remove("open"));
  }

  function initMegaMenu() {
    const items = $$(".nav-item.has-mega");
    let closeTimer = null;

    items.forEach((li) => {
      li.addEventListener("mouseenter", () => {
        clearTimeout(closeTimer);
        closeAllMega();
        li.classList.add("open");
      });
      li.addEventListener("mouseleave", () => {
        closeTimer = setTimeout(() => li.classList.remove("open"), 140);
      });
      const trigger = $(".nav-trigger", li);
      trigger.addEventListener("click", (e) => {
        // Clicking top trigger both toggles mega or filters smoothly
        const wasOpen = li.classList.contains("open");
        closeAllMega();
        if (!wasOpen) {
          li.classList.add("open");
        }
        const f = trigger.dataset.navFilter;
        const sc = trigger.dataset.scroll;
        if (f) {
          applyCategory(f, true);
        } else if (sc) {
          scrollToId(sc);
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-bar")) closeAllMega();
      if (!e.target.closest(".search-wrap")) $("#searchSuggest").classList.remove("open");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllMega();
        closeModal();
        closeCart();
        $("#mobileDrawer").classList.remove("open");
      }
    });
  }

  // ---------- 2. Navigation & Scroll Wiring ----------
  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 128;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  function applyCategory(catId, doScroll = false) {
    state.category = catId;
    closeAllMega();
    renderCatTabs();
    renderQuickTiles();
    renderProducts();
    updateTopNavActive(catId);
    if (doScroll) scrollToId("catalogSection");
  }

  function updateTopNavActive(catId) {
    $$(".nav-trigger").forEach((btn) => btn.classList.remove("active"));
    const direct = $(`.nav-trigger[data-nav-filter="${catId}"]`);
    if (direct) {
      direct.classList.add("active");
      return;
    }
    if (GROUP_MAP.apparel_group.includes(catId) || catId === "outerwear_group") {
      $(`.nav-trigger[data-nav-filter="apparel_group"]`)?.classList.add("active");
    } else if (GROUP_MAP.gear_group.includes(catId) || catId === "bags_group" || catId === "cases_group") {
      $(`.nav-trigger[data-nav-filter="gear_group"]`)?.classList.add("active");
    }
  }

  function initGlobalDelegates() {
    document.body.addEventListener("click", (e) => {
      const navBtn = e.target.closest("[data-nav-filter]");
      if (navBtn && !navBtn.closest(".nav-item.has-mega > .nav-trigger")) {
        e.preventDefault();
        applyCategory(navBtn.dataset.navFilter, true);
        $("#mobileDrawer").classList.remove("open");
        return;
      }

      const openSkuEl = e.target.closest("[data-open-sku]");
      if (openSkuEl) {
        e.preventDefault();
        closeAllMega();
        openModal(openSkuEl.dataset.openSku);
        $("#mobileDrawer").classList.remove("open");
        return;
      }

      const scrollBtn = e.target.closest("[data-scroll]");
      if (scrollBtn && !scrollBtn.closest(".nav-item.has-mega > .nav-trigger")) {
        e.preventDefault();
        closeAllMega();
        scrollToId(scrollBtn.dataset.scroll);
        $("#mobileDrawer").classList.remove("open");
        return;
      }
    });

    $("#brandHomeBtn").addEventListener("click", (e) => {
      e.preventDefault();
      state.query = "";
      state.grade = "all";
      $("#globalSearch").value = "";
      $("#searchClearBtn").classList.remove("visible");
      $$(".grade-pill").forEach((b) => b.classList.toggle("active", b.dataset.grade === "all"));
      applyCategory("all", false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- 3. Live Search ----------
  function initSearch() {
    const input = $("#globalSearch");
    const clearBtn = $("#searchClearBtn");
    const suggest = $("#searchSuggest");

    function updateSuggest() {
      const q = input.value.trim().toLowerCase();
      clearBtn.classList.toggle("visible", q.length > 0);
      if (!q) {
        suggest.classList.remove("open");
        state.query = "";
        renderProducts();
        return;
      }
      const matches = DATA.products.filter((p) => {
        const hay = `${p.sku} ${p.name} ${p.enName} ${p.categoryLabel} ${p.grade} ${p.specShort} ${p.colors.map(c => c.name).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });
      if (matches.length === 0) {
        suggest.innerHTML = `<div style="padding:14px 16px;font-size:13px;color:#64748b;">'${input.value.trim()}'에 일치하는 상품이 없습니다.</div>`;
      } else {
        suggest.innerHTML = matches.slice(0, 6).map((p) => `
          <div class="suggest-item" data-open-sku="${p.sku}">
            <img src="${p.colors[0].img}" alt="${p.name}" />
            <div class="suggest-meta">
              <div class="suggest-title">${p.name}</div>
              <div class="suggest-sub">${p.sku} · ${p.categoryLabel} · ${p.grade}</div>
            </div>
            <div class="suggest-price">${fmt(p.price)}</div>
          </div>
        `).join("");
      }
      suggest.classList.add("open");
    }

    function commitSearch() {
      state.query = input.value.trim();
      suggest.classList.remove("open");
      if (state.query) {
        state.category = "all";
        renderCatTabs();
        renderProducts();
        scrollToId("catalogSection");
      }
    }

    input.addEventListener("input", updateSuggest);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commitSearch();
      }
    });
    $("#searchSubmitBtn").addEventListener("click", commitSearch);
    clearBtn.addEventListener("click", () => {
      input.value = "";
      state.query = "";
      clearBtn.classList.remove("visible");
      suggest.classList.remove("open");
      renderProducts();
      input.focus();
    });
  }

  // ---------- 4. Quick Category Icon Bar ----------
  function renderQuickTiles() {
    const grid = $("#quickCatGrid");
    grid.innerHTML = DATA.quickTiles.map((t) => {
      const active = t.filter && state.category === t.filter ? "active" : "";
      const attr = t.action === "scroll-club"
        ? `data-scroll="clubSection"`
        : `data-nav-filter="${t.filter}"`;
      return `
        <button type="button" class="quick-tile ${active}" ${attr}>
          <div class="quick-thumb"><img src="${t.thumb}" alt="${t.label}" loading="lazy" /></div>
          <span class="quick-label">${t.label}</span>
          <span class="quick-sub">${t.sub}</span>
        </button>
      `;
    }).join("");
  }

  // ---------- 5. Category Tabs & Grade Filter & Product Grid ----------
  function renderCatTabs() {
    const container = $("#catTabs");
    container.innerHTML = DATA.categories.map((c) => {
      const active = state.category === c.id ? "active" : "";
      return `<button type="button" class="cat-tab ${active}" data-tab-cat="${c.id}">${c.short}<span class="cnt">${c.count}</span></button>`;
    }).join("");

    $$("[data-tab-cat]", container).forEach((btn) => {
      btn.addEventListener("click", () => applyCategory(btn.dataset.tabCat, false));
    });
  }

  function initFilters() {
    $$(".grade-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.grade = btn.dataset.grade;
        $$(".grade-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderProducts();
      });
    });

    $("#sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });
  }

  function getFilteredProducts() {
    let list = DATA.products.slice();
    if (state.category !== "all") {
      if (GROUP_MAP[state.category]) {
        list = list.filter((p) => GROUP_MAP[state.category].includes(p.category));
      } else {
        list = list.filter((p) => p.category === state.category);
      }
    }
    if (state.grade !== "all") {
      list = list.filter((p) => p.grade === state.grade);
    }
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter((p) => {
        const hay = `${p.sku} ${p.name} ${p.enName} ${p.categoryLabel} ${p.grade} ${p.specShort} ${p.colors.map(c => c.name).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });
    }
    if (state.sort === "popular") list.sort((a, b) => b.popularity - a.popularity);
    else if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }

  function renderProducts() {
    const grid = $("#productGrid");
    const list = getFilteredProducts();

    // Update heading
    const catObj = DATA.categories.find((c) => c.id === state.category);
    let heading = GROUP_LABEL[state.category] || (catObj ? `${catObj.name} (${catObj.count}종)` : "2026/27 전제품 공식 라인업");
    if (state.query) heading = `'${state.query}' 검색 결과`;
    $("#catalogHeading").textContent = heading;
    $("#resultCount").innerHTML = `총 <strong>${list.length}</strong>개 상품`;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="font-size:16px;font-weight:800;color:#0b172a;margin:0 0 8px;">조건에 맞는 상품이 없습니다.</p>
          <p style="font-size:13.5px;color:#64748b;margin:0 0 16px;">필터를 초기화하면 애즈트리 2026/27 전체 26종을 바로 확인할 수 있습니다.</p>
          <button type="button" class="btn-primary" id="resetFilterBtn">전체 26종 보기</button>
        </div>
      `;
      $("#resetFilterBtn").addEventListener("click", () => {
        state.category = "all";
        state.grade = "all";
        state.query = "";
        $("#globalSearch").value = "";
        $("#searchClearBtn").classList.remove("visible");
        $$(".grade-pill").forEach((b) => b.classList.toggle("active", b.dataset.grade === "all"));
        renderCatTabs();
        renderQuickTiles();
        renderProducts();
      });
      return;
    }

    grid.innerHTML = list.map((p) => {
      const cIdx = state.activeColorBySku[p.sku] || 0;
      const activeColor = p.colors[cIdx] || p.colors[0];
      const swatchesHtml = p.colors.length > 1
        ? `<div class="swatch-row">${p.colors.map((c, idx) => `
            <button type="button" class="swatch-dot ${idx === cIdx ? "active" : ""}"
              style="background:${c.hex}" title="${c.name}"
              data-card-swatch="${p.sku}" data-color-idx="${idx}" aria-label="${c.name}"></button>
          `).join("")}</div>`
        : `<span style="font-size:11px;color:#94a3b8;font-weight:600;">${p.sizeSummary}</span>`;

      return `
        <article class="product-card" data-sku-card="${p.sku}">
          <div class="card-media" data-open-sku="${p.sku}">
            <img src="${activeColor.img}" alt="${p.name} - ${activeColor.name}" loading="lazy" />
            <div class="card-badges-top">
              <span class="grade-tag ${gradeClass(p.grade)}">${p.grade}</span>
              <span class="sku-tag">${p.sku}</span>
            </div>
            ${p.badge ? `<span class="hot-ribbon">${p.badge}</span>` : ""}
          </div>
          <div class="card-body">
            <div class="card-cat-row">
              <span class="card-cat">${p.categoryLabel}</span>
              ${swatchesHtml}
            </div>
            <h3 class="card-title" data-open-sku="${p.sku}">${p.name}</h3>
            <p class="card-spec">${p.specShort}</p>
            <div class="card-active-color">${activeColor.name}</div>
            <div class="card-footer">
              <div class="card-price">${Number(p.price).toLocaleString("ko-KR")}<span>원</span></div>
              <div class="card-btns">
                <button type="button" class="btn-card" data-open-sku="${p.sku}">상세</button>
                <button type="button" class="btn-card btn-card-cart" data-quick-cart="${p.sku}">담기</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Bind card swatch switching (instant live image swap!)
    $$("[data-card-swatch]", grid).forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const sku = dot.dataset.cardSwatch;
        const idx = Number(dot.dataset.colorIdx);
        state.activeColorBySku[sku] = idx;
        const p = getProduct(sku);
        const card = $(`[data-sku-card="${sku}"]`, grid);
        const c = p.colors[idx];
        const cardImg = $(".card-media img", card);
        cardImg.src = c.img;
        cardImg.alt = `${p.name} - ${c.name}`;
        $(".card-active-color", card).textContent = c.name;
        $$("[data-card-swatch]", card).forEach((d, i) => d.classList.toggle("active", i === idx));
      });
    });

    // Quick add to cart
    $$("[data-quick-cart]", grid).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const p = getProduct(btn.dataset.quickCart);
        const c = p.colors[state.activeColorBySku[p.sku] || 0];
        const defaultSize = p.sizes[Math.min(2, p.sizes.length - 1)];
        addToCart(p, c.name, defaultSize, c.img);
      });
    });
  }

  // ---------- 6. Racket & Rubber Level Curation ----------
  function renderCuration() {
    $("#curationGrid").innerHTML = DATA.racketCuration.map((item) => `
      <div class="curation-card">
        <div class="curation-img">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
          <span class="curation-badge">${item.badge}</span>
        </div>
        <div class="curation-body">
          <div class="curation-level">${item.level} · ${item.tag}</div>
          <h3 class="curation-title">${item.title}</h3>
          <p class="curation-desc">${item.desc}</p>
          <div class="curation-spec">${item.spec}</div>
        </div>
      </div>
    `).join("");
  }

  // ---------- 7. Product Detail Modal ----------
  function openModal(sku) {
    const p = getProduct(sku);
    if (!p) return;
    state.modalSku = sku;
    state.modalColorIdx = state.activeColorBySku[sku] || 0;
    state.modalSizeIdx = Math.min(2, p.sizes.length - 1);

    const modal = $("#productModal");
    $("#modalGrade").className = `grade-tag ${gradeClass(p.grade)}`;
    $("#modalGrade").textContent = p.grade;
    $("#modalSku").textContent = p.sku;
    $("#modalCat").textContent = p.categoryLabel;
    $("#modalTitle").textContent = p.name;
    $("#modalEn").textContent = p.enName;
    $("#modalPrice").textContent = fmt(p.price);
    $("#modalFabric").textContent = p.fabric;
    $("#modalFeatures").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");

    // Inline size table reset
    const inlineSize = $("#modalInlineSizeTable");
    inlineSize.style.display = "none";
    const chart = DATA.sizeCharts[p.sizeType];
    $("#modalSizeGuideBtn").style.display = chart ? "inline-block" : "none";
    if (chart) {
      inlineSize.innerHTML = buildSizeTableHtml(chart);
    }

    renderModalMediaAndOptions(p);
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderModalMediaAndOptions(p) {
    const activeColor = p.colors[state.modalColorIdx] || p.colors[0];
    $("#modalMainImg").src = activeColor.img;
    $("#modalMainImg").alt = `${p.name} - ${activeColor.name}`;
    $("#modalColorName").textContent = activeColor.name;

    // Build thumbnails: all colors + extra gallery (front/back, 4-color lineup)
    const thumbs = [
      ...p.colors.map((c, i) => ({ img: c.img, label: c.name, colorIdx: i })),
      ...(p.gallery || []).map((g) => ({ img: g.img, label: g.label, colorIdx: null }))
    ];
    $("#modalThumbs").innerHTML = thumbs.map((t, idx) => `
      <button type="button" class="modal-thumb ${t.colorIdx === state.modalColorIdx ? "active" : ""}" data-thumb-idx="${idx}" title="${t.label}">
        <img src="${t.img}" alt="${t.label}" />
      </button>
    `).join("");

    $$("[data-thumb-idx]", $("#modalThumbs")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = thumbs[Number(btn.dataset.thumbIdx)];
        $("#modalMainImg").src = t.img;
        if (t.colorIdx !== null) {
          state.modalColorIdx = t.colorIdx;
          $("#modalColorName").textContent = p.colors[t.colorIdx].name;
          $$(".swatch-dot", $("#modalSwatches")).forEach((d, i) => d.classList.toggle("active", i === t.colorIdx));
        }
        $$(".modal-thumb", $("#modalThumbs")).forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Swatches
    $("#modalSwatches").innerHTML = p.colors.map((c, idx) => `
      <button type="button" class="swatch-dot ${idx === state.modalColorIdx ? "active" : ""}"
        style="width:24px;height:24px;background:${c.hex}" title="${c.name}" data-m-swatch="${idx}"></button>
    `).join("");
    $$("[data-m-swatch]", $("#modalSwatches")).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalColorIdx = Number(btn.dataset.mSwatch);
        renderModalMediaAndOptions(p);
      });
    });

    // Sizes
    $("#modalSizes").innerHTML = p.sizes.map((s, idx) => `
      <button type="button" class="size-btn ${idx === state.modalSizeIdx ? "active" : ""}" data-m-size="${idx}">${s}</button>
    `).join("");
    $$("[data-m-size]", $("#modalSizes")).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalSizeIdx = Number(btn.dataset.mSize);
        $$("[data-m-size]", $("#modalSizes")).forEach((b, i) => b.classList.toggle("active", i === state.modalSizeIdx));
      });
    });
  }

  function closeModal() {
    $("#productModal").classList.remove("open");
    document.body.style.overflow = "";
  }

  function initModalEvents() {
    $("#modalCloseBtn").addEventListener("click", closeModal);
    $("#productModal").addEventListener("click", (e) => {
      if (e.target === $("#productModal")) closeModal();
    });
    $("#modalSizeGuideBtn").addEventListener("click", () => {
      const box = $("#modalInlineSizeTable");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });
    $("#modalAddCartBtn").addEventListener("click", () => {
      const p = getProduct(state.modalSku);
      if (!p) return;
      const c = p.colors[state.modalColorIdx] || p.colors[0];
      const sz = p.sizes[state.modalSizeIdx] || p.sizes[0];
      addToCart(p, c.name, sz, c.img);
      closeModal();
    });
    $("#modalClubBtn").addEventListener("click", () => {
      const p = getProduct(state.modalSku);
      if (p) {
        if (p.category === "top") {
          $("#qTopSelect").value = p.sku;
        } else if (p.category === "shorts" || p.category === "skort") {
          $("#qBottomSelect").value = p.sku;
        } else if (p.category === "hardcase" || p.category === "softcase" || p.category === "crossbag") {
          $("#qCaseSelect").value = p.sku;
        }
        recalcClubQuote();
      }
      closeModal();
      scrollToId("clubSection");
      showToast("선택한 상품이 단체복 견적 계산기에 반영되었습니다.");
    });
  }

  // ---------- 8. Cart Drawer ----------
  function addToCart(product, colorName, size, img) {
    const key = `${product.sku}__${colorName}__${size}`;
    const existing = state.cart.find((i) => i.key === key);
    if (existing) existing.qty += 1;
    else state.cart.push({ key, sku: product.sku, name: product.name, price: product.price, colorName, size, img, qty: 1 });
    renderCart();
    showToast(`장바구니에 담았습니다: ${product.name}`);
  }

  function openCart() {
    renderCart();
    $("#cartBackdrop").classList.add("open");
  }
  function closeCart() {
    $("#cartBackdrop").classList.remove("open");
  }

  function renderCart() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const freeThreshold = 50000;
    const shipping = subtotal === 0 || subtotal >= freeThreshold ? 0 : 3000;
    const total = subtotal + shipping;

    $("#cartBadge").textContent = count;
    $("#drawerCount").textContent = count;
    $("#cartSubtotal").textContent = fmt(subtotal);
    $("#cartShipping").textContent = shipping === 0 ? "무료" : fmt(shipping);
    $("#cartTotal").textContent = fmt(total);

    const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
    const remain = Math.max(0, freeThreshold - subtotal);
    $("#shipBar").innerHTML = remain === 0 && subtotal > 0
      ? `<strong>무료배송 혜택 적용!</strong> (5만원 이상 무료배송 달성)<div class="ship-progress"><div class="ship-progress-fill" style="width:100%"></div></div>`
      : `<strong>${fmt(remain)}</strong> 더 담으시면 무료배송 혜택이 적용됩니다.<div class="ship-progress"><div class="ship-progress-fill" style="width:${pct}%"></div></div>`;

    const listEl = $("#cartItems");
    if (state.cart.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;padding:48px 16px;color:#64748b;font-size:13.5px;">장바구니가 비어 있습니다.<br/>마음에 드는 26/27 신제품을 담아보세요.</div>`;
      return;
    }

    listEl.innerHTML = state.cart.map((item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-opt">${item.colorName} / ${item.size}</div>
          <div class="cart-item-bottom">
            <div class="qty-mini">
              <button type="button" data-cart-dec="${item.key}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${item.key}">+</button>
            </div>
            <strong style="font-size:14px;color:#0b172a;">${fmt(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `).join("");

    $$("[data-cart-inc]", listEl).forEach((b) => {
      b.addEventListener("click", () => {
        const it = state.cart.find((i) => i.key === b.dataset.cartInc);
        if (it) { it.qty += 1; renderCart(); }
      });
    });
    $$("[data-cart-dec]", listEl).forEach((b) => {
      b.addEventListener("click", () => {
        const idx = state.cart.findIndex((i) => i.key === b.dataset.cartDec);
        if (idx !== -1) {
          state.cart[idx].qty -= 1;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
          renderCart();
        }
      });
    });
  }

  function initCartEvents() {
    $("#cartOpenBtn").addEventListener("click", openCart);
    $("#cartCloseBtn").addEventListener("click", closeCart);
    $("#cartBackdrop").addEventListener("click", (e) => {
      if (e.target === $("#cartBackdrop")) closeCart();
    });
    $("#checkoutDemoBtn").addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast("먼저 상품을 장바구니에 담아주세요.");
        return;
      }
      showToast("가상 시안 주문 체험 완료! 실제 오픈 시 네이버페이로 연결됩니다.");
    });
  }

  // ---------- 9. AST-TEAM STUDIO Club Bulk Quote Calculator ----------
  function initClubCalculator() {
    const tops = DATA.products.filter((p) => p.category === "top");
    const bottoms = DATA.products.filter((p) => p.category === "shorts" || p.category === "skort");
    const cases = DATA.products.filter((p) => ["hardcase", "softcase", "crossbag"].includes(p.category));

    $("#qTopSelect").innerHTML = tops.map((p) => `<option value="${p.sku}">[${p.sku}] ${p.name} (${fmt(p.price)})</option>`).join("");
    $("#qTopSelect").value = "AST-TOP-04";
    $("#qBottomSelect").innerHTML = bottoms.map((p) => `<option value="${p.sku}">[${p.sku}] ${p.name} (${fmt(p.price)})</option>`).join("");
    $("#qCaseSelect").innerHTML = cases.map((p) => `<option value="${p.sku}">[${p.sku}] ${p.name} (${fmt(p.price)})</option>`).join("");

    $$(".pkg-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.clubPkg = card.dataset.pkg;
        $$(".pkg-card").forEach((c) => c.classList.toggle("active", c === card));
        if (state.clubPkg === "prize" && Number($("#qQtyRange").value) < 30) {
          $("#qQtyRange").value = 30;
        }
        recalcClubQuote();
      });
    });

    ["qTopSelect", "qBottomSelect", "qCaseSelect", "qQtyRange"].forEach((id) => {
      document.getElementById(id).addEventListener("input", recalcClubQuote);
    });

    $("#copyQuoteBtn").addEventListener("click", () => {
      const txt = recalcClubQuote();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast("단체 견적 요약이 클립보드에 복사되었습니다!"));
      } else {
        showToast("견적 계산 완료! 카톡/네이버톡톡에 바로 붙여넣어 문의하세요.");
      }
    });

    recalcClubQuote();
  }

  function recalcClubQuote() {
    const qty = Number($("#qQtyRange").value);
    const top = getProduct($("#qTopSelect").value);
    const bot = getProduct($("#qBottomSelect").value);
    const cs = getProduct($("#qCaseSelect").value);

    const isPrize = state.clubPkg === "prize";
    $("#qTopWrap").style.display = isPrize ? "none" : "flex";
    $("#qBottomWrap").style.display = (state.clubPkg === "starter" || state.clubPkg === "pro3") ? "flex" : "none";
    $("#qCaseWrap").style.display = (state.clubPkg === "pro3" || isPrize) ? "flex" : "none";
    $("#qQtyDisplay").textContent = isPrize ? `${qty}개` : `${qty}명`;

    let unitList = 0;
    let discountRate = 0;
    let pkgLabel = "";
    let bonusNote = "";

    if (state.clubPkg === "starter") {
      unitList = top.price + bot.price;
      discountRate = qty >= 8 ? 0.15 : 0.08;
      pkgLabel = `CLUB 스타터 2종 세트 (${top.sku} + ${bot.sku})`;
      bonusNote = qty >= 8 ? "8벌↑ 달성: 등판 2단 마킹 무상 (인당 8,000원 상당 무료)" : "8벌 이상 선택 시 15% 할인 + 등판 2단 마킹 무상!";
    } else if (state.clubPkg === "pro3") {
      unitList = top.price + bot.price + cs.price;
      discountRate = qty >= 8 ? 0.18 : 0.10;
      pkgLabel = `PRO TOUR 3종 세트 (${top.sku} + ${bot.sku} + ${cs.sku})`;
      bonusNote = qty >= 8 ? "8세트↑ 달성: 등판 2단 무료마킹 + 하드케이스 UV 이니셜 각인 포함" : "8세트 이상 시 18% 할인 + 무료마킹 + UV 각인";
    } else if (state.clubPkg === "single") {
      unitList = top.price;
      discountRate = qty >= 8 ? 0.10 : 0;
      pkgLabel = `상의 단독 단체복 (${top.sku})`;
      bonusNote = qty >= 8 ? "8벌↑ 달성: 10% 단체할인 + 등판 2단 마킹 무상 + 신입 1벌 상시 리오더" : "8벌 이상부터 단체할인 및 무료마킹이 적용됩니다.";
    } else {
      unitList = cs.price;
      discountRate = qty >= 100 ? 0.35 : qty >= 50 ? 0.30 : qty >= 30 ? 0.25 : 0.10;
      pkgLabel = `대회 시상품 패키지 (${cs.sku})`;
      bonusNote = qty >= 30 ? `시상품 대량 특가 ${Math.round(discountRate * 100)}% 적용 (30개 25% / 50개 30% / 100개 35%)` : "30개 이상 주문 시 25~35% 협회장기·오픈대회 특가 적용!";
    }

    const gross = unitList * qty;
    const discountAmt = Math.round(gross * discountRate);
    const net = gross - discountAmt;
    const perUnit = Math.round(net / qty);

    $("#quoteSummary").innerHTML = `
      <div class="q-line"><span>선택 구성</span><strong>${pkgLabel}</strong></div>
      <div class="q-line"><span>정상 소비자가 합계 (${qty}${isPrize ? "개" : "명"})</span><span>${fmt(gross)}</span></div>
      <div class="q-line good"><span>AST-TEAM 단체 할인 (${Math.round(discountRate * 100)}%)</span><span>− ${fmt(discountAmt)}</span></div>
      <div class="q-line good"><span>추가 혜택</span><span style="text-align:right;max-width:65%;">${bonusNote}</span></div>
      <div class="q-total">
        <span class="q-total-lbl">최종 예상 견적</span>
        <div>
          <div class="q-total-val">${fmt(net)}</div>
          <div class="q-per-person">${isPrize ? "개당" : "1인당"} 약 ${fmt(perUnit)}</div>
        </div>
      </div>
    `;

    return `[애즈트리 AST-TEAM STUDIO 단체 견적 문의]\n• 구성: ${pkgLabel}\n• 수량: ${qty}${isPrize ? "개" : "명"}\n• 정상가 합계: ${fmt(gross)}\n• 예상 할인(${Math.round(discountRate * 100)}%): -${fmt(discountAmt)}\n• 최종 예상액: ${fmt(net)} (${isPrize ? "개당" : "1인당"} ${fmt(perUnit)})\n• 혜택: ${bonusNote}`;
  }

  // ---------- 10. 26-SKU Spec Matrix & Official p.16 Size Chart ----------
  function buildSizeTableHtml(chart) {
    return `
      <table class="spec-table">
        <thead>
          <tr>${chart.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${chart.rows.map((row) => `<tr>${row.map((cell, i) => i === 0 ? `<td><strong>${cell}</strong></td>` : `<td>${cell}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    `;
  }

  function renderSpecSection() {
    const container = $("#specTableContainer");
    if (state.specTab === "all26") {
      container.innerHTML = `
        <table class="spec-table">
          <thead>
            <tr>
              <th>SKU 코드</th>
              <th>카테고리</th>
              <th>등급</th>
              <th>제품명</th>
              <th>컬러 수</th>
              <th>사이즈 / 규격</th>
              <th>핵심 스펙</th>
              <th style="text-align:right;">소비자가</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.products.map((p) => `
              <tr>
                <td><button type="button" class="spec-sku-btn" data-open-sku="${p.sku}">${p.sku}</button></td>
                <td>${p.categoryLabel}</td>
                <td><span class="grade-tag ${gradeClass(p.grade)}">${p.grade}</span></td>
                <td><strong>${p.name}</strong></td>
                <td>${p.colors.length}색</td>
                <td>${p.sizeSummary}</td>
                <td style="color:#475569;">${p.specShort}</td>
                <td style="text-align:right;font-weight:800;white-space:nowrap;">${fmt(p.price)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    } else {
      const chart = DATA.sizeCharts[state.specTab];
      container.innerHTML = `<div style="padding:14px 18px;font-weight:800;color:#0b172a;border-bottom:1px solid #e2e8f0;">${chart.title}</div>` + buildSizeTableHtml(chart);
    }
  }

  function initSpecTabs() {
    $$("[data-spec-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.specTab = btn.dataset.specTab;
        $$("[data-spec-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        renderSpecSection();
      });
    });
  }

  // ---------- 11. Mobile Drawer ----------
  function initMobileMenu() {
    const body = $("#mobileMenuBody");
    body.innerHTML = `
      <button class="mega-link" data-nav-filter="all"><strong>전체상품 보기</strong><span class="sub-price">26종</span></button>
      <button class="mega-link" data-nav-filter="top">탁구 상의 (노카라 스포츠-V)<span class="sub-price">5종</span></button>
      <button class="mega-link" data-nav-filter="shorts">반바지 (블랙×형광)<span class="sub-price">2종</span></button>
      <button class="mega-link" data-nav-filter="skort">탁구 치마 (이너쇼츠 내장)<span class="sub-price">2종</span></button>
      <button class="mega-link" data-nav-filter="outerwear_group">트레이닝복 · 자켓 · 후리스<span class="sub-price">3종</span></button>
      <button class="mega-link" data-nav-filter="shoes">탁구화 (다이얼 · 레이스)<span class="sub-price">2종</span></button>
      <button class="mega-link" data-nav-filter="bags_group">백팩 · 크로스백<span class="sub-price">4종</span></button>
      <button class="mega-link" data-nav-filter="cases_group">4각 하드케이스 · 천케이스<span class="sub-price">8종</span></button>
      <hr style="border:none;border-top:1px solid #e2e8f0;margin:8px 0;" />
      <button class="mega-link" data-scroll="curationSection"><strong>라켓 · 러버 큐레이션</strong><span class="sub-price">마루</span></button>
      <button class="mega-link" data-scroll="clubSection"><strong>클럽 단체복 (8벌↑ 무료마킹)</strong><span class="sub-price">견적기</span></button>
      <button class="mega-link" data-scroll="specSection"><strong>26/27 전제품 스펙표 & 사이즈</strong><span class="sub-price">p.16</span></button>
    `;
    $("#mobileMenuOpen").addEventListener("click", () => $("#mobileDrawer").classList.add("open"));
    $("#mobileMenuClose").addEventListener("click", () => $("#mobileDrawer").classList.remove("open"));
    $("#mobileDrawer").addEventListener("click", (e) => {
      if (e.target === $("#mobileDrawer")) $("#mobileDrawer").classList.remove("open");
    });
  }

  // ---------- Boot ----------
  initMegaMenu();
  initGlobalDelegates();
  initSearch();
  renderQuickTiles();
  renderCatTabs();
  initFilters();
  renderProducts();
  renderCuration();
  initModalEvents();
  initCartEvents();
  renderCart();
  initClubCalculator();
  initSpecTabs();
  renderSpecSection();
  initMobileMenu();
})();

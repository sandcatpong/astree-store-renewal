(() => {
  const DATA = window.ASTREE_DATA;
  const fmt = (n) => Number(n).toLocaleString("ko-KR") + "원";

  const ALL_ITEMS = [
    ...DATA.products,
    ...DATA.clubPackages,
    DATA.bladeProduct
  ];

  const GROUP_MAP = {
    apparel_group: ["top", "shorts", "skort", "tracksuit", "outer"],
    bottom_group: ["shorts", "skort"],
    outerwear_group: ["tracksuit", "outer"],
    bags_group: ["backpack", "crossbag"],
    cases_group: ["hardcase", "softcase"],
    gear_group: ["backpack", "crossbag", "hardcase", "softcase"]
  };

  const GROUP_LABEL = {
    all: "2026/27 전체상품 (30종)",
    top: "유니폼 상의 (7종 · 프로 5종 + 베이직 2종)",
    bottom_group: "유니폼 하의 전체 (4종 · 반바지 · 스커트)",
    shorts: "유니폼 하의 — 반바지 (2종)",
    skort: "유니폼 하의 — 스커트 (2종)",
    apparel_group: "유니폼 · 트레이닝 · 아우터 전체 (14종)",
    outerwear_group: "트레이닝복 · 자켓 · 후리스 (3종)",
    shoes: "탁구화 전체 (4종)",
    bags_group: "백팩 · 크로스백 (4종)",
    cases_group: "4각 하드케이스 · 조롱박 천케이스 (8종)",
    gear_group: "가방 · 라켓케이스 전체 (12종)"
  };

  const state = {
    view: "home", // "home" | "detail"
    currentSku: null,
    category: "all",
    grade: "all",
    sort: "catalog",
    query: "",
    heroIdx: 0,
    subscribed: false,
    cart: [],
    pdpColorIdx: 0,
    pdpSizeIdx: 0,
    pdpQty: 1
  };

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

  function getItem(sku) {
    return ALL_ITEMS.find((p) => p.sku === sku);
  }

  // ---------- 1. Hash Router (Home <-> Full-Page Product Detail View, ZERO Popups!) ----------
  function navigateToProduct(sku) {
    const item = getItem(sku);
    if (!item) return;
    closeAllDropdowns();
    $("#searchSuggest").classList.remove("open");
    $("#mobileDrawer").classList.remove("open");

    state.view = "detail";
    state.currentSku = sku;
    state.pdpColorIdx = 0;
    state.pdpSizeIdx = item.sizes.length > 2 ? 2 : 0;
    state.pdpQty = 1;

    if (location.hash !== `#product/${sku}`) {
      history.pushState({ view: "detail", sku }, "", `#product/${sku}`);
    }
    renderView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function navigateToHome(opts = {}) {
    closeAllDropdowns();
    $("#mobileDrawer").classList.remove("open");
    state.view = "home";
    state.currentSku = null;

    if (opts.category) {
      state.category = opts.category;
      updateTopNavActive(opts.category);
      renderCatTabs();
      renderQuickTiles();
      renderProducts();
    }

    if (location.hash.startsWith("#product/")) {
      history.pushState({ view: "home" }, "", "#home");
    }
    renderView();

    if (opts.scrollId) {
      setTimeout(() => scrollToId(opts.scrollId), 30);
    } else if (opts.top) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderView() {
    const homeEl = $("#homeView");
    const detailEl = $("#detailView");
    if (state.view === "detail" && state.currentSku) {
      homeEl.classList.add("hidden");
      detailEl.classList.add("active");
      renderDetailPage(getItem(state.currentSku));
    } else {
      detailEl.classList.remove("active");
      homeEl.classList.remove("hidden");
    }
  }

  function syncFromHash() {
    const h = decodeURIComponent(location.hash || "");
    if (h.startsWith("#product/")) {
      const sku = h.replace("#product/", "").trim();
      const item = getItem(sku);
      if (item) {
        state.view = "detail";
        state.currentSku = sku;
        state.pdpColorIdx = 0;
        state.pdpSizeIdx = item.sizes.length > 2 ? 2 : 0;
        state.pdpQty = 1;
        renderView();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
    }
    state.view = "home";
    state.currentSku = null;
    renderView();
  }

  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 126;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  // ---------- 2. Smart Store Native Dropdown Menu (Text-only, ZERO Prices) ----------
  function closeAllDropdowns() {
    $$(".nav-item.has-dd.open").forEach((li) => li.classList.remove("open"));
  }

  function initDropdowns() {
    const items = $$(".nav-item.has-dd");
    let closeTimer = null;

    items.forEach((li) => {
      li.addEventListener("mouseenter", () => {
        clearTimeout(closeTimer);
        closeAllDropdowns();
        li.classList.add("open");
      });
      li.addEventListener("mouseleave", () => {
        closeTimer = setTimeout(() => li.classList.remove("open"), 130);
      });

      const trigger = $(".nav-trigger", li);
      trigger.addEventListener("click", () => {
        const f = trigger.dataset.navFilter;
        const sc = trigger.dataset.scroll;
        if (f) navigateToHome({ category: f, scrollId: "catalogSection" });
        else if (sc) navigateToHome({ scrollId: sc });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-bar")) closeAllDropdowns();
      if (!e.target.closest(".search-wrap")) $("#searchSuggest").classList.remove("open");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDropdowns();
        closeCart();
        $("#mobileDrawer").classList.remove("open");
      }
    });
  }

  function updateTopNavActive(catId) {
    $$(".nav-trigger").forEach((btn) => btn.classList.remove("active"));
    const direct = $(`.nav-trigger[data-nav-filter="${catId}"]`);
    if (direct) { direct.classList.add("active"); return; }
    if (GROUP_MAP.bottom_group.includes(catId)) {
      $(`.nav-trigger[data-nav-filter="bottom_group"]`)?.classList.add("active");
    } else if (GROUP_MAP.outerwear_group.includes(catId)) {
      $(`.nav-trigger[data-nav-filter="outerwear_group"]`)?.classList.add("active");
    } else if (GROUP_MAP.gear_group.includes(catId) || catId === "bags_group" || catId === "cases_group") {
      $(`.nav-trigger[data-nav-filter="gear_group"]`)?.classList.add("active");
    }
  }

  function initGlobalDelegates() {
    document.body.addEventListener("click", (e) => {
      const goSku = e.target.closest("[data-go-sku]");
      if (goSku) {
        e.preventDefault();
        navigateToProduct(goSku.dataset.goSku);
        return;
      }

      const navBtn = e.target.closest("[data-nav-filter]");
      if (navBtn && !navBtn.closest(".nav-item.has-dd > .nav-trigger")) {
        e.preventDefault();
        navigateToHome({ category: navBtn.dataset.navFilter, scrollId: "catalogSection" });
        return;
      }

      const scrollBtn = e.target.closest("[data-scroll]");
      if (scrollBtn && !scrollBtn.closest(".nav-item.has-dd > .nav-trigger")) {
        e.preventDefault();
        navigateToHome({ scrollId: scrollBtn.dataset.scroll });
      }
    });

    $("#brandHomeBtn").addEventListener("click", (e) => {
      e.preventDefault();
      state.query = "";
      state.grade = "all";
      $("#globalSearch").value = "";
      $("#searchClearBtn").classList.remove("visible");
      $$(".grade-pill").forEach((b) => b.classList.toggle("active", b.dataset.grade === "all"));
      navigateToHome({ category: "all", top: true });
    });

    // Smart Store Alert Subscription (알림받기 2,000원 쿠폰)
    function toggleNotify() {
      state.subscribed = !state.subscribed;
      const nBtn = $("#notifyBtn");
      const cBtn = $("#couponClaimBtn");
      nBtn.classList.toggle("subscribed", state.subscribed);
      nBtn.innerHTML = state.subscribed ? "<span>✓ 알림받는 중</span>" : "<span>+ 알림받기</span>";
      cBtn.classList.toggle("claimed", state.subscribed);
      cBtn.textContent = state.subscribed ? "2,000원 쿠폰 발급완료 ✓" : "알림받고 쿠폰받기";
      showToast(state.subscribed ? "스토어 알림받기 완료! 2,000원 쿠폰이 발급되었습니다." : "스토어 알림받기가 해제되었습니다.");
    }
    $("#notifyBtn").addEventListener("click", toggleNotify);
    $("#couponClaimBtn").addEventListener("click", toggleNotify);
  }

  // ---------- 3. Store Search (Clicking suggestion -> Dedicated Detail Page!) ----------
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
      const matches = ALL_ITEMS.filter((p) => {
        const hay = `${p.sku} ${p.name} ${p.enName} ${p.categoryLabel} ${p.grade} ${p.specShort}`.toLowerCase();
        return hay.includes(q);
      });
      if (matches.length === 0) {
        suggest.innerHTML = `<div style="padding:14px 16px;font-size:13px;color:#64748b;">'${input.value.trim()}' 검색 결과가 없습니다.</div>`;
      } else {
        suggest.innerHTML = matches.slice(0, 6).map((p) => `
          <div class="suggest-item" data-go-sku="${p.sku}">
            <img src="${p.colors[0].img}" alt="${p.name}" />
            <div class="suggest-meta">
              <div class="suggest-title">${p.name}</div>
              <div class="suggest-sub">${p.categoryLabel} · ${p.sku}</div>
            </div>
          </div>
        `).join("");
      }
      suggest.classList.add("open");
    }

    function commitSearch() {
      state.query = input.value.trim();
      suggest.classList.remove("open");
      if (state.query) {
        navigateToHome({ category: "all", scrollId: "catalogSection" });
      }
    }

    input.addEventListener("input", updateSuggest);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); commitSearch(); }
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

  // ---------- 4. Promotion Slide Hero (Smart Store Native 3-Slide Banner) ----------
  function renderHeroSlide(idx) {
    state.heroIdx = (idx + DATA.heroSlides.length) % DATA.heroSlides.length;
    const s = DATA.heroSlides[state.heroIdx];
    const primaryAttr = s.ctaType === "product" ? `data-go-sku="${s.ctaTarget}"` : `data-nav-filter="${s.ctaTarget}"`;
    const secAttr = s.secondaryType === "product" ? `data-go-sku="${s.secondaryTarget}"` : `data-nav-filter="${s.secondaryTarget}"`;

    $("#heroSlideCard").innerHTML = `
      <div class="hero-content">
        <span class="hero-eyebrow">${s.eyebrow}</span>
        <h1 class="hero-title">${s.title}</h1>
        <p class="hero-desc">${s.desc}</p>
        <div class="hero-cta-row">
          <button type="button" class="btn-primary" ${primaryAttr}>${s.ctaText} →</button>
          <button type="button" class="btn-outline" ${secAttr}>${s.secondaryText}</button>
        </div>
      </div>
      <div class="hero-visual ${s.contain ? "contain" : ""}" style="cursor:pointer;" ${primaryAttr}>
        <img src="${s.img}" alt="${s.caption}" />
        <div class="hero-caption-bar">${s.caption}</div>
      </div>
    `;

    $("#heroDots").innerHTML = DATA.heroSlides.map((_, i) => `
      <button type="button" class="hero-dot ${i === state.heroIdx ? "active" : ""}" data-hero-dot="${i}" aria-label="배너 ${i + 1}"></button>
    `).join("");

    $$("[data-hero-dot]", $("#heroDots")).forEach((dot) => {
      dot.addEventListener("click", () => renderHeroSlide(Number(dot.dataset.heroDot)));
    });
  }

  // ---------- 5. Quick Category Grid ----------
  function renderQuickTiles() {
    $("#quickCatGrid").innerHTML = DATA.quickTiles.map((t) => {
      const active = t.filter && state.category === t.filter ? "active" : "";
      const attr = t.action === "scroll-club" ? `data-scroll="clubSection"` : `data-nav-filter="${t.filter}"`;
      return `
        <button type="button" class="quick-tile ${active}" ${attr}>
          <div class="quick-thumb"><img src="${t.thumb}" alt="${t.label}" loading="lazy" /></div>
          <span class="quick-label">${t.label}</span>
          <span class="quick-sub">${t.sub}</span>
        </button>
      `;
    }).join("");
  }

  // ---------- 6. Product Card Builder (100% Smart Store Native — NO card swatches, clicks -> Detail Page!) ----------
  function buildProductCardHtml(p) {
    const colorCountHtml = p.colors.length > 1
      ? `<span class="color-count-pill">${p.colors.length}컬러</span>`
      : `<span class="color-count-pill">${p.sku}</span>`;
    const origHtml = p.originalPrice ? `<span class="card-orig-price">${fmt(p.originalPrice)}</span>` : "";
    const shipTag = p.price >= 50000 ? `<span class="card-ship-tag">무료배송</span>` : "";

    return `
      <article class="product-card" data-go-sku="${p.sku}">
        <div class="card-media">
          <img src="${p.colors[0].img}" alt="${p.name}" loading="lazy" />
          <div class="card-badges-top">
            <span class="grade-tag ${gradeClass(p.grade)}">${p.grade}</span>
            ${colorCountHtml}
          </div>
          ${p.badge ? `<span class="hot-ribbon">${p.badge}</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-cat">${p.categoryLabel}</div>
          <h3 class="card-title">${p.name}</h3>
          <p class="card-spec">${p.specShort}</p>
          <div class="card-price-row">
            <div>
              ${origHtml}
              <span class="card-price">${Number(p.price).toLocaleString("ko-KR")}<span>원</span></span>
            </div>
            ${shipTag}
          </div>
        </div>
      </article>
    `;
  }

  function renderBest4() {
    const top4 = ["AST-TOP-01", "AST-SHO-01", "AST-TOP-04", "AST-BAG-01"].map(getItem).filter(Boolean);
    $("#bestGrid").innerHTML = top4.map(buildProductCardHtml).join("");
  }

  function renderClubPackages() {
    $("#clubPkgGrid").innerHTML = DATA.clubPackages.map(buildProductCardHtml).join("");
  }

  // ---------- 7. Full Catalog Grid & Filters ----------
  function renderCatTabs() {
    const container = $("#catTabs");
    container.innerHTML = DATA.categories.map((c) => `
      <button type="button" class="cat-tab ${c.sub ? "sub-tab" : ""} ${state.category === c.id ? "active" : ""}" data-tab-cat="${c.id}">
        ${c.short}<span class="cnt">${c.count}</span>
      </button>
    `).join("");

    $$("[data-tab-cat]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.tabCat;
        updateTopNavActive(state.category);
        renderCatTabs();
        renderQuickTiles();
        renderProducts();
      });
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

  function renderProducts() {
    let list = DATA.products.slice();
    if (state.category !== "all") {
      if (GROUP_MAP[state.category]) list = list.filter((p) => GROUP_MAP[state.category].includes(p.category));
      else list = list.filter((p) => p.category === state.category);
    }
    if (state.grade !== "all") list = list.filter((p) => p.grade === state.grade);
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter((p) => `${p.sku} ${p.name} ${p.enName} ${p.categoryLabel} ${p.specShort}`.toLowerCase().includes(q));
    }
    if (state.sort === "popular") list.sort((a, b) => b.popularity - a.popularity);
    else if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);

    const catObj = DATA.categories.find((c) => c.id === state.category);
    let heading = GROUP_LABEL[state.category] || (catObj ? `${catObj.name} (${catObj.count}종)` : "2026/27 전체상품 (30종)");
    if (state.query) heading = `'${state.query}' 검색 결과`;
    $("#catalogHeading").textContent = heading;
    $("#resultCount").innerHTML = `총 <strong>${list.length}</strong>개 상품`;

    const grid = $("#productGrid");
    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:50px 20px;background:#f5f7fa;border-radius:14px;">
        <p style="font-weight:800;margin:0 0 12px;">조건에 맞는 상품이 없습니다.</p>
        <button type="button" class="btn-primary" id="resetFiltersBtn">전체 30종 보기</button>
      </div>`;
      $("#resetFiltersBtn").addEventListener("click", () => {
        state.category = "all"; state.grade = "all"; state.query = "";
        $("#globalSearch").value = ""; $("#searchClearBtn").classList.remove("visible");
        $$(".grade-pill").forEach((b) => b.classList.toggle("active", b.dataset.grade === "all"));
        renderCatTabs(); renderQuickTiles(); renderProducts();
      });
      return;
    }
    grid.innerHTML = list.map(buildProductCardHtml).join("");
  }

  // ---------- 8. Curation & Static Size Guide Notice ----------
  function renderCuration() {
    $("#curationGrid").innerHTML = DATA.racketCuration.map((item) => `
      <article class="curation-card" data-go-sku="${item.targetSku}">
        <div class="curation-img">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
          <span class="curation-badge">${item.badge}</span>
        </div>
        <div class="curation-body">
          <div class="curation-level">${item.level} · ${item.tag}</div>
          <h3 class="curation-title">${item.title}</h3>
          <p class="curation-desc">${item.desc}</p>
          <span class="curation-link">상세페이지 바로가기 →</span>
        </div>
      </article>
    `).join("");
  }

  function buildSizeTableHtml(chart) {
    return `
      <div class="table-wrap">
        <table class="spec-table">
          <thead><tr>${chart.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
            ${chart.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<td><strong>${c}</strong></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderNoticeSizes() {
    const keys = ["unisex_top", "unisex_bottom", "women_skort", "shoes"];
    $("#noticeSizeGrid").innerHTML = keys.map((k) => `
      <div class="notice-card">
        <h3>${DATA.sizeCharts[k].title}</h3>
        ${buildSizeTableHtml(DATA.sizeCharts[k])}
      </div>
    `).join("");
  }

  // ---------- 9. DEDICATED FULL-PAGE PRODUCT DETAIL VIEW (ZERO POPUPS!) ----------
  function renderDetailPage(p) {
    if (!p) return;
    const activeColor = p.colors[state.pdpColorIdx] || p.colors[0];
    const activeSize = p.sizes[state.pdpSizeIdx] || p.sizes[0];
    const unitPrice = p.price;
    const totalPrice = unitPrice * state.pdpQty;
    const shipText = totalPrice >= 50000 ? "무료배송 (5만원 이상 구매 시 무료)" : "3,000원 (5만원 이상 구매 시 무료배송)";
    const points = Math.round(totalPrice * 0.01);

    const allThumbs = [
      ...p.colors.map((c, idx) => ({ img: c.img, label: c.name, colorIdx: idx, isModel: false })),
      ...(p.modelFit ? [{ img: p.modelFit.img, label: "남·여 실사 착용 컷", colorIdx: null, isModel: true }] : []),
      ...(p.gallery || []).map((g) => ({ img: g.img, label: g.label, colorIdx: null, isModel: false }))
    ];

    const sizeChart = DATA.sizeCharts[p.sizeType];
    const relatedItems = (p.related || []).map(getItem).filter(Boolean);

    const detailVisuals = [
      ...(p.gallery || []),
      ...p.colors.map((c) => ({ label: `옵션 컬러 — ${c.name}`, img: c.img }))
    ];

    const isBottomSub = p.category === "shorts" || p.category === "skort";
    const subCatText = p.category === "shorts" ? "반바지" : p.category === "skort" ? "스커트" : p.categoryLabel;

    $("#detailContainer").innerHTML = `
      <div class="breadcrumb-bar">
        <div class="breadcrumb-links">
          <button type="button" id="pdpGoHome">홈</button>
          <span>›</span>
          ${isBottomSub ? `<button type="button" id="pdpGoParent">유니폼 하의</button><span>›</span>` : ""}
          <button type="button" id="pdpGoCat">${subCatText}</button>
          <span>›</span>
          <strong style="color:#0b172a;">${p.name}</strong>
        </div>
        <button type="button" class="btn-back-list" id="pdpBackBtn">← 목록으로 돌아가기</button>
      </div>

      <!-- Smart Store Native 2-Column Purchase Area -->
      <div class="pdp-top">
        <div>
          <div class="pdp-gallery-main">
            <img id="pdpMainImg" src="${activeColor.img}" alt="${p.name} - ${activeColor.name}" />
          </div>
          <div class="pdp-thumbs" id="pdpThumbs">
            ${allThumbs.map((t, i) => `
              <button type="button" class="pdp-thumb ${t.colorIdx === state.pdpColorIdx ? "active" : ""}" data-pdp-thumb="${i}" title="${t.label}">
                <img src="${t.img}" alt="${t.label}" style="${t.isModel ? "object-fit:cover;" : ""}" />
                ${t.isModel ? `<span class="pdp-thumb-tag">실사착용</span>` : ""}
              </button>
            `).join("")}
          </div>
        </div>

        <div>
          <div class="pdp-info-head">
            <span class="grade-tag ${gradeClass(p.grade)}">${p.grade}</span>
            <span class="pdp-sku">모델코드 ${p.sku}</span>
          </div>
          <h1 class="pdp-title">${p.name}</h1>
          <div class="pdp-en">${p.enName}</div>

          <div class="pdp-price-box">
            ${p.originalPrice ? `<span class="pdp-orig">${fmt(p.originalPrice)}</span>` : ""}
            <span class="pdp-price">${fmt(unitPrice)}</span>
            ${p.discountLabel ? `<span class="pdp-disc-badge">${p.discountLabel}</span>` : ""}
          </div>

          <div class="pdp-meta-list">
            <div class="pdp-meta-row">
              <span class="pdp-meta-k">배송안내</span>
              <span class="pdp-meta-v">${shipText}</span>
            </div>
            <div class="pdp-meta-row">
              <span class="pdp-meta-k">N페이 적립</span>
              <span class="pdp-meta-v">최대 ${points.toLocaleString("ko-KR")}원 적립 + 알림받기 2,000원 쿠폰</span>
            </div>
            <div class="pdp-meta-row">
              <span class="pdp-meta-k">소재 · 스펙</span>
              <span class="pdp-meta-v">${p.specShort}</span>
            </div>
            <div class="pdp-meta-row">
              <span class="pdp-meta-k">단체복 혜택</span>
              <span class="pdp-meta-v" style="color:#0284c7;">8벌 이상 등판 2단 마킹 무상 · 신입회원 1벌 상시 리오더</span>
            </div>
          </div>

          <!-- Smart Store Native Option Dropdowns (Changing Color switches Main Photo via Smart Store Option Image!) -->
          <div class="pdp-options">
            <div class="pdp-select-group">
              <label for="pdpColorSelect">컬러 / 구성 선택 (선택 시 대표 사진 자동 전환)</label>
              <select id="pdpColorSelect" class="pdp-select">
                ${p.colors.map((c, idx) => `<option value="${idx}" ${idx === state.pdpColorIdx ? "selected" : ""}>${c.name}</option>`).join("")}
              </select>
            </div>
            <div class="pdp-select-group">
              <label for="pdpSizeSelect">사이즈 / 규격 선택</label>
              <select id="pdpSizeSelect" class="pdp-select">
                ${p.sizes.map((s, idx) => `<option value="${idx}" ${idx === state.pdpSizeIdx ? "selected" : ""}>${s}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="pdp-selected-box">
            <div class="pdp-sel-top">
              <span id="pdpSelLabel">${activeColor.name} / ${activeSize}</span>
              <span style="font-size:12px;color:#64748b;">${p.sku}</span>
            </div>
            <div class="pdp-sel-bottom">
              <div class="qty-mini">
                <button type="button" id="pdpQtyDec">−</button>
                <span id="pdpQtyVal">${state.pdpQty}</span>
                <button type="button" id="pdpQtyInc">+</button>
              </div>
              <strong id="pdpLineTotal" style="font-size:16px;color:#0b172a;">${fmt(totalPrice)}</strong>
            </div>
          </div>

          <div class="pdp-total-row">
            <span style="font-size:14px;font-weight:800;color:#475569;">총 상품금액 (수량 <span id="pdpTotalQty">${state.pdpQty}</span>개)</span>
            <span class="pdp-total-val" id="pdpGrandTotal">${fmt(totalPrice)}</span>
          </div>

          <div class="pdp-cta-grid">
            <button type="button" class="btn-naver full" id="pdpBuyNowBtn">네이버페이 구매하기</button>
            <button type="button" class="btn-outline" id="pdpAddCartBtn">장바구니 담기</button>
            <button type="button" class="btn-outline" id="pdpTalkBtn">네이버 톡톡 단체문의</button>
          </div>
        </div>
      </div>

      <!-- SmartEditor ONE 860px Vertical Detail Page Flow -->
      <div class="pdp-detail-body">
        <div class="pdp-anchor-bar">
          <button type="button" class="pdp-anchor-btn active" data-pdp-scroll="seDetailInfo">상세정보</button>
          ${p.modelFit ? `<button type="button" class="pdp-anchor-btn" data-pdp-scroll="seModelFit">남·여 실사 착용 컷</button>` : ""}
          <button type="button" class="pdp-anchor-btn" data-pdp-scroll="seSizeInfo">사이즈·소재</button>
          <button type="button" class="pdp-anchor-btn" data-pdp-scroll="seClubInfo">단체복·배송안내</button>
        </div>

        <div id="seDetailInfo" class="se-brand-header">
          <div class="sub">ASTREE 2026 / 27 OFFICIAL SMART STORE</div>
          <h3>${p.name}</h3>
          <p>애즈트리 본사 직영 정품 · 2026/27 마스터 카달록 정식 라인업 · 5만원 이상 무료배송</p>
        </div>

        <div class="se-block">
          <h4 class="se-block-title">핵심 특장점</h4>
          <ul class="se-feature-list">
            ${p.features.map((f, idx) => `<li class="se-feature-item"><span style="color:#0091ca;margin-right:6px;">0${idx + 1}.</span>${f}</li>`).join("")}
          </ul>
        </div>

        ${p.modelFit ? `
        <div id="seModelFit" class="se-block">
          <h4 class="se-block-title">${p.modelFit.title || "남·여 모델 실사 착용 컷 (LOOKBOOK FIT)"}</h4>
          <figure class="se-lookbook-card" style="margin:0;">
            <div class="se-lookbook-media">
              <img src="${p.modelFit.img}" alt="${p.name} 남·여 모델 실사 착용 이미지" loading="lazy" />
              <span class="se-lookbook-badge">REAL MODEL FIT · 코트 실사 착용</span>
            </div>
            <figcaption class="se-lookbook-foot">
              <strong>${p.modelFit.headline || `${p.name} 실제 코트 착용 실루엣`}</strong>
              <span>${p.modelFit.caption}</span>
            </figcaption>
          </figure>
        </div>
        ` : ""}

        <div class="se-block">
          <h4 class="se-block-title">제품 스튜디오 상세 컷</h4>
          <div class="se-visual-stack">
            ${detailVisuals.map((v) => `
              <figure class="se-visual-card" style="margin:0;">
                <img src="${v.img}" alt="${p.name} - ${v.label}" loading="lazy" />
                <figcaption class="se-visual-cap">${v.label}</figcaption>
              </figure>
            `).join("")}
          </div>
        </div>

        <div id="seSizeInfo" class="se-block">
          <h4 class="se-block-title">소재 및 상품 기본정보</h4>
          <div class="table-wrap" style="margin-bottom:20px;">
            <table class="spec-table">
              <tbody>
                <tr><th style="width:160px;">품명 / 모델코드</th><td>${p.name} (${p.sku})</td></tr>
                <tr><th>라인 등급</th><td>${p.grade}</td></tr>
                <tr><th>소재 / 규격</th><td>${p.fabric}</td></tr>
                <tr><th>전개 사이즈</th><td>${p.sizes.join(" / ")}</td></tr>
              </tbody>
            </table>
          </div>
          ${sizeChart ? `<h4 class="se-block-title">${sizeChart.title}</h4>${buildSizeTableHtml(sizeChart)}` : ""}
        </div>

        <div id="seClubInfo" class="se-block">
          <div class="se-club-box">
            <h4>AST-TEAM STUDIO · 클럽 단체복 공식 안내</h4>
            <p>이 상품으로 클럽·동호회 단체 주문을 원하시면 네이버 톡톡으로 인원수와 클럽명만 알려주세요. 24시간 내 무료 시안을 보내드립니다.</p>
            <div class="se-club-grid">
              <div class="se-club-item"><strong>8벌↑ 무료마킹</strong>등판 2단 마킹(지역명+클럽명) 0원 지원</div>
              <div class="se-club-item"><strong>신입 1벌 리오더</strong>클럽 시안 영구 보관 · 추후 1벌 추가도 동일 할인가</div>
              <div class="se-club-item"><strong>4~5영업일 출고</strong>시안 확정 후 신속 제작 · 남녀 교차사이즈 지원</div>
            </div>
          </div>
        </div>
      </div>

      ${relatedItems.length ? `
        <div class="pdp-related">
          <div class="section-head">
            <div>
              <h2 class="section-title">함께 매치하면 좋은 애즈트리 추천 상품</h2>
              <p class="section-sub">클릭하면 해당 상품의 상세페이지로 바로 이동합니다</p>
            </div>
          </div>
          <div class="product-grid">
            ${relatedItems.map(buildProductCardHtml).join("")}
          </div>
        </div>
      ` : ""}
    `;

    // Bind detail page controls
    $("#pdpGoHome").addEventListener("click", () => navigateToHome({ top: true }));
    $("#pdpBackBtn").addEventListener("click", () => {
      if (history.length > 1) history.back();
      else navigateToHome({ top: true });
    });
    if ($("#pdpGoParent")) {
      $("#pdpGoParent").addEventListener("click", () => navigateToHome({ category: "bottom_group", scrollId: "catalogSection" }));
    }
    $("#pdpGoCat").addEventListener("click", () => {
      const targetCat = DATA.categories.some((c) => c.id === p.category) ? p.category : "all";
      navigateToHome({ category: targetCat, scrollId: "catalogSection" });
    });

    function refreshPdpOptionDisplay() {
      const c = p.colors[state.pdpColorIdx] || p.colors[0];
      const s = p.sizes[state.pdpSizeIdx] || p.sizes[0];
      const lineTotal = p.price * state.pdpQty;
      const img = $("#pdpMainImg");
      img.src = c.img;
      img.style.objectFit = "contain";
      img.style.padding = "10px";
      img.alt = `${p.name} - ${c.name}`;
      $("#pdpSelLabel").textContent = `${c.name} / ${s}`;
      $("#pdpQtyVal").textContent = state.pdpQty;
      $("#pdpTotalQty").textContent = state.pdpQty;
      $("#pdpLineTotal").textContent = fmt(lineTotal);
      $("#pdpGrandTotal").textContent = fmt(lineTotal);
      $$(".pdp-thumb", $("#pdpThumbs")).forEach((btn, i) => {
        btn.classList.toggle("active", allThumbs[i].colorIdx === state.pdpColorIdx);
      });
    }

    $("#pdpColorSelect").addEventListener("change", (e) => {
      state.pdpColorIdx = Number(e.target.value);
      refreshPdpOptionDisplay();
    });
    $("#pdpSizeSelect").addEventListener("change", (e) => {
      state.pdpSizeIdx = Number(e.target.value);
      refreshPdpOptionDisplay();
    });
    $("#pdpQtyInc").addEventListener("click", () => { state.pdpQty += 1; refreshPdpOptionDisplay(); });
    $("#pdpQtyDec").addEventListener("click", () => { state.pdpQty = Math.max(1, state.pdpQty - 1); refreshPdpOptionDisplay(); });

    $$("[data-pdp-thumb]", $("#pdpThumbs")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.pdpThumb);
        const t = allThumbs[idx];
        const mainImg = $("#pdpMainImg");
        mainImg.src = t.img;
        if (t.isModel) {
          mainImg.style.objectFit = "cover";
          mainImg.style.padding = "0";
        } else {
          mainImg.style.objectFit = "contain";
          mainImg.style.padding = "10px";
        }
        if (t.colorIdx !== null) {
          state.pdpColorIdx = t.colorIdx;
          $("#pdpColorSelect").value = String(t.colorIdx);
          refreshPdpOptionDisplay();
        } else {
          $$(".pdp-thumb", $("#pdpThumbs")).forEach((b) => b.classList.toggle("active", b === btn));
        }
      });
    });

    $$("[data-pdp-scroll]", $("#detailContainer")).forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-pdp-scroll]", $("#detailContainer")).forEach((b) => b.classList.toggle("active", b === btn));
        scrollToId(btn.dataset.pdpScroll);
      });
    });

    $("#pdpAddCartBtn").addEventListener("click", () => {
      const c = p.colors[state.pdpColorIdx] || p.colors[0];
      const s = p.sizes[state.pdpSizeIdx] || p.sizes[0];
      addToCart(p, c.name, s, c.img, state.pdpQty);
    });
    $("#pdpBuyNowBtn").addEventListener("click", () => {
      showToast("실제 스마트스토어 오픈 시 네이버페이 주문서로 바로 연결됩니다.");
    });
    $("#pdpTalkBtn").addEventListener("click", () => {
      showToast("실제 스마트스토어 오픈 시 네이버 톡톡 단체복 상담창이 열립니다.");
    });
  }

  // ---------- 10. Simple Cart Drawer ----------
  function addToCart(product, colorName, size, img, qty = 1) {
    const key = `${product.sku}__${colorName}__${size}`;
    const existing = state.cart.find((i) => i.key === key);
    if (existing) existing.qty += qty;
    else state.cart.push({ key, sku: product.sku, name: product.name, price: product.price, colorName, size, img, qty });
    renderCart();
    showToast(`장바구니에 담았습니다 (${qty}개)`);
  }

  function openCart() { renderCart(); $("#cartBackdrop").classList.add("open"); }
  function closeCart() { $("#cartBackdrop").classList.remove("open"); }

  function renderCart() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 50000 ? 0 : 3000;

    $("#cartBadge").textContent = count;
    $("#drawerCount").textContent = count;
    $("#cartSubtotal").textContent = fmt(subtotal);
    $("#cartShipping").textContent = shipping === 0 ? "무료" : fmt(shipping);
    $("#cartTotal").textContent = fmt(subtotal + shipping);

    const el = $("#cartItems");
    if (state.cart.length === 0) {
      el.innerHTML = `<div style="text-align:center;padding:48px 16px;color:#64748b;font-size:13.5px;">장바구니가 비어 있습니다.</div>`;
      return;
    }
    el.innerHTML = state.cart.map((item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-opt">${item.colorName} / ${item.size}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div class="qty-mini">
              <button type="button" data-cart-dec="${item.key}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${item.key}">+</button>
            </div>
            <strong style="font-size:13.5px;">${fmt(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `).join("");

    $$("[data-cart-inc]", el).forEach((b) => b.addEventListener("click", () => {
      const it = state.cart.find((i) => i.key === b.dataset.cartInc);
      if (it) { it.qty += 1; renderCart(); }
    }));
    $$("[data-cart-dec]", el).forEach((b) => b.addEventListener("click", () => {
      const idx = state.cart.findIndex((i) => i.key === b.dataset.cartDec);
      if (idx !== -1) {
        state.cart[idx].qty -= 1;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        renderCart();
      }
    }));
  }

  function initCartEvents() {
    $("#cartOpenBtn").addEventListener("click", openCart);
    $("#cartCloseBtn").addEventListener("click", closeCart);
    $("#cartBackdrop").addEventListener("click", (e) => { if (e.target === $("#cartBackdrop")) closeCart(); });
    $("#checkoutDemoBtn").addEventListener("click", () => {
      if (state.cart.length === 0) { showToast("장바구니에 상품을 먼저 담아주세요."); return; }
      showToast("실제 스마트스토어 오픈 시 네이버페이 결제창으로 연결됩니다.");
    });
  }

  // ---------- 11. Mobile Drawer (NO Prices!) ----------
  function initMobileMenu() {
    $("#mobileMenuBody").innerHTML = `
      <button type="button" class="dd-link cat-all" data-nav-filter="all">전체상품 보기 (30종)</button>
      <button type="button" class="dd-link cat-all" data-nav-filter="top">유니폼 상의 (7종)</button>
      <button type="button" class="dd-link cat-all" data-nav-filter="bottom_group">유니폼 하의 전체 (4종)</button>
      <button type="button" class="dd-link" style="padding-left:22px;" data-nav-filter="shorts">└ 반바지 (2종)</button>
      <button type="button" class="dd-link" style="padding-left:22px;" data-nav-filter="skort">└ 스커트 (2종 · 이너내장)</button>
      <button type="button" class="dd-link" data-nav-filter="outerwear_group">트레이닝·아우터 (3종)</button>
      <button type="button" class="dd-link" data-nav-filter="shoes">탁구화 (4종)</button>
      <button type="button" class="dd-link" data-nav-filter="bags_group">백팩 · 크로스백 (4종)</button>
      <button type="button" class="dd-link" data-nav-filter="cases_group">4각 하드케이스 · 천케이스 (8종)</button>
      <hr style="border:none;border-top:1px solid #e2e8f0;margin:8px 0;" />
      <button type="button" class="dd-link cat-all" data-go-sku="AST-BLD-MARU">애즈트리 마루 Sensitive 라켓</button>
      <button type="button" class="dd-link cat-all" data-scroll="clubSection">클럽 단체복 전용관 (8벌↑)</button>
      <button type="button" class="dd-link" data-scroll="noticeSection">공식 사이즈 가이드</button>
    `;
    $("#mobileMenuOpen").addEventListener("click", () => $("#mobileDrawer").classList.add("open"));
    $("#mobileMenuClose").addEventListener("click", () => $("#mobileDrawer").classList.remove("open"));
    $("#mobileDrawer").addEventListener("click", (e) => { if (e.target === $("#mobileDrawer")) $("#mobileDrawer").classList.remove("open"); });
  }

  // ---------- Boot ----------
  initDropdowns();
  initGlobalDelegates();
  initSearch();
  renderHeroSlide(0);
  setInterval(() => { if (state.view === "home") renderHeroSlide(state.heroIdx + 1); }, 6500);
  renderQuickTiles();
  renderBest4();
  renderCatTabs();
  initFilters();
  renderProducts();
  renderClubPackages();
  renderCuration();
  renderNoticeSizes();
  initCartEvents();
  renderCart();
  initMobileMenu();

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
})();

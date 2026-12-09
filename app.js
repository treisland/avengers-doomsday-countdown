(() => {
  // --- Audio Synthesizer (Muted by default) ---
  let sfxEnabled = false;
  let audioCtx = null;

  function playTone(freq = 520, duration = 0.045, type = "sine", gainVal = 0.035) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore Web Audio errors if blocked by browser policy
    }
  }

  const btnSfx = document.getElementById("btn-sfx");
  btnSfx.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    btnSfx.setAttribute("aria-pressed", String(sfxEnabled));
    btnSfx.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
    if (sfxEnabled) playTone(680, 0.07, "triangle", 0.05);
  });

  // --- Theme Switcher ---
  const themeBtns = Array.from(document.querySelectorAll("[data-theme-choice]"));
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("doomsday_theme", theme);
    themeBtns.forEach((b) => b.classList.toggle("active", b.dataset.themeChoice === theme));
  }

  const savedTheme = localStorage.getItem("doomsday_theme") || "doomsday";
  applyTheme(savedTheme);

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeChoice);
      playTone(600, 0.05, "sine", 0.03);
    });
  });

  // --- Countdown Clock & Premiere Selector ---
  const epochTime = new Date(ENDGAME_EPOCH_ISO).getTime();
  const countdownHud = document.getElementById("countdown-hud");
  const premiereSelect = document.getElementById("premiere-select");
  const customDatetime = document.getElementById("custom-datetime");

  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");
  const elPhaseTag = document.getElementById("countdown-phase-tag");
  const elMeterFill = document.getElementById("meter-fill");
  const elMeterPercent = document.getElementById("meter-percent");

  const prevValues = { days: "", hours: "", minutes: "", seconds: "" };
  let targetTime = new Date(DOOMSDAY_PRESETS.us.iso).getTime();

  function loadTargetTime() {
    const mode = localStorage.getItem("doomsday_premiere_mode") || "us";
    const savedCustom = localStorage.getItem("doomsday_custom_iso") || "2026-12-18T19:00";
    premiereSelect.value = mode;
    customDatetime.value = savedCustom;

    if (mode === "custom") {
      customDatetime.classList.remove("hidden");
      targetTime = new Date(savedCustom).getTime() || new Date(DOOMSDAY_PRESETS.us.iso).getTime();
    } else {
      customDatetime.classList.add("hidden");
      targetTime = new Date(DOOMSDAY_PRESETS[mode].iso).getTime();
    }
  }

  premiereSelect.addEventListener("change", () => {
    localStorage.setItem("doomsday_premiere_mode", premiereSelect.value);
    loadTargetTime();
    updateCountdown();
    playTone(540, 0.05);
  });

  customDatetime.addEventListener("change", () => {
    if (customDatetime.value) {
      localStorage.setItem("doomsday_custom_iso", customDatetime.value);
      loadTargetTime();
      updateCountdown();
    }
  });

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateDigit(el, key, value) {
    if (prevValues[key] !== value) {
      prevValues[key] = value;
      el.textContent = value;
      const card = el.closest(".digit-card");
      if (card) {
        card.classList.remove("tick");
        void card.offsetWidth;
        card.classList.add("tick");
        setTimeout(() => card.classList.remove("tick"), 240);
      }
    }
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    updateDigit(elDays, "days", pad2(days));
    updateDigit(elHours, "hours", pad2(hours));
    updateDigit(elMinutes, "minutes", pad2(minutes));
    updateDigit(elSeconds, "seconds", pad2(seconds));

    if (diff === 0) {
      elPhaseTag.textContent = "INCURSION ACTIVE // DOOMSDAY HAS ARRIVED";
      countdownHud.classList.add("arrived");
    } else if (days <= 14) {
      elPhaseTag.textContent = "CRITICAL PROXIMITY // FINAL APPROACH";
      countdownHud.classList.remove("arrived");
    } else {
      elPhaseTag.textContent = "T-MINUS APPROACHING";
      countdownHud.classList.remove("arrived");
    }

    const totalSpan = Math.max(1, targetTime - epochTime);
    const elapsed = Math.min(totalSpan, Math.max(0, now - epochTime));
    const pct = (elapsed / totalSpan) * 100;
    elMeterFill.style.width = `${pct.toFixed(2)}%`;
    elMeterPercent.textContent = `${pct.toFixed(2)}%`;
  }

  loadTargetTime();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // --- Dossiers State & Filters ---
  const filterPillsEl = document.getElementById("filter-pills");
  const universeFilterEl = document.getElementById("universe-filter");
  const searchInputEl = document.getElementById("search-input");
  const emptyStateEl = document.getElementById("empty-state");
  const btnResetFilters = document.getElementById("btn-reset-filters");

  const carouselStage = document.getElementById("carousel-stage");
  const viewport = document.getElementById("carousel-viewport");
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("dots-container");
  const carouselFooter = document.getElementById("carousel-footer");
  const activeCounter = document.getElementById("active-counter");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");

  const timelineView = document.getElementById("timeline-view");
  const timelineList = document.getElementById("timeline-list");
  const btnViewCarousel = document.getElementById("btn-view-carousel");
  const btnViewTimeline = document.getElementById("btn-view-timeline");
  const btnAutoplay = document.getElementById("btn-autoplay");

  let currentCategory = "all";
  let currentUniverse = "all";
  let searchQuery = "";
  let viewMode = "carousel";
  let filteredItems = [...DOSSIERS];
  let activeIndex = 0;
  let autoplayTimer = null;
  let stageHovered = false;

  function getIconSvg(iconKey) {
    return ICONS[iconKey] || ICONS.doom;
  }

  // Generate dynamic filter pills from DOSSIER_CATEGORIES
  function initFilters() {
    filterPillsEl.innerHTML = "";
    DOSSIER_CATEGORIES.forEach((cat) => {
      const count =
        cat.id === "all"
          ? DOSSIERS.length
          : DOSSIERS.filter((d) => d.type === cat.id).length;

      const btn = document.createElement("button");
      btn.className = `filter-btn${cat.id === currentCategory ? " active" : ""}`;
      btn.dataset.filter = cat.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat.id === currentCategory));
      btn.innerHTML = `${cat.label} <span class="count-badge">${count}</span>`;

      btn.addEventListener("click", () => {
        currentCategory = cat.id;
        Array.from(filterPillsEl.children).forEach((b) => {
          const selected = b === btn;
          b.classList.toggle("active", selected);
          b.setAttribute("aria-selected", String(selected));
        });
        applyFilters();
        playTone(580, 0.04);
      });

      filterPillsEl.appendChild(btn);
    });

    const universes = Array.from(new Set(DOSSIERS.map((d) => d.universe)));
    universes.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u;
      opt.textContent = u;
      universeFilterEl.appendChild(opt);
    });
  }

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    filteredItems = DOSSIERS.filter((item) => {
      const matchCat = currentCategory === "all" || item.type === currentCategory;
      const matchUni = currentUniverse === "all" || item.universe === currentUniverse;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.universe.toLowerCase().includes(q) ||
        item.intelValue.toLowerCase().includes(q);
      return matchCat && matchUni && matchQuery;
    });

    activeIndex = 0;
    renderCurrentView();
  }

  function resetAllFilters() {
    currentCategory = "all";
    currentUniverse = "all";
    searchQuery = "";
    universeFilterEl.value = "all";
    searchInputEl.value = "";
    Array.from(filterPillsEl.children).forEach((b) => {
      const isAll = b.dataset.filter === "all";
      b.classList.toggle("active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    applyFilters();
  }

  universeFilterEl.addEventListener("change", () => {
    currentUniverse = universeFilterEl.value;
    applyFilters();
  });

  searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    applyFilters();
  });

  btnResetFilters.addEventListener("click", resetAllFilters);

  // --- View Mode Rendering ---
  function renderCurrentView() {
    const isEmpty = filteredItems.length === 0;
    emptyStateEl.classList.toggle("hidden", !isEmpty);

    if (isEmpty) {
      carouselStage.classList.add("hidden");
      carouselFooter.classList.add("hidden");
      timelineView.classList.add("hidden");
      activeCounter.textContent = "00 / 00";
      return;
    }

    if (viewMode === "carousel") {
      carouselStage.classList.remove("hidden");
      carouselFooter.classList.remove("hidden");
      timelineView.classList.add("hidden");
      renderCarousel();
    } else {
      carouselStage.classList.add("hidden");
      carouselFooter.classList.add("hidden");
      timelineView.classList.remove("hidden");
      renderTimeline();
    }
  }

  function renderCarousel() {
    track.innerHTML = "";
    dotsContainer.innerHTML = "";

    filteredItems.forEach((item, idx) => {
      const emblemSvg = getIconSvg(item.iconKey);
      const card = document.createElement("article");
      card.className = "dossier-card";
      card.dataset.index = String(idx);
      card.dataset.accent = item.accent;
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `${item.title}: ${item.subtitle}`);

      const mediaHtml = item.image
        ? `<img class="card-promo-img" src="${item.image}" alt="${item.title} promotional artwork" loading="lazy" onerror="this.style.display='none'" />`
        : "";

      card.innerHTML = `
        <div class="card-media">
          <div class="card-fallback-art" aria-hidden="true">
            <div class="fallback-emblem">${emblemSvg}</div>
          </div>
          ${mediaHtml}
          <div class="card-media-scrim" aria-hidden="true"></div>
          <span class="card-type-pill">${item.categoryLabel}</span>
          <div class="card-emblem" aria-hidden="true">${emblemSvg}</div>
        </div>
        <div class="card-body">
          <div class="card-title-block">
            <h2 class="card-title">${item.title}</h2>
            <p class="card-subtitle">${item.subtitle}</p>
          </div>
          <div class="card-badges">
            <span class="meta-badge">${item.universe}</span>
            <span class="meta-badge">${item.status}</span>
          </div>
          <p class="card-summary">${item.summary}</p>
          <div class="card-intel">
            <span class="intel-label">${item.intelLabel}</span>
            <span class="intel-value">${item.intelValue}</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        if (idx === activeIndex) {
          openModal(item);
        } else {
          setActiveIndex(idx);
        }
      });

      track.appendChild(card);

      const dot = document.createElement("button");
      dot.className = "dot-btn";
      dot.setAttribute("aria-label", `Focus ${item.title}`);
      dot.addEventListener("click", () => setActiveIndex(idx));
      dotsContainer.appendChild(dot);
    });

    setActiveIndex(Math.min(activeIndex, Math.max(0, filteredItems.length - 1)), false);
  }

  function renderTimeline() {
    timelineList.innerHTML = "";
    const sorted = [...filteredItems].sort((a, b) => a.chronologyOrder - b.chronologyOrder);
    activeCounter.textContent = `${pad2(sorted.length)} ENTRIES`;

    sorted.forEach((item) => {
      const emblemSvg = getIconSvg(item.iconKey);
      const row = document.createElement("div");
      row.className = "timeline-item";
      row.dataset.accent = item.accent;

      const thumbImg = item.image
        ? `<img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.style.display='none'" />`
        : "";

      row.innerHTML = `
        <div class="timeline-node" aria-hidden="true"></div>
        <article class="timeline-card" tabindex="0">
          <div class="timeline-thumb">
            <div class="card-fallback-art" aria-hidden="true">
              <div class="fallback-emblem">${emblemSvg}</div>
            </div>
            ${thumbImg}
          </div>
          <div class="timeline-info">
            <span class="timeline-date-tag">${item.timelineDate} // ${item.categoryLabel}</span>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-subtitle">${item.subtitle}</p>
            <p class="card-summary">${item.summary}</p>
          </div>
        </article>
      `;

      const cardEl = row.querySelector(".timeline-card");
      cardEl.addEventListener("click", () => openModal(item));
      cardEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(item);
        }
      });

      timelineList.appendChild(row);
    });
  }

  function centerActiveCard(animate = true) {
    const cards = Array.from(track.children);
    if (!cards.length) return;

    const activeCard = cards[activeIndex];
    const viewportWidth = viewport.clientWidth;
    const cardLeft = activeCard.offsetLeft;
    const cardWidth = activeCard.offsetWidth;
    const offset = viewportWidth / 2 - (cardLeft + cardWidth / 2);

    if (!animate) {
      track.style.transition = "none";
      track.style.transform = `translateX(${offset}px)`;
      void track.offsetWidth;
      track.style.transition = "";
    } else {
      track.style.transform = `translateX(${offset}px)`;
    }
  }

  function setActiveIndex(nextIndex, animate = true) {
    const total = filteredItems.length;
    if (!total) return;

    activeIndex = ((nextIndex % total) + total) % total;

    const cards = Array.from(track.children);
    const dots = Array.from(dotsContainer.children);

    cards.forEach((card, i) => {
      const isActive = i === activeIndex;
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-current", isActive ? "true" : "false");
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === activeIndex);
    });

    activeCounter.textContent = `${pad2(activeIndex + 1)} / ${pad2(total)}`;
    centerActiveCard(animate);
    if (animate) playTone(440, 0.035, "sine", 0.025);
  }

  function stepCarousel(delta) {
    setActiveIndex(activeIndex + delta);
  }

  // View Switcher
  btnViewCarousel.addEventListener("click", () => {
    viewMode = "carousel";
    btnViewCarousel.classList.add("active");
    btnViewTimeline.classList.remove("active");
    renderCurrentView();
    playTone(560, 0.04);
  });

  btnViewTimeline.addEventListener("click", () => {
    viewMode = "timeline";
    btnViewTimeline.classList.add("active");
    btnViewCarousel.classList.remove("active");
    stopAutoplay();
    renderCurrentView();
    playTone(620, 0.04);
  });

  // Auto-Play Briefing
  function startAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      if (!stageHovered && modalEl.classList.contains("hidden") && viewMode === "carousel") {
        stepCarousel(1);
      }
    }, 4500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    btnAutoplay.setAttribute("aria-pressed", "false");
  }

  btnAutoplay.addEventListener("click", () => {
    const isPressed = btnAutoplay.getAttribute("aria-pressed") === "true";
    if (isPressed) {
      stopAutoplay();
    } else {
      if (viewMode !== "carousel") btnViewCarousel.click();
      btnAutoplay.setAttribute("aria-pressed", "true");
      startAutoplay();
      playTone(700, 0.06, "triangle", 0.04);
    }
  });

  carouselStage.addEventListener("mouseenter", () => (stageHovered = true));
  carouselStage.addEventListener("mouseleave", () => (stageHovered = false));

  // --- Expandable Dossier Modal ---
  const modalEl = document.getElementById("dossier-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalFallbackEmblem = document.getElementById("modal-fallback-emblem");
  const modalCategory = document.getElementById("modal-category");
  const modalTimelineDate = document.getElementById("modal-timeline-date");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalUniverse = document.getElementById("modal-universe");
  const modalStatus = document.getElementById("modal-status");
  const modalBriefing = document.getElementById("modal-briefing");
  const modalIntelLabel = document.getElementById("modal-intel-label");
  const modalIntelValue = document.getElementById("modal-intel-value");
  const modalAppearances = document.getElementById("modal-appearances");
  const modalConnections = document.getElementById("modal-connections");

  function openModal(item) {
    modalFallbackEmblem.innerHTML = getIconSvg(item.iconKey);
    if (item.image) {
      modalImg.src = item.image;
      modalImg.alt = `${item.title} promotional artwork`;
      modalImg.style.display = "block";
      modalImg.onerror = () => {
        modalImg.style.display = "none";
      };
    } else {
      modalImg.style.display = "none";
    }

    modalCategory.textContent = item.categoryLabel;
    modalTimelineDate.textContent = item.timelineDate;
    modalTitle.textContent = item.title;
    modalSubtitle.textContent = item.subtitle;
    modalUniverse.textContent = item.universe;
    modalStatus.textContent = item.status;
    modalBriefing.textContent = item.briefing || item.summary;
    modalIntelLabel.textContent = item.intelLabel;
    modalIntelValue.textContent = item.intelValue;

    modalAppearances.innerHTML = "";
    (item.appearances || []).forEach((ch) => {
      const span = document.createElement("span");
      span.className = "chapter-chip";
      span.textContent = ch;
      modalAppearances.appendChild(span);
    });

    modalConnections.innerHTML = "";
    (item.connections || []).forEach((connId) => {
      const target = DOSSIERS.find((d) => d.id === connId);
      if (!target) return;
      const btn = document.createElement("button");
      btn.className = "connection-chip";
      btn.textContent = `${target.title} →`;
      btn.addEventListener("click", () => {
        closeModal();
        jumpToDossier(connId);
      });
      modalConnections.appendChild(btn);
    });

    modalEl.classList.remove("hidden");
    playTone(760, 0.06, "triangle", 0.04);
  }

  function closeModal() {
    modalEl.classList.add("hidden");
  }

  function jumpToDossier(id) {
    let idx = filteredItems.findIndex((d) => d.id === id);
    if (idx === -1) {
      resetAllFilters();
      idx = filteredItems.findIndex((d) => d.id === id);
    }
    if (idx !== -1) {
      if (viewMode !== "carousel") {
        viewMode = "carousel";
        btnViewCarousel.classList.add("active");
        btnViewTimeline.classList.remove("active");
        renderCurrentView();
      }
      setActiveIndex(idx);
    }
  }

  modalClose.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });

  // Button navigation
  btnPrev.addEventListener("click", () => stepCarousel(-1));
  btnNext.addEventListener("click", () => stepCarousel(1));

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    const isModalOpen = !modalEl.classList.contains("hidden");
    if (e.key === "Escape" && isModalOpen) {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
      return;
    }

    if (e.key === "/") {
      e.preventDefault();
      searchInputEl.focus();
      return;
    }

    if (isModalOpen || viewMode !== "carousel" || filteredItems.length === 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCarousel(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCarousel(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(filteredItems.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      openModal(filteredItems[activeIndex]);
    }
  });

  // Mouse wheel quick navigation over carousel
  let wheelLock = false;
  viewport.addEventListener(
    "wheel",
    (e) => {
      const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 12) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      stepCarousel(primaryDelta > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLock = false;
      }, 220);
    },
    { passive: false }
  );

  // Pointer drag / swipe navigation
  let dragStartX = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragStartX = e.clientX;
  });

  window.addEventListener("pointerup", (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 48) {
      stepCarousel(dx < 0 ? 1 : -1);
    }
  });

  window.addEventListener("resize", () => {
    if (viewMode === "carousel") centerActiveCard(false);
  });

  initFilters();
  renderCurrentView();

  // --- Cosmic Multiverse Background Canvas ---
  const canvas = document.getElementById("cosmos-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 16000));
    particles = Array.from({ length: count }, () => {
      const palette = ["#00e676", "#ed1d24", "#f5c451", "#8ea2c6"];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.5,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.55 + 0.15,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateCanvas);
  }

  resizeCanvas();
  initParticles();
  animateCanvas();

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });
})();

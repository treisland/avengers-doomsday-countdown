(() => {
  // --- Countdown Clock ---
  const targetTime = new Date(DOOMSDAY_TARGET_ISO).getTime();
  const epochTime = new Date(ENDGAME_EPOCH_ISO).getTime();

  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");
  const elPhaseTag = document.getElementById("countdown-phase-tag");
  const elMeterFill = document.getElementById("meter-fill");
  const elMeterPercent = document.getElementById("meter-percent");

  const prevValues = { days: "", hours: "", minutes: "", seconds: "" };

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
        void card.offsetWidth; // trigger reflow for restartable animation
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
    } else if (days <= 14) {
      elPhaseTag.textContent = "CRITICAL PROXIMITY // FINAL APPROACH";
    } else {
      elPhaseTag.textContent = "T-MINUS APPROACHING";
    }

    const totalSpan = Math.max(1, targetTime - epochTime);
    const elapsed = Math.min(totalSpan, Math.max(0, now - epochTime));
    const pct = (elapsed / totalSpan) * 100;
    elMeterFill.style.width = `${pct.toFixed(2)}%`;
    elMeterPercent.textContent = `${pct.toFixed(2)}%`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // --- Carousel State & DOM ---
  const viewport = document.getElementById("carousel-viewport");
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("dots-container");
  const activeCounter = document.getElementById("active-counter");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));

  let currentFilter = "all";
  let filteredItems = [...DOSSIERS];
  let activeIndex = 0;

  // Populate filter counts
  document.getElementById("count-all").textContent = DOSSIERS.length;
  document.getElementById("count-character").textContent = DOSSIERS.filter(
    (d) => d.type === "character"
  ).length;
  document.getElementById("count-event").textContent = DOSSIERS.filter(
    (d) => d.type === "event"
  ).length;

  function renderCarousel() {
    track.innerHTML = "";
    dotsContainer.innerHTML = "";

    filteredItems.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "dossier-card";
      card.dataset.index = String(idx);
      card.dataset.accent = item.accent;
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `${item.title}: ${item.subtitle}`);

      const mediaHtml = item.image
        ? `<img class="card-promo-img" src="${item.image}" alt="${item.title} promotional artwork" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`
        : "";

      card.innerHTML = `
        <div class="card-media">
          <div class="card-fallback-art" aria-hidden="true">
            <div class="fallback-emblem">${item.emblem}</div>
          </div>
          ${mediaHtml}
          <div class="card-media-scrim" aria-hidden="true"></div>
          <span class="card-type-pill">${item.categoryLabel}</span>
          <div class="card-emblem" aria-hidden="true">${item.emblem}</div>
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
        setActiveIndex(idx);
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
  }

  function stepCarousel(delta) {
    setActiveIndex(activeIndex + delta);
  }

  // Filter buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.dataset.filter;
      if (nextFilter === currentFilter) return;

      currentFilter = nextFilter;
      filterBtns.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle("active", selected);
        b.setAttribute("aria-selected", String(selected));
      });

      filteredItems =
        currentFilter === "all"
          ? [...DOSSIERS]
          : DOSSIERS.filter((d) => d.type === currentFilter);

      activeIndex = 0;
      renderCarousel();
    });
  });

  // Button navigation
  btnPrev.addEventListener("click", () => stepCarousel(-1));
  btnNext.addEventListener("click", () => stepCarousel(1));

  // Keyboard navigation (ArrowLeft / ArrowRight / Home / End)
  window.addEventListener("keydown", (e) => {
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
      return;
    }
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
    centerActiveCard(false);
  });

  renderCarousel();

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

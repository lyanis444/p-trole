/**
 * ============================================================================
 * APP.JS — Carte interactive des catastrophes pétrolières & Bioremédiation
 * Science Expo 2027
 * ============================================================================
 */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // Fallback SVG data-URI (si une image ne peut pas charger hors-ligne)
  // --------------------------------------------------------------------------
  function makeFallbackSvg(title, subtitle) {
    const safeTitle = (title || "Catastrophe pétrolière").replace(/[<>&"]/g, "");
    const safeSub = (subtitle || "Image non disponible hors-ligne").replace(/[<>&"]/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#071928"/>
            <stop offset="100%" stop-color="#0f2c44"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#bg)"/>
        <path d="M0 320 Q200 280 400 320 T800 320 L800 500 L0 500 Z" fill="#04101a"/>
        <ellipse cx="400" cy="318" rx="230" ry="26" fill="#1c1917" opacity="0.88"/>
        <text x="400" y="210" text-anchor="middle" fill="#eef6fc" font-family="sans-serif" font-size="30" font-weight="700">${safeTitle}</text>
        <text x="400" y="250" text-anchor="middle" fill="#00e5a3" font-family="sans-serif" font-size="18">${safeSub}</text>
      </svg>
    `;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  // --------------------------------------------------------------------------
  // Formatters
  // --------------------------------------------------------------------------
  const numberFmt = new Intl.NumberFormat("fr-FR");

  function formatTonnes(tonnes) {
    return `${numberFmt.format(tonnes)} t`;
  }

  function formatLitresApprox(tonnes) {
    // ~1 160 litres par tonne de pétrole brut en moyenne
    const millions = (tonnes * 1160) / 1_000_000;
    return millions >= 10
      ? `~${Math.round(millions)} millions de litres`
      : `~${millions.toFixed(1).replace(".", ",")} millions de litres`;
  }

  function getSeverityColor(severity) {
    if (severity === "extreme") return "#ff3b5c";
    if (severity === "high") return "#ff8a2b";
    return "#facc15";
  }

  function getMarkerSize(tonnes) {
    if (tonnes >= 200000) return 38;
    if (tonnes >= 100000) return 32;
    if (tonnes >= 40000) return 28;
    return 24;
  }

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    filter: "all",
    region: "world",
    search: "",
    sort: "tonnes-desc",
    selectedId: null,
    activeBasemap: "ocean",
    lightboxImages: [],
    lightboxIndex: 0,
  };

  const REGION_VIEWS = {
    world: { center: [16, 10], zoom: 2.15 },
    europe: { center: [49, 4], zoom: 4.2 },
    americas: { center: [24, -95], zoom: 2.8 },
    africa: { center: [-6, 20], zoom: 3.1 },
    "asia-indian": { center: [5, 118], zoom: 2.8 },
  };

  // --------------------------------------------------------------------------
  // Initialize Leaflet Map
  // --------------------------------------------------------------------------
  const map = L.map("map", {
    center: REGION_VIEWS.world.center,
    zoom: REGION_VIEWS.world.zoom,
    minZoom: 2,
    maxZoom: 12,
    zoomControl: false,
    worldCopyJump: true,
    zoomSnap: 0.25,
  });

  L.control.zoom({ position: "bottomright" }).addTo(map);

  const BASEMAPS = {
    ocean: L.layerGroup([
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            "Tiles &copy; Esri &mdash; GEBCO, NOAA, National Geographic",
          maxZoom: 13,
        }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Reference/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 13,
        }
      ),
    ]),
    dark: L.layerGroup([
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
          maxZoom: 16,
        }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 16,
        }
      ),
    ]),
    satellite: L.layerGroup([
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
          maxZoom: 18,
        }
      ),
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 18,
        }
      ),
    ]),
  };

  BASEMAPS.ocean.addTo(map);

  const markersLayer = L.layerGroup().addTo(map);
  const markerById = new Map();

  // --------------------------------------------------------------------------
  // DOM Elements
  // --------------------------------------------------------------------------
  const elSidebar = document.getElementById("sidebar");
  const elSpillList = document.getElementById("spill-list");
  const elListCounter = document.getElementById("list-counter");
  const elStatCount = document.getElementById("stat-count");
  const elStatTonnes = document.getElementById("stat-tonnes");
  const elSearchInput = document.getElementById("search-input");
  const elSortSelect = document.getElementById("sort-select");
  const elMapHint = document.getElementById("map-hint");

  const elDrawer = document.getElementById("detail-drawer");
  const elDrawerContent = document.getElementById("drawer-content");
  const elCloseDrawer = document.getElementById("btn-close-drawer");

  const elLightbox = document.getElementById("lightbox");
  const elLightboxImg = document.getElementById("lightbox-img");
  const elLightboxCaption = document.getElementById("lightbox-caption");

  const elBacteriaModal = document.getElementById("bacteria-modal");
  const elScienceGallery = document.getElementById("science-gallery");
  const elSimContextLabel = document.getElementById("sim-context-label");

  // --------------------------------------------------------------------------
  // Filtering & Sorting
  // --------------------------------------------------------------------------
  function getFilteredSpills() {
    const q = state.search.trim().toLowerCase();

    const filtered = OIL_SPILLS.filter((spill) => {
      if (state.filter === "tanker" && spill.category !== "tanker") return false;
      if (state.filter === "major" && spill.tonnes < 50000) return false;
      if (q) {
        const hay = `${spill.name} ${spill.location} ${spill.ocean} ${spill.year} ${spill.oilType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === "tonnes-desc") return b.tonnes - a.tonnes;
      if (state.sort === "year-desc") return b.year - a.year;
      if (state.sort === "year-asc") return a.year - b.year;
      return 0;
    });

    return filtered;
  }

  // --------------------------------------------------------------------------
  // Render Map Markers & Sidebar List
  // --------------------------------------------------------------------------
  function renderAll() {
    const items = getFilteredSpills();

    // Update top statistics
    const totalTonnes = items.reduce((sum, s) => sum + s.tonnes, 0);
    elStatCount.textContent = items.length;
    elStatTonnes.textContent =
      totalTonnes >= 1_000_000
        ? `${(totalTonnes / 1_000_000).toFixed(2).replace(".", ",")} M t`
        : `${numberFmt.format(totalTonnes)} t`;

    elListCounter.textContent =
      items.length > 1
        ? `${items.length} catastrophes affichées`
        : `${items.length} catastrophe affichée`;

    // Rebuild markers
    markersLayer.clearLayers();
    markerById.clear();

    items.forEach((spill) => {
      const size = getMarkerSize(spill.tonnes);
      const color = getSeverityColor(spill.severity);
      const isSelected = spill.id === state.selectedId;

      const icon = L.divIcon({
        className: "spill-marker-wrapper",
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        html: `
          <div class="spill-pin ${isSelected ? "selected" : ""}" style="--pin-color: ${color}">
            <span class="spill-pin-ring"></span>
            <span class="spill-pin-core"></span>
          </div>
        `,
      });

      const marker = L.marker(spill.coords, { icon });

      marker.bindTooltip(
        `
          <div class="tooltip-title">${spill.name} (${spill.year})</div>
          <div class="tooltip-meta">${spill.location} &bull; ${formatTonnes(spill.tonnes)}</div>
          <div class="tooltip-cta">Cliquer pour voir les photos (${spill.images.length})</div>
        `,
        {
          direction: "top",
          offset: [0, -size / 2],
          className: "spill-tooltip",
          opacity: 1,
        }
      );

      marker.on("click", () => {
        selectSpill(spill.id, true);
      });

      marker.addTo(markersLayer);
      markerById.set(spill.id, marker);
    });

    // Rebuild sidebar list
    elSpillList.innerHTML = "";
    if (items.length === 0) {
      elSpillList.innerHTML = `<li class="empty-state">Aucune catastrophe ne correspond à cette recherche.</li>`;
      return;
    }

    items.forEach((spill) => {
      const li = document.createElement("li");
      li.className = `spill-item${spill.id === state.selectedId ? " active" : ""}`;
      li.dataset.id = spill.id;

      const thumbUrl = spill.images[0]?.url || makeFallbackSvg(spill.name, spill.location);
      const photoWord = spill.images.length > 1 ? "photos" : "photo";

      li.innerHTML = `
        <img class="spill-thumb" src="${thumbUrl}" alt="${spill.name}" loading="lazy" />
        <div class="spill-item-body">
          <div class="spill-item-top">
            <span class="spill-item-name">${spill.name}</span>
            <span class="spill-item-year">${spill.year}</span>
          </div>
          <div class="spill-item-loc">${spill.location}</div>
          <div class="spill-item-bottom">
            <span class="tonnes-pill ${spill.severity}">${formatTonnes(spill.tonnes)}</span>
            <span class="photo-count-pill">📷 ${spill.images.length} ${photoWord}</span>
          </div>
        </div>
      `;

      const img = li.querySelector("img");
      img.addEventListener("error", () => {
        img.src = makeFallbackSvg(spill.name, `${spill.year}`);
      });

      li.addEventListener("click", () => {
        selectSpill(spill.id, true);
        if (window.innerWidth <= 768) {
          elSidebar.classList.add("collapsed");
        }
      });

      elSpillList.appendChild(li);
    });
  }

  // --------------------------------------------------------------------------
  // Select a Spill & Open Detail Drawer with Photo Gallery
  // --------------------------------------------------------------------------
  function selectSpill(id, flyToPin = false) {
    const spill = OIL_SPILLS.find((s) => s.id === id);
    if (!spill) return;

    state.selectedId = id;
    elMapHint.classList.add("hidden");
    renderAll();
    renderDetailDrawer(spill);
    elDrawer.classList.add("open");
    elDrawer.setAttribute("aria-hidden", "false");

    if (flyToPin) {
      const targetZoom = Math.max(map.getZoom(), 5);
      map.flyTo(spill.coords, targetZoom, { duration: 1.0 });
    }
  }

  function closeDrawer() {
    state.selectedId = null;
    elDrawer.classList.remove("open");
    elDrawer.setAttribute("aria-hidden", "true");
    renderAll();
  }

  function renderDetailDrawer(spill) {
    let activeImgIndex = 0;
    const images = spill.images;

    const tagClass = spill.category === "platform" ? "tag tag-platform" : "tag";

    elDrawerContent.innerHTML = `
      <div class="hero-gallery">
        <div class="hero-image-wrap" id="drawer-hero-wrap" title="Cliquer pour agrandir la photo">
          <img class="hero-image" id="drawer-hero-img" src="${images[0].url}" alt="${spill.name}" />
          <span class="hero-zoom-badge">🔍 Agrandir (${images.length > 1 ? `1 / ${images.length}` : "Plein écran"})</span>
        </div>
        <div class="hero-caption-bar">
          <span id="drawer-hero-caption">${images[0].caption}</span>
          <span class="hero-credit" id="drawer-hero-credit">Crédit : ${images[0].credit || "Archives"}</span>
        </div>
        ${
          images.length > 1
            ? `
          <div class="thumb-strip" id="drawer-thumbs">
            ${images
              .map(
                (img, idx) => `
              <button class="thumb-btn ${idx === 0 ? "active" : ""}" data-idx="${idx}" type="button" aria-label="Voir photo ${idx + 1}">
                <img src="${img.url}" alt="${img.caption}" loading="lazy" />
              </button>
            `
              )
              .join("")}
          </div>
        `
            : ""
        }
      </div>

      <div class="drawer-body">
        <div>
          <div class="drawer-tags">
            <span class="${tagClass}">${spill.categoryLabel}</span>
            <span class="tag tag-date">${spill.date}</span>
          </div>
          <h2 class="drawer-title">${spill.name}</h2>
          <p class="drawer-location">📍 ${spill.location} — ${spill.ocean}</p>
        </div>

        <div class="metrics-grid">
          <div class="metric-card">
            <div class="metric-label">Volume déversé</div>
            <div class="metric-value">${formatTonnes(spill.tonnes)}</div>
            <div class="metric-sub">${formatLitresApprox(spill.tonnes)}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Type d'hydrocarbure</div>
            <div class="metric-value" style="font-size: 13.5px; font-family: var(--font-sans);">${spill.oilType}</div>
            <div class="metric-sub">Coord. ${spill.coords[0].toFixed(2)}°, ${spill.coords[1].toFixed(2)}°</div>
          </div>
        </div>

        <div class="info-block">
          <h3>🚢 Le naufrage</h3>
          <p>${spill.summary}</p>
        </div>

        <div class="info-block">
          <h3>🌊 Impact sur la faune et la flore</h3>
          <p>${spill.ecologicalImpact}</p>
        </div>

        <div class="bio-callout">
          <div class="bio-callout-head">
            <span class="bio-callout-title">🦠 Et avec la bactérie dépolluante ?</span>
          </div>
          <p>${spill.bioremediationNote}</p>
          <button id="btn-sim-from-spill" class="btn btn-bio" type="button">
            Simuler la dépollution sur ${spill.name}
          </button>
        </div>
      </div>
    `;

    elDrawerContent.scrollTop = 0;

    const heroWrap = document.getElementById("drawer-hero-wrap");
    const heroImg = document.getElementById("drawer-hero-img");
    const heroCaption = document.getElementById("drawer-hero-caption");
    const heroCredit = document.getElementById("drawer-hero-credit");
    const zoomBadge = heroWrap.querySelector(".hero-zoom-badge");

    const setHeroImage = (idx) => {
      activeImgIndex = idx;
      const item = images[idx];
      heroWrap.classList.remove("loaded");
      heroImg.src = item.url;
      heroCaption.textContent = item.caption;
      heroCredit.textContent = `Crédit : ${item.credit || "Archives"}`;
      if (images.length > 1) {
        zoomBadge.textContent = `🔍 Agrandir (${idx + 1} / ${images.length})`;
      }
      document.querySelectorAll("#drawer-thumbs .thumb-btn").forEach((b, i) => {
        b.classList.toggle("active", i === idx);
      });
    };

    heroImg.addEventListener("load", () => heroWrap.classList.add("loaded"));
    heroImg.addEventListener("error", () => {
      heroWrap.classList.add("loaded");
      heroImg.src = makeFallbackSvg(spill.name, spill.location);
    });
    if (heroImg.complete && heroImg.naturalWidth > 0) {
      heroWrap.classList.add("loaded");
    }

    heroWrap.addEventListener("click", () => {
      openLightbox(images, activeImgIndex);
    });

    document.querySelectorAll("#drawer-thumbs .thumb-btn").forEach((btn) => {
      const thumbImg = btn.querySelector("img");
      thumbImg.addEventListener("error", () => {
        thumbImg.src = makeFallbackSvg(spill.name, "Photo");
      });
      btn.addEventListener("click", () => {
        setHeroImage(Number(btn.dataset.idx));
      });
    });

    const btnSim = document.getElementById("btn-sim-from-spill");
    btnSim.addEventListener("click", () => {
      openBacteriaModal(spill);
    });
  }

  // --------------------------------------------------------------------------
  // Full-Screen Lightbox
  // --------------------------------------------------------------------------
  function openLightbox(images, startIndex = 0) {
    state.lightboxImages = images;
    state.lightboxIndex = startIndex;
    updateLightbox();
    elLightbox.classList.add("open");
    elLightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    elLightbox.classList.remove("open");
    elLightbox.setAttribute("aria-hidden", "true");
  }

  function updateLightbox() {
    const item = state.lightboxImages[state.lightboxIndex];
    if (!item) return;
    elLightboxImg.src = item.url;
    elLightboxImg.alt = item.caption || "";
    elLightboxCaption.textContent = item.credit
      ? `${item.caption} — (${item.credit})`
      : item.caption || "";

    const multi = state.lightboxImages.length > 1;
    document.getElementById("lightbox-prev").style.display = multi ? "grid" : "none";
    document.getElementById("lightbox-next").style.display = multi ? "grid" : "none";
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.lightboxImages.length) %
      state.lightboxImages.length;
    updateLightbox();
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxImages.length;
    updateLightbox();
  });
  elLightbox.addEventListener("click", (e) => {
    if (e.target === elLightbox) closeLightbox();
  });

  // --------------------------------------------------------------------------
  // Bioremediation Modal & Interactive 2D Canvas Simulator
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("bio-canvas");
  const ctx = canvas.getContext("2d");
  const elSimOilPct = document.getElementById("sim-oil-pct");
  const elSimDay = document.getElementById("sim-day");
  const btnSimStart = document.getElementById("btn-sim-start");
  const btnSimReset = document.getElementById("btn-sim-reset");

  let simAnimId = null;
  let simRunning = false;
  let simTick = 0;
  let simTargetDays = 50;
  let oilBlobs = [];
  let bacteria = [];
  let bubbles = [];
  let fish = [];
  let seaweeds = [];

  function initSimulation(targetDays = 50) {
    simRunning = false;
    simTick = 0;
    simTargetDays = targetDays;
    btnSimStart.textContent = "Libérer les bactéries";
    btnSimStart.disabled = false;

    const W = canvas.width;
    const H = canvas.height;
    const surfaceY = 66;

    // Generate floating oil droplets along the water surface
    oilBlobs = [];
    for (let i = 0; i < 65; i++) {
      oilBlobs.push({
        x: 60 + Math.random() * (W - 120),
        y: surfaceY + Math.random() * 20,
        r: 9 + Math.random() * 14,
        initialR: 0,
        phase: Math.random() * Math.PI * 2,
      });
      oilBlobs[i].initialR = oilBlobs[i].r;
    }

    bacteria = [];
    bubbles = [];

    // Generate healthy marine fish swimming underneath
    fish = [
      { x: 140, y: 175, vx: 0.9, size: 14, color: "#38bdf8", accent: "#bae6fd" },
      { x: 380, y: 215, vx: -0.75, size: 17, color: "#fb923c", accent: "#fed7aa" },
      { x: 640, y: 165, vx: 0.65, size: 13, color: "#60a5fa", accent: "#dbeafe" },
      { x: 520, y: 235, vx: -0.95, size: 15, color: "#f472b6", accent: "#fbcfe8" },
      { x: 250, y: 238, vx: 0.8, size: 12, color: "#34d399", accent: "#a7f3d0" },
    ];

    // Generate swaying aquatic plants / posidonia at the seabed
    seaweeds = [];
    for (let x = 32; x < W - 20; x += 26) {
      seaweeds.push({
        x: x + (Math.random() * 10 - 5),
        h: 42 + Math.random() * 34,
        phase: Math.random() * Math.PI * 2,
        hue: 145 + Math.random() * 25,
      });
    }

    updateSimReadout();
  }

  function spawnBacteria() {
    const W = canvas.width;
    simRunning = true;
    btnSimStart.textContent = "Dépollution en cours...";
    btnSimStart.disabled = true;

    for (let i = 0; i < 55; i++) {
      bacteria.push({
        x: 70 + Math.random() * (W - 140),
        y: 120 + Math.random() * 80,
        vx: (Math.random() - 0.5) * 2,
        vy: -0.6 - Math.random(),
        r: 3 + Math.random() * 2,
        pulse: Math.random() * Math.PI * 2,
      });
    }
  }

  function updateSimReadout() {
    const totalInit = oilBlobs.reduce((s, b) => s + b.initialR, 0) || 1;
    const totalNow = oilBlobs.reduce((s, b) => s + Math.max(0, b.r), 0);
    const pct = Math.max(0, Math.round((totalNow / totalInit) * 100));
    elSimOilPct.textContent = `${pct}%`;

    const elapsedDays = Math.min(
      simTargetDays,
      Math.round(((100 - pct) / 100) * simTargetDays)
    );
    elSimDay.textContent = `Jour ${elapsedDays}`;

    if (pct === 0 && simRunning) {
      btnSimStart.textContent = "Océan dépollué ✓";
    }
  }

  function drawFish(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    if (f.vx < 0) ctx.scale(-1, 1);

    // Body
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, f.size, f.size * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tail
    ctx.beginPath();
    ctx.moveTo(-f.size * 0.85, 0);
    ctx.lineTo(-f.size * 1.45, -f.size * 0.45);
    ctx.lineTo(-f.size * 1.45, f.size * 0.45);
    ctx.closePath();
    ctx.fill();

    // Fin highlight
    ctx.fillStyle = f.accent;
    ctx.beginPath();
    ctx.ellipse(0, -f.size * 0.14, f.size * 0.45, f.size * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eye
    ctx.fillStyle = "#04101a";
    ctx.beginPath();
    ctx.arc(f.size * 0.48, -f.size * 0.1, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function renderSimFrame() {
    const W = canvas.width;
    const H = canvas.height;
    const surfaceY = 66;
    simTick += 0.03;

    // Sky above ocean
    const skyGrad = ctx.createLinearGradient(0, 0, 0, surfaceY);
    skyGrad.addColorStop(0, "#081c2e");
    skyGrad.addColorStop(1, "#0f2e47");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, surfaceY);

    // Ocean depth gradient
    const seaGrad = ctx.createLinearGradient(0, surfaceY, 0, H);
    seaGrad.addColorStop(0, "#0b3d5c");
    seaGrad.addColorStop(0.55, "#072840");
    seaGrad.addColorStop(1, "#041626");
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, surfaceY, W, H - surfaceY);

    // Subtle sunlight rays penetrating cleaner water
    const remaining =
      oilBlobs.reduce((s, b) => s + Math.max(0, b.r), 0) /
      (oilBlobs.reduce((s, b) => s + b.initialR, 0) || 1);
    const clarity = 1 - remaining;
    ctx.save();
    ctx.fillStyle = `rgba(56, 189, 248, ${0.04 + clarity * 0.12})`;
    for (let i = 0; i < 4; i++) {
      const rx = 140 + i * 190;
      ctx.beginPath();
      ctx.moveTo(rx, surfaceY);
      ctx.lineTo(rx + 60, surfaceY);
      ctx.lineTo(rx + 120, H);
      ctx.lineTo(rx - 30, H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Animated water surface wave
    ctx.strokeStyle = "rgba(125, 211, 252, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 12) {
      const y = surfaceY + Math.sin(x * 0.02 + simTick * 2) * 3;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Seabed sand
    ctx.fillStyle = "#0a2233";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H - 22);
    ctx.quadraticCurveTo(W * 0.5, H - 34, W, H - 20);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Swaying Marine Plants (100% untouched!)
    seaweeds.forEach((sw) => {
      const sway = Math.sin(simTick * 1.4 + sw.phase) * 9;
      ctx.strokeStyle = `hsl(${sw.hue}, 68%, 42%)`;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sw.x, H - 18);
      ctx.quadraticCurveTo(sw.x + sway * 0.5, H - 18 - sw.h * 0.5, sw.x + sway, H - 18 - sw.h);
      ctx.stroke();
    });

    // Swimming Marine Fish (100% untouched!)
    fish.forEach((f) => {
      f.x += f.vx;
      f.y += Math.sin(simTick * 2 + f.x * 0.02) * 0.25;
      if (f.x > W + 30) f.x = -30;
      if (f.x < -30) f.x = W + 30;
      drawFish(f);
    });

    // Draw Oil Slick Blobs
    const activeBlobs = oilBlobs.filter((b) => b.r > 0.6);
    activeBlobs.forEach((b) => {
      const bobY = b.y + Math.sin(simTick * 2 + b.phase) * 2.2;
      ctx.save();
      ctx.fillStyle = "rgba(18, 16, 15, 0.92)";
      ctx.strokeStyle = "rgba(180, 83, 9, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(b.x, bobY, b.r * 1.45, b.r * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Update & Draw Bacteria (homing ONLY onto oil droplets!)
    if (simRunning) {
      bacteria.forEach((bac) => {
        if (activeBlobs.length > 0) {
          // Find nearest oil blob
          let nearest = activeBlobs[0];
          let minD = Infinity;
          for (let i = 0; i < activeBlobs.length; i++) {
            const dx = activeBlobs[i].x - bac.x;
            const dy = activeBlobs[i].y - bac.y;
            const d = dx * dx + dy * dy;
            if (d < minD) {
              minD = d;
              nearest = activeBlobs[i];
            }
          }
          const dx = nearest.x - bac.x;
          const dy = nearest.y - bac.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          bac.vx += (dx / dist) * 0.25;
          bac.vy += (dy / dist) * 0.25;
          bac.vx *= 0.92;
          bac.vy *= 0.92;
          bac.x += bac.vx;
          bac.y += bac.vy;

          // Digest oil droplet when touching
          if (dist < nearest.r + 8) {
            nearest.r = Math.max(0, nearest.r - 0.055);
            if (Math.random() < 0.09) {
              bubbles.push({
                x: nearest.x + (Math.random() - 0.5) * 14,
                y: nearest.y,
                r: 1.8 + Math.random() * 2.2,
                vy: -0.7 - Math.random() * 0.9,
                alpha: 0.9,
              });
            }
          }
        } else {
          // Once all oil is gone, bacteria naturally disperse & fade
          bac.y += 0.2;
          bac.x += Math.sin(simTick + bac.pulse) * 0.4;
          bac.r = Math.max(0, bac.r - 0.015);
        }

        if (bac.r > 0.2) {
          ctx.save();
          ctx.fillStyle = "#00e5a3";
          ctx.shadowColor = "#00e5a3";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(bac.x, bac.y, bac.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      updateSimReadout();
    }

    // Draw rising harmless H2O / CO2 micro-bubbles
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const bb = bubbles[i];
      bb.y += bb.vy;
      bb.alpha -= 0.015;
      if (bb.alpha <= 0 || bb.y < 14) {
        bubbles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.strokeStyle = `rgba(186, 230, 253, ${bb.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(bb.x, bb.y, bb.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    simAnimId = requestAnimationFrame(renderSimFrame);
  }

  function openBacteriaModal(spill = null) {
    if (spill) {
      elSimContextLabel.textContent = `Simulation adaptée à ${spill.name} (${formatTonnes(
        spill.tonnes
      )} — ${spill.oilType}) : observez la bactérie cibler uniquement le pétrole.`;
      initSimulation(spill.bioremediationDays || 50);
    } else {
      elSimContextLabel.textContent =
        "Observez la bactérie cibler uniquement la nappe de pétrole tout en laissant poissons et plantes aquatiques 100% intacts.";
      initSimulation(50);
    }

    elBacteriaModal.classList.add("open");
    elBacteriaModal.setAttribute("aria-hidden", "false");

    if (!simAnimId) {
      simAnimId = requestAnimationFrame(renderSimFrame);
    }
  }

  function closeBacteriaModal() {
    elBacteriaModal.classList.remove("open");
    elBacteriaModal.setAttribute("aria-hidden", "true");
    if (simAnimId) {
      cancelAnimationFrame(simAnimId);
      simAnimId = null;
    }
  }

  // Populate science images inside the bacteria modal
  function renderScienceGallery() {
    elScienceGallery.innerHTML = "";
    BACTERIA_PROJECT.scienceImages.forEach((img, idx) => {
      const fig = document.createElement("figure");
      fig.className = "science-figure";
      fig.innerHTML = `
        <img src="${img.url}" alt="${img.caption}" loading="lazy" />
        <figcaption>${img.caption}</figcaption>
      `;
      const imgEl = fig.querySelector("img");
      imgEl.addEventListener("error", () => {
        imgEl.src = makeFallbackSvg("Bioremédiation", "Schéma scientifique");
      });
      fig.addEventListener("click", () => {
        openLightbox(BACTERIA_PROJECT.scienceImages, idx);
      });
      elScienceGallery.appendChild(fig);
    });
  }

  btnSimStart.addEventListener("click", spawnBacteria);
  btnSimReset.addEventListener("click", () => initSimulation(simTargetDays));

  // --------------------------------------------------------------------------
  // UI Event Listeners
  // --------------------------------------------------------------------------
  document.getElementById("btn-toggle-list").addEventListener("click", () => {
    elSidebar.classList.toggle("collapsed");
  });

  document.getElementById("btn-open-bacteria").addEventListener("click", () => {
    openBacteriaModal(null);
  });

  document.getElementById("btn-close-bacteria").addEventListener("click", closeBacteriaModal);
  elBacteriaModal.addEventListener("click", (e) => {
    if (e.target === elBacteriaModal) closeBacteriaModal();
  });

  elCloseDrawer.addEventListener("click", closeDrawer);

  elSearchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderAll();
  });

  elSortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderAll();
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.filter = chip.dataset.filter;
      renderAll();
    });
  });

  document.querySelectorAll(".region-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".region-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const view = REGION_VIEWS[btn.dataset.region] || REGION_VIEWS.world;
      map.flyTo(view.center, view.zoom, { duration: 1.0 });
    });
  });

  document.querySelectorAll(".style-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.basemap;
      if (key === state.activeBasemap || !BASEMAPS[key]) return;
      map.removeLayer(BASEMAPS[state.activeBasemap]);
      BASEMAPS[key].addTo(map);
      state.activeBasemap = key;
      document.querySelectorAll(".style-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (elLightbox.classList.contains("open")) closeLightbox();
      else if (elBacteriaModal.classList.contains("open")) closeBacteriaModal();
      else if (elDrawer.classList.contains("open")) closeDrawer();
    } else if (elLightbox.classList.contains("open")) {
      if (e.key === "ArrowRight") document.getElementById("lightbox-next").click();
      if (e.key === "ArrowLeft") document.getElementById("lightbox-prev").click();
    }
  });

  // On small mobile screens, collapse sidebar initially so the full world map shines first
  if (window.innerWidth <= 768) {
    elSidebar.classList.add("collapsed");
  }

  // Initial render
  renderAll();
  renderScienceGallery();
})();


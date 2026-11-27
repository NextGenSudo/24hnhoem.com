/**
 * ZAMINHH DIGITAL EXPERIENCE — CORE ENGINE
 */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  /* ========================================================================
     1. TOAST NOTIFICATION SYSTEM (Mục XXIII.1)
     ======================================================================== */
  const toastContainer = document.getElementById("toast-container");

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = "toast-item";

    const icons = {
      success: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>`,
      error: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
      info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };

    toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("out");
      toast.addEventListener("transitionend", () => toast.remove(), { once: true });
    }, 3200);
  }

  /* ========================================================================
     2. AMBIENT BACKGROUND SYSTEM WITH PRELOAD & CACHE (Mục XVIII.1 & XXV.9)
     ======================================================================== */
  const bgLayerA = document.getElementById("bg-layer-a");
  const bgLayerB = document.getElementById("bg-layer-b");
  const ambientLight = document.getElementById("ambient-light");
  const bgCache = new Map();
  let activeLayer = bgLayerA;
  let currentBgIndex = -1;
  let bgIntervalId = null;

  function preloadBackground(url) {
    if (bgCache.has(url)) return Promise.resolve(bgCache.get(url));
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        bgCache.set(url, url);
        resolve(url);
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  async function switchBackground(nextIndex) {
    const list = SITE_CONFIG.MEDIA.backgrounds;
    if (!list || list.length === 0) return;

    const item = list[nextIndex];
    try {
      await preloadBackground(item.url);
      const incomingLayer = activeLayer === bgLayerA ? bgLayerB : bgLayerA;
      incomingLayer.style.backgroundImage = `url("${item.url}")`;

      // Kích hoạt crossfade sau khi ảnh đã sẵn sàng trong bộ nhớ (không nháy đen)
      requestAnimationFrame(() => {
        incomingLayer.classList.add("active");
        activeLayer.classList.remove("active");
        activeLayer = incomingLayer;
        currentBgIndex = nextIndex;

        if (ambientLight && item.ambientColor) {
          ambientLight.style.background = `radial-gradient(circle, ${item.ambientColor} 0%, transparent 70%)`;
        }
      });
    } catch {
      // Giữ nguyên ảnh hiện tại nếu ảnh mới lỗi mạng
    }
  }

  function getRandomBgIndex() {
    const len = SITE_CONFIG.MEDIA.backgrounds.length;
    if (len <= 1) return 0;
    let idx;
    do {
      idx = Math.floor(Math.random() * len);
    } while (idx === currentBgIndex);
    return idx;
  }

  function startBackgroundRotation() {
    if (bgIntervalId) clearInterval(bgIntervalId);
    bgIntervalId = setInterval(() => {
      switchBackground(getRandomBgIndex());
    }, SITE_CONFIG.SETTINGS.backgroundRotationInterval);
  }

  /* ========================================================================
     3. DECORATIVE PARTICLE SYSTEM (Mục XVIII.2 & XXV.4)
     ======================================================================== */
  function initParticles() {
    if (prefersReducedMotion || !SITE_CONFIG.SETTINGS.animationsEnabled) return;
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
    const glyphs = ["✦", "⟡", "⌁", "⋆", "◇", "⌬", "⊹"];
    const count = Math.min(SITE_CONFIG.SETTINGS.maxParticles, window.innerWidth < 640 ? 9 : 16);

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    const particles = Array.from({ length: count }, (_, i) => ({
      x: ((i + 0.5) / count) * width + (Math.random() * 40 - 20), // Phân bố đều tránh tụ cụm
      y: Math.random() * height,
      vy: -(0.12 + Math.random() * 0.2),
      vx: (Math.random() - 0.5) * 0.15,
      size: 11 + Math.random() * 7,
      glyph: glyphs[i % glyphs.length],
      phase: Math.random() * Math.PI * 2
    }));

    function renderParticles(time) {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) p.y = height + 20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const alpha = 0.14 + 0.14 * Math.sin(time * 0.0012 + p.phase);
        ctx.globalAlpha = alpha;
        ctx.font = `${p.size}px "JetBrains Mono", monospace`;
        ctx.fillText(p.glyph, p.x, p.y);
      }
      requestAnimationFrame(renderParticles);
    }

    requestAnimationFrame(renderParticles);
  }

  /* ========================================================================
     4. REAL RESOURCE LOADING SCREEN & WELCOME TRANSITION (Mục XXI)
     ======================================================================== */
  const loadingScreen = document.getElementById("loading-screen");
  const loaderFill = document.getElementById("loader-bar-fill");
  const loaderStatus = document.getElementById("loader-status");
  const welcomeScreen = document.getElementById("welcome-screen");
  const enterSanctuaryBtn = document.getElementById("enter-sanctuary-btn");
  const sanctuaryMain = document.getElementById("sanctuary-main");
  const floatingNav = document.getElementById("floating-nav");
  const musicDock = document.getElementById("music-dock");

  async function bootExperience() {
    const initialBgIdx = getRandomBgIndex();
    const initialBgUrl = SITE_CONFIG.MEDIA.backgrounds[initialBgIdx].url;
    const assets = [
      preloadBackground(initialBgUrl),
      preloadBackground(SITE_CONFIG.PROFILE.avatarUrl),
      preloadBackground(SITE_CONFIG.PROFILE.coverUrl),
      document.fonts ? document.fonts.ready : Promise.resolve()
    ];

    let loaded = 0;
    const updateProgress = () => {
      loaded++;
      const pct = Math.min(100, Math.round((loaded / assets.length) * 100));
      loaderFill.style.width = `${pct}%`;
      loaderStatus.textContent = `LOADING RESOURCES... ${pct}%`;
    };

    assets.forEach((p) => p.then(updateProgress).catch(updateProgress));

    // Timeout dự phòng tối đa 2.5 giây để không bao giờ kẹt màn hình tải
    await Promise.race([
      Promise.allSettled(assets),
      new Promise((resolve) => setTimeout(resolve, 2500))
    ]);

    loaderFill.style.width = "100%";
    loaderStatus.textContent = "SANCTUARY READY // 100%";

    await switchBackground(initialBgIdx);
    startBackgroundRotation();

    setTimeout(() => {
      loadingScreen.classList.add("fade-out");
      welcomeScreen.classList.remove("hidden");
    }, 280);
  }

  enterSanctuaryBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("exit");
    setTimeout(() => {
      welcomeScreen.classList.add("hidden");
      sanctuaryMain.classList.remove("hidden");
      floatingNav.classList.remove("hidden");
      musicDock.classList.remove("hidden");
    }, 450);
  });

  /* ========================================================================
     5. POPULATE PROFILE, DOSSIER, SKILLS & CONNECTIONS (Mục XIX & XXVII)
     ======================================================================== */
  function hydrateProfile() {
    const { PROFILE, DOSSIER, SKILLS, SOCIAL } = SITE_CONFIG;

    document.getElementById("profile-cover").src = PROFILE.coverUrl;
    document.getElementById("profile-avatar").src = PROFILE.avatarUrl;
    document.getElementById("lightbox-img").src = PROFILE.avatarUrl;
    document.getElementById("avatar-decoration").textContent = PROFILE.avatarDecoration;
    document.getElementById("profile-name").textContent = PROFILE.name;
    document.getElementById("profile-username").textContent = `@${PROFILE.username}`;
    document.getElementById("profile-bio").textContent = PROFILE.description;
    document.getElementById("footer-year").textContent = new Date().getFullYear();

    if (!PROFILE.verified) {
      document.getElementById("verified-badge").classList.add("hidden");
    }

    // Discord Presence & Fallback
    const discordDot = document.getElementById("discord-dot");
    discordDot.className = `status-dot ${PROFILE.discord.status || "offline"}`;
    document.getElementById("discord-handle").textContent = PROFILE.discord.username;
    document.getElementById("discord-activity").textContent =
      PROFILE.discord.activity || PROFILE.discord.fallbackText;

    // Local Time & Greeting theo múi giờ Việt Nam
    function updateClockAndGreeting() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-GB", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      document.getElementById("local-time").textContent = timeStr;

      const hour = Number(
        now.toLocaleTimeString("en-GB", { timeZone: PROFILE.timezone, hour: "2-digit", hour12: false })
      );
      let greet = "Good evening";
      if (hour >= 5 && hour < 12) greet = "Good morning";
      else if (hour >= 12 && hour < 18) greet = "Good afternoon";
      document.getElementById("dynamic-greeting").textContent = `${greet} — ${PROFILE.greetingPrefix}`;
    }
    updateClockAndGreeting();
    setInterval(updateClockAndGreeting, 1000);

    // Developer Dossier
    const dossierGrid = document.getElementById("dossier-grid");
    dossierGrid.innerHTML = DOSSIER.map(
      (item) => `
      <div class="dossier-item premium-card">
        <span class="dossier-label mono">${item.label}</span>
        <span class="dossier-value">${item.value}</span>
      </div>`
    ).join("");

    // Interactive Skill Cards (Mục XIX.4)
    const skillsGrid = document.getElementById("skills-grid");
    skillsGrid.innerHTML = SKILLS.map(
      (skill) => `
      <button class="skill-card premium-card" type="button" aria-expanded="false" data-skill="${skill.id}">
        <div class="skill-card-top">
          <span class="skill-title">${skill.title}</span>
          <span class="skill-tag mono">${skill.tag}</span>
        </div>
        <ul class="skill-details" hidden>
          ${skill.items.map((sub) => `<li>${sub}</li>`).join("")}
        </ul>
      </button>`
    ).join("");

    skillsGrid.querySelectorAll(".skill-card").forEach((card) => {
      card.addEventListener("click", () => {
        const details = card.querySelector(".skill-details");
        const isOpen = !details.hasAttribute("hidden");
        if (isOpen) {
          details.setAttribute("hidden", "");
          card.setAttribute("aria-expanded", "false");
        } else {
          details.removeAttribute("hidden");
          card.setAttribute("aria-expanded", "true");
        }
      });
    });

    // Connections
    const connectionsGrid = document.getElementById("connections-grid");
    connectionsGrid.innerHTML = SOCIAL.map(
      (conn) => `
      <a href="${conn.url}" target="_blank" rel="noopener noreferrer" class="connection-card premium-card" data-available="${conn.available}">
        <div>
          <div class="connection-top">
            <span class="connection-name">${conn.name}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </div>
          <p class="connection-handle mono">${conn.handle}</p>
        </div>
        <p class="connection-desc">${conn.description}</p>
      </a>`
    ).join("");

    connectionsGrid.querySelectorAll(".connection-card").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (link.dataset.available !== "true") {
          e.preventDefault();
          showToast("Connection unavailable.", "error");
        }
      });
    });
  }

  /* ========================================================================
     6. PROFILE INTERACTIONS: COPY, SHARE, AVATAR LIGHTBOX (Mục XIX)
     ======================================================================== */
  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg, "success");
    } catch {
      showToast("Không thể sao chép vào bộ nhớ tạm.", "error");
    }
  }

  document.getElementById("copy-username-btn").addEventListener("click", () => {
    copyToClipboard(SITE_CONFIG.PROFILE.username, "Username copied.");
  });

  document.getElementById("copy-link-btn").addEventListener("click", () => {
    copyToClipboard(window.location.href, "Profile link copied.");
  });

  document.getElementById("share-profile-btn").addEventListener("click", async () => {
    const shareData = {
      title: document.title,
      text: SITE_CONFIG.PROFILE.description,
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err.name !== "AbortError") {
          copyToClipboard(window.location.href, "Profile link copied.");
        }
      }
    } else {
      copyToClipboard(window.location.href, "Profile link copied.");
    }
  });

  // Avatar Lightbox
  const avatarLightbox = document.getElementById("avatar-lightbox");
  const avatarTrigger = document.getElementById("avatar-trigger");
  const closeLightboxBtn = document.getElementById("close-lightbox-btn");

  function openLightbox() {
    avatarLightbox.classList.remove("hidden");
    closeLightboxBtn.focus();
  }

  function closeLightbox() {
    avatarLightbox.classList.add("hidden");
    avatarTrigger.focus();
  }

  avatarTrigger.addEventListener("click", openLightbox);
  closeLightboxBtn.addEventListener("click", closeLightbox);
  avatarLightbox.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!avatarLightbox.classList.contains("hidden")) closeLightbox();
      if (!expandedPanel.hasAttribute("hidden")) toggleMusicPanel(false);
    }
  });

  /* ========================================================================
     7. NAVIGATION, SCROLL PROGRESS & DESKTOP MICRO-INTERACTIONS (Mục XXII & XXIII)
     ======================================================================== */
  const scrollProgress = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  const sections = document.querySelectorAll(".section-block");

  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;

    let currentId = "home";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });
  }, { passive: true });

  // Mobile Menu
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNavPanel = document.getElementById("mobile-nav-panel");

  mobileMenuToggle.addEventListener("click", () => {
    const isHidden = mobileNavPanel.hasAttribute("hidden");
    if (isHidden) {
      mobileNavPanel.removeAttribute("hidden");
      mobileMenuToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileNavPanel.setAttribute("hidden", "");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    }
  });

  mobileNavPanel.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNavPanel.setAttribute("hidden", "");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Desktop-only Custom Cursor & Subtle Magnetic Buttons
  if (!isTouchDevice && !prefersReducedMotion) {
    const cursor = document.getElementById("custom-cursor");
    const dot = cursor.querySelector(".cursor-dot");
    const ring = cursor.querySelector(".cursor-ring");

    window.addEventListener("mousemove", (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    }, { passive: true });

    document.addEventListener("mousedown", () => cursor.classList.add("clicking"));
    document.addEventListener("mouseup", () => cursor.classList.remove("clicking"));

    document.querySelectorAll("a, button, input").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("hovering"));
    });

    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  /* ========================================================================
     8. ADVANCED MUSIC PLAYER & REAL-TIME WEB AUDIO VISUALIZER (Mục XX)
     ======================================================================== */
  const playlist = SITE_CONFIG.MEDIA.playlist;
  const audio = new Audio();
  audio.crossOrigin = "anonymous";
  audio.preload = "metadata";
  audio.volume = SITE_CONFIG.SETTINGS.defaultVolume;

  let currentTrackIdx = 0;
  let isPlaying = false;
  let audioCtx = null;
  let analyser = null;
  let dataArray = null;
  let visualizerSupported = true;
  let visualizerRafId = null;

  const expandedPanel = document.getElementById("music-expanded-panel");
  const expandPlayerBtn = document.getElementById("expand-player-btn");
  const collapsePlayerBtn = document.getElementById("collapse-player-btn");
  const seekSlider = document.getElementById("seek-slider");
  const volumeSlider = document.getElementById("volume-slider");
  const errorBanner = document.getElementById("audio-error-banner");
  const playlistListEl = document.getElementById("playlist-list");
  const visualizerCanvas = document.getElementById("audio-visualizer");
  const vCtx = visualizerCanvas.getContext("2d");

  volumeSlider.value = SITE_CONFIG.SETTINGS.defaultVolume;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function initWebAudio() {
    if (audioCtx || !visualizerSupported) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      const source = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      dataArray = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      visualizerSupported = false;
    }
  }

  function drawIdleVisualizer() {
    const w = visualizerCanvas.width;
    const h = visualizerCanvas.height;
    vCtx.clearRect(0, 0, w, h);
    vCtx.fillStyle = "rgba(255, 255, 255, 0.16)";
    const bars = 24;
    const gap = 4;
    const barW = (w - gap * (bars - 1)) / bars;
    for (let i = 0; i < bars; i++) {
      vCtx.fillRect(i * (barW + gap), h - 3, barW, 3);
    }
  }

  function renderVisualizer() {
    if (!isPlaying) {
      drawIdleVisualizer();
      return;
    }

    const w = visualizerCanvas.width;
    const h = visualizerCanvas.height;
    vCtx.clearRect(0, 0, w, h);
    const bars = 24;
    const gap = 4;
    const barW = (w - gap * (bars - 1)) / bars;
    if (analyser && dataArray) {
      analyser.getByteFrequencyData(dataArray);
      for (let i = 0; i < bars; i++) {
        const val = dataArray[i] || 0;
        const barH = Math.max(3, (val / 255) * (h - 4));
        vCtx.fillStyle = "rgba(244, 244, 245, 0.85)";
        vCtx.fillRect(i * (barW + gap), h - barH, barW, barH);
      }
    } else {
      // Fallback nhẹ khi AudioContext bị hạn chế trên một số trình duyệt
      const now = performance.now() * 0.005;
      for (let i = 0; i < bars; i++) {
        const barH = Math.max(4, (Math.sin(now + i * 0.5) * 0.5 + 0.5) * (h * 0.65));
        vCtx.fillStyle = "rgba(244, 244, 245, 0.65)";
        vCtx.fillRect(i * (barW + gap), h - barH, barW, barH);
      }
    }

    visualizerRafId = requestAnimationFrame(renderVisualizer);
  }

  function syncPlayStateUI(playing) {
    isPlaying = playing;
    document.getElementById("mini-eq").classList.toggle("playing", playing);
    document.getElementById("icon-play-mini").classList.toggle("hidden", playing);
    document.getElementById("icon-pause-mini").classList.toggle("hidden", !playing);
    document.getElementById("icon-play-main").classList.toggle("hidden", playing);
    document.getElementById("icon-pause-main").classList.toggle("hidden", !playing);

    if (playing) {
      if (visualizerRafId) cancelAnimationFrame(visualizerRafId);
      renderVisualizer();
    } else {
      if (visualizerRafId) cancelAnimationFrame(visualizerRafId);
      drawIdleVisualizer();
    }
  }

  function renderPlaylist() {
    playlistListEl.innerHTML = playlist
      .map(
        (t, idx) => `
        <li class="playlist-item ${idx === currentTrackIdx ? "active" : ""}" data-index="${idx}" role="button" tabindex="0">
          <span>${String(idx + 1).padStart(2, "0")}. ${t.title}</span>
          <span class="mono">${t.symbol}</span>
        </li>`
      )
      .join("");

    playlistListEl.querySelectorAll(".playlist-item").forEach((li) => {
      const selectTrack = () => {
        loadTrack(Number(li.dataset.index), true);
      };
      li.addEventListener("click", selectTrack);
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTrack();
        }
      });
    });
  }
  function loadTrack(index, autoPlay = false) {
    currentTrackIdx = (index + playlist.length) % playlist.length;
    const track = playlist[currentTrackIdx];
    const numStr = String(currentTrackIdx + 1).padStart(2, "0");
    const totalStr = String(playlist.length).padStart(2, "0");

    errorBanner.classList.add("hidden");
    audio.src = track.src;
    seekSlider.value = 0;
    document.getElementById("time-current").textContent = "0:00";
    document.getElementById("time-duration").textContent = "0:00";

    document.getElementById("mini-track-title").textContent = track.title;
    document.getElementById("mini-track-sub").textContent = `${numStr}/${totalStr} • Click to expand`;
    document.getElementById("expanded-track-num").textContent = `TRACK ${numStr} / ${totalStr}`;
    document.getElementById("expanded-track-title").textContent = track.title;
    document.getElementById("expanded-track-artist").textContent = track.artist;
    document.getElementById("artwork-symbol").textContent = track.symbol;
    document.getElementById("artwork-code").textContent = track.code;

    renderPlaylist();

    if (autoPlay) {
      playAudio();
    } else {
      syncPlayStateUI(false);
    }
  }

  async function playAudio() {
    initWebAudio();
    if (audioCtx && audioCtx.state === "suspended") {
      await audioCtx.resume();
    }
    try {
      await audio.play();
      errorBanner.classList.add("hidden");
      syncPlayStateUI(true);
    } catch {
      syncPlayStateUI(false);
      errorBanner.classList.remove("hidden");
      showToast("Audio error: Unable to play track.", "error");
    }
  }

  function pauseAudio() {
    audio.pause();
    syncPlayStateUI(false);
  }

  function togglePlay() {
    if (isPlaying) pauseAudio();
    else playAudio();
  }

  function toggleMusicPanel(open) {
    const shouldOpen = typeof open === "boolean" ? open : expandedPanel.hasAttribute("hidden");
    if (shouldOpen) {
      expandedPanel.removeAttribute("hidden");
      expandPlayerBtn.setAttribute("aria-expanded", "true");
    } else {
      expandedPanel.setAttribute("hidden", "");
      expandPlayerBtn.setAttribute("aria-expanded", "false");
    }
  }

  expandPlayerBtn.addEventListener("click", () => toggleMusicPanel());
  collapsePlayerBtn.addEventListener("click", () => toggleMusicPanel(false));

  document.getElementById("mini-play-btn").addEventListener("click", togglePlay);
  document.getElementById("play-pause-main-btn").addEventListener("click", togglePlay);
  document.getElementById("mini-next-btn").addEventListener("click", () => loadTrack(currentTrackIdx + 1, true));
  document.getElementById("next-track-btn").addEventListener("click", () => loadTrack(currentTrackIdx + 1, true));
  document.getElementById("prev-track-btn").addEventListener("click", () => loadTrack(currentTrackIdx - 1, true));
  document.getElementById("retry-audio-btn").addEventListener("click", () => loadTrack(currentTrackIdx, true));

  volumeSlider.addEventListener("input", (e) => {
    audio.volume = Number(e.target.value);
  });

  seekSlider.addEventListener("input", (e) => {
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
    }
  });
  audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      seekSlider.value = (audio.currentTime / audio.duration) * 100;
      document.getElementById("time-current").textContent = formatTime(audio.currentTime);
      document.getElementById("time-duration").textContent = formatTime(audio.duration);
    }
  });

  audio.addEventListener("ended", () => {
    loadTrack(currentTrackIdx + 1, true);
  });

  audio.addEventListener("error", () => {
    syncPlayStateUI(false);
    errorBanner.classList.remove("hidden");
    showToast("Audio error: Track failed to load.", "error");
  });

  /* ========================================================================
     INITIALIZE APPLICATION
     ======================================================================== */
  hydrateProfile();
  initParticles();
  drawIdleVisualizer();
  loadTrack(0, false);
  bootExperience();
});

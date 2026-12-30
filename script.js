/* ==========================================================================
   WeaveWAM Project Page — Interactive Charts, Video Sync & Drop-In Media
   ========================================================================== */

/**
 * DROP-IN VIDEO CONFIGURATION
 * --------------------------------------------------------------------------
 * To replace any keyframe filmstrip or poster card with a real MP4 rollout
 * video later, place the .mp4 file into assets/videos/rollouts/ and set its
 * path below (leave null to show the interactive keyframe / figure fallback).
 */
const DROP_IN_VIDEOS = {
  real_cube_stacking: "assets/videos/rollouts/real_cube_stacking.mp4",
  real_desk_organization: "assets/videos/rollouts/real_desk_organization.mp4",
  robotwin_demo_1: null,         // e.g. "assets/videos/rollouts/robotwin_demo_1.mp4"
  robotwin_demo_2: null,         // e.g. "assets/videos/rollouts/robotwin_demo_2.mp4"
  robodojo_demo_1: null,         // e.g. "assets/videos/rollouts/robodojo_demo_1.mp4"
  robodojo_demo_2: null          // e.g. "assets/videos/rollouts/robodojo_demo_2.mp4"
};

/* ---------- Table 4: RoboTwin 2.0 Leaderboard Data ---------- */
const ROBOTWIN_LEADERBOARD = [
  { name: "WeaveWAM (Ours)", fam: "WAM", clean: 96.68, rand: 96.06, overall: 96.37, ours: true },
  { name: "WorldBridge", fam: "WAM", clean: 96.16, rand: 96.30, overall: 96.23 },
  { name: "Kairos", fam: "WAM", clean: 96.90, rand: 95.20, overall: 96.05 },
  { name: "Motubrain", fam: "WAM", clean: 95.80, rand: 96.08, overall: 95.94 },
  { name: "Long-WAM (IDM)", fam: "WAM", clean: 94.70, rand: 94.20, overall: 94.45 },
  { name: "Qwen-RobotManip", fam: "VLA", clean: 93.70, rand: 94.00, overall: 93.85 },
  { name: "LingBot-VA 2.0", fam: "WAM", clean: 93.80, rand: 93.40, overall: 93.60 },
  { name: "OpenWAM-α", fam: "WAM", clean: 93.74, rand: 93.46, overall: 93.60 },
  { name: "InternVLA-A1.5", fam: "VLA", clean: 93.30, rand: 93.00, overall: 93.15 },
  { name: "AHA-WAM", fam: "WAM", clean: 93.40, rand: 92.20, overall: 92.80 },
  { name: "LingBot-VA", fam: "WAM", clean: 92.93, rand: 91.55, overall: 92.24 },
  { name: "WAM4D", fam: "WAM", clean: 93.82, rand: 89.86, overall: 91.84 },
  { name: "Fast-WAM", fam: "WAM", clean: 91.88, rand: 91.78, overall: 91.83 },
  { name: "4D-WAM", fam: "WAM", clean: 91.92, rand: 90.76, overall: 91.34 },
  { name: "ACE-Ego-0", fam: "VLA", clean: 91.12, rand: 90.62, overall: 90.87 },
  { name: "Hy-Embodied-0.5-VLA", fam: "VLA", clean: 90.90, rand: 90.10, overall: 90.50 },
  { name: "Being-H0.7", fam: "WAM", clean: 90.20, rand: 89.60, overall: 89.90 },
  { name: "JoyAI-RA 0.1", fam: "VLA", clean: 90.48, rand: 89.28, overall: 89.88 },
  { name: "Motus", fam: "WAM", clean: 88.66, rand: 87.02, overall: 87.84 },
  { name: "ABot-M0", fam: "VLA", clean: 86.06, rand: 85.08, overall: 85.57 },
  { name: "π₀.₅", fam: "VLA", clean: 82.74, rand: 76.76, overall: 79.75 },
  { name: "X-VLA", fam: "VLA", clean: 72.80, rand: 72.84, overall: 72.82 },
  { name: "π₀", fam: "VLA", clean: 65.92, rand: 58.40, overall: 62.16 }
];

/* ---------- Appendix Tables 13 & 14: All 50 RoboTwin Tasks (WeaveWAM) ---------- */
const ROBOTWIN_50_TASKS = [
  { t: "Adjust Bottle", c: 100, r: 100 }, { t: "Beat Block Hammer", c: 100, r: 100 },
  { t: "Blocks Ranking RGB", c: 97, r: 100 }, { t: "Blocks Ranking Size", c: 100, r: 100 },
  { t: "Click Alarmclock", c: 100, r: 99 }, { t: "Click Bell", c: 100, r: 100 },
  { t: "Dump Bin Bigbin", c: 93, r: 97 }, { t: "Grab Roller", c: 100, r: 100 },
  { t: "Handover Block", c: 98, r: 96 }, { t: "Handover Mic", c: 99, r: 100 },
  { t: "Hanging Mug", c: 77, r: 56 }, { t: "Lift Pot", c: 100, r: 100 },
  { t: "Move Can Pot", c: 100, r: 96 }, { t: "Move Pillbottle Pad", c: 100, r: 100 },
  { t: "Move Playingcard Away", c: 100, r: 100 }, { t: "Move Stapler Pad", c: 94, r: 84 },
  { t: "Open Laptop", c: 99, r: 100 }, { t: "Open Microwave", c: 99, r: 98 },
  { t: "Pick Diverse Bottles", c: 96, r: 95 }, { t: "Pick Dual Bottles", c: 100, r: 100 },
  { t: "Place A2B Left", c: 99, r: 98 }, { t: "Place A2B Right", c: 100, r: 98 },
  { t: "Place Bread Basket", c: 98, r: 100 }, { t: "Place Bread Skillet", c: 97, r: 93 },
  { t: "Place Burger Fries", c: 100, r: 98 }, { t: "Place Can Basket", c: 97, r: 92 },
  { t: "Place Cans Plasticbox", c: 100, r: 100 }, { t: "Place Container Plate", c: 100, r: 99 },
  { t: "Place Dual Shoes", c: 97, r: 99 }, { t: "Place Empty Cup", c: 100, r: 100 },
  { t: "Place Fan", c: 98, r: 97 }, { t: "Place Mouse Pad", c: 100, r: 99 },
  { t: "Place Object Basket", c: 84, r: 88 }, { t: "Place Object Scale", c: 96, r: 100 },
  { t: "Place Object Stand", c: 98, r: 99 }, { t: "Place Phone Stand", c: 95, r: 98 },
  { t: "Place Shoe", c: 100, r: 100 }, { t: "Press Stapler", c: 99, r: 100 },
  { t: "Put Bottles Dustbin", c: 90, r: 94 }, { t: "Put Object Cabinet", c: 81, r: 79 },
  { t: "Rotate QRCode", c: 96, r: 99 }, { t: "Scan Object", c: 93, r: 94 },
  { t: "Shake Bottle", c: 100, r: 100 }, { t: "Shake Bottle Horizontally", c: 99, r: 99 },
  { t: "Stack Blocks Three", c: 99, r: 99 }, { t: "Stack Blocks Two", c: 100, r: 100 },
  { t: "Stack Bowls Three", c: 86, r: 90 }, { t: "Stack Bowls Two", c: 98, r: 96 },
  { t: "Stamp Seal", c: 100, r: 100 }, { t: "Turn Switch", c: 82, r: 74 }
];

/* ---------- Real-World Interactive Keyframe Rollouts (Figure 11) ---------- */
const REAL_ROLLOUTS = {
  cube: {
    key: "real_cube_stacking",
    title: "Ordered Cube Stacking (90.0% SR / 97.5% PSR)",
    caption: "Autonomous rollout under W4A16 NVFP4 (10-NFE) on one RTX 5090 (4x speed). Left: live Head, Left Wrist, and Right Wrist views as the right arm stacks blue, yellow, red, and green cubes in order. Right: WeaveWAM's predicted visual goal refreshed every 7 blocks.",
    frames: [
      { img: "assets/frames/robot00.jpg", label: "1. Start" },
      { img: "assets/frames/robot01.jpg", label: "2. Yellow on blue" },
      { img: "assets/frames/robot02.jpg", label: "3. Add red" },
      { img: "assets/frames/robot03.jpg", label: "4. Add green" },
      { img: "assets/frames/robot04.jpg", label: "5. Release" }
    ]
  },
  desk: {
    key: "real_desk_organization",
    title: "Desk Organization (80.0% SR / 96.7% PSR)",
    caption: "Autonomous rollout under W4A16 NVFP4 (10-NFE) on one RTX 5090 (3x speed). Left: live three-view observations as the dual arms place the napkin pack, plush toy, black tape, and yellow cube into the box while reorienting and inserting the slender pen into its holder. Right: WeaveWAM's predicted visual goal refreshed every 7 blocks.",
    frames: [
      { img: "assets/frames/robot05.jpg", label: "1. Start" },
      { img: "assets/frames/robot06.jpg", label: "2. Grasp cube" },
      { img: "assets/frames/robot07.jpg", label: "3. Box cube" },
      { img: "assets/frames/robot08.jpg", label: "4. Lift napkins" },
      { img: "assets/frames/robot09.jpg", label: "5. Box napkins" },
      { img: "assets/frames/robot10.jpg", label: "6. Grasp toy" },
      { img: "assets/frames/robot11.jpg", label: "7. Box toy" },
      { img: "assets/frames/robot12.jpg", label: "8. Grasp tape" },
      { img: "assets/frames/robot13.jpg", label: "9. Box tape" },
      { img: "assets/frames/robot14.jpg", label: "10. Grasp pen" },
      { img: "assets/frames/robot15.jpg", label: "11. Lift pen" },
      { img: "assets/frames/robot16.jpg", label: "12. Rotate upright" },
      { img: "assets/frames/robot17.jpg", label: "13. Align" },
      { img: "assets/frames/robot18.jpg", label: "14. Lower" },
      { img: "assets/frames/robot19.jpg", label: "15. Release" }
    ]
  }
};

/* ---------- Tab Groups ---------- */
function initTabs() {
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = group.querySelectorAll("[data-tab-target]");
    const panels = group.querySelectorAll("[data-tab-panel]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab-target");
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((p) => {
          const active = p.getAttribute("data-tab-panel") === target;
          p.classList.toggle("is-active", active);
          if (active) {
            // Load and re-sync any videos inside the newly revealed panel
            p.querySelectorAll("video").forEach((v) => {
              if (v.readyState === 0) v.load();
              v.currentTime = 0;
              v.play().catch(() => {});
            });
          } else {
            p.querySelectorAll("video").forEach((v) => v.pause());
          }
        });
      });
    });
  });
}

/* ---------- Hero Real-Robot Dual-View + Goal Showcase ---------- */
function initHeroRealDemo() {
  const video = document.getElementById("hero-real-video");
  const stage = document.getElementById("hero-video-stage");
  const caption = document.getElementById("hero-demo-caption");
  const speedBadge = document.getElementById("hero-speed-badge");
  const taskBtns = document.querySelectorAll("[data-hero-task]");
  const viewBtns = document.querySelectorAll("[data-hero-view]");
  if (!video || !stage) return;

  const HERO_TASKS = {
    cube: {
      src: DROP_IN_VIDEOS.real_cube_stacking,
      speed: "4× playback",
      caption:
        "<strong>One visual goal guides seven action chunks.</strong> Left: live three-view observations as the right arm stacks blue, yellow, red, and green cubes in order (30 Hz control). Right: predicted visual goal refreshed every 3.73 s."
    },
    desk: {
      src: DROP_IN_VIDEOS.real_desk_organization,
      speed: "3× playback",
      caption:
        "<strong>One visual goal guides seven action chunks.</strong> Left: live three-view observations as dual arms organize four items into the box and insert the pen (30 Hz control). Right: predicted visual goal refreshed every 3.73 s."
    }
  };

  taskBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-hero-task");
      const cfg = HERO_TASKS[key];
      if (!cfg) return;
      taskBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (video.getAttribute("src") !== cfg.src) {
        video.setAttribute("src", cfg.src);
        video.load();
      }
      video.currentTime = 0;
      video.play().catch(() => {});
      if (speedBadge) speedBadge.textContent = cfg.speed;
      if (caption) caption.innerHTML = cfg.caption;
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-hero-view");
      viewBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      stage.classList.remove("view-head", "view-goal");
      if (mode === "head") stage.classList.add("view-head");
      if (mode === "goal") stage.classList.add("view-goal");
    });
  });
}

/* ---------- Synchronized Video Controls (Active Panel Only) ---------- */
function initVideoToolbars() {
  function targetVideos(root) {
    const activePanel = root.querySelector(".tab-panel.is-active");
    return (activePanel || root).querySelectorAll("video");
  }

  document.querySelectorAll("[data-video-replay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = btn.getAttribute("data-video-replay");
      const root = document.querySelector(sel);
      if (!root) return;
      targetVideos(root).forEach((v) => {
        if (v.readyState === 0) v.load();
        v.currentTime = 0;
        v.play().catch(() => {});
      });
    });
  });

  document.querySelectorAll("[data-video-pause]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = btn.getAttribute("data-video-pause");
      const root = document.querySelector(sel);
      if (!root) return;
      targetVideos(root).forEach((v) => v.pause());
    });
  });

  // Click any ego card to re-sync its paired videos from t=0
  document.querySelectorAll(".ego-card").forEach((card) => {
    card.addEventListener("click", () => {
      card.querySelectorAll("video").forEach((v) => {
        v.currentTime = 0;
        v.play().catch(() => {});
      });
    });
  });
}

/* ---------- Interactive RoboTwin Leaderboard Chart ---------- */
function initRoboTwinLeaderboard() {
  const container = document.getElementById("rt-leaderboard-bars");
  const modeBtns = document.querySelectorAll("[data-rt-metric]");
  if (!container) return;

  let currentMetric = "overall";

  function render() {
    const sorted = [...ROBOTWIN_LEADERBOARD].sort((a, b) => b[currentMetric] - a[currentMetric]);
    const minVal = 55;
    container.innerHTML = sorted
      .map((row) => {
        const val = row[currentMetric];
        const pct = Math.max(4, ((val - minVal) / (100 - minVal)) * 100);
        const fillClass = row.ours ? "ours" : row.fam === "WAM" ? "wam" : "";
        return `
          <div class="bar-row ${row.ours ? "is-ours" : ""}">
            <div class="bar-label">
              <span>${row.name}</span>
              <span class="fam-tag ${row.fam === "WAM" ? "wam" : ""}">${row.fam}</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill ${fillClass}" style="width: ${pct.toFixed(1)}%"></div>
            </div>
            <div class="bar-val tabular">${val.toFixed(2)}%</div>
          </div>`;
      })
      .join("");
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMetric = btn.getAttribute("data-rt-metric");
      modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  render();
}

/* ---------- Interactive 50-Task RoboTwin Explorer ---------- */
function initRoboTwin50Tasks() {
  const grid = document.getElementById("rt-50-grid");
  const search = document.getElementById("rt-50-search");
  const filterBtns = document.querySelectorAll("[data-rt-filter]");
  const countEl = document.getElementById("rt-50-count");
  if (!grid) return;

  let filter = "all";
  let query = "";

  function normText(s) {
    return s.toLowerCase().replace(/[_\-\s]+/g, " ").trim();
  }

  function render() {
    const q = normText(query);
    const items = ROBOTWIN_50_TASKS.filter((item) => {
      if (q && !normText(item.t).includes(q)) return false;
      if (filter === "perfect") return item.c === 100 && item.r === 100;
      if (filter === "tight") return item.c < 90 || item.r < 90;
      return true;
    });
    if (countEl) countEl.textContent = `${items.length} / 50 tasks shown`;
    grid.innerHTML = items
      .map((item) => {
        const cls =
          item.c === 100 && item.r === 100
            ? "perfect"
            : item.c < 90 || item.r < 90
            ? "hard"
            : "";
        return `
          <div class="task-cell ${cls}" title="${item.t}: Clean ${item.c}%, Randomized ${item.r}%">
            <div class="task-cell-name">${item.t}</div>
            <div class="task-cell-scores tabular">
              <span>Clean <strong>${item.c}%</strong></span>
              <span>Rand <strong>${item.r}%</strong></span>
            </div>
          </div>`;
      })
      .join("");
  }

  if (search) {
    search.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      render();
    });
  }
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.getAttribute("data-rt-filter");
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  render();
}

/* ---------- Interactive Real-World Rollout Player (Auto-Upgrades to MP4) ---------- */
function initRealRolloutPlayer() {
  const stage = document.getElementById("real-rollout-stage");
  const thumbs = document.getElementById("real-rollout-thumbs");
  const caption = document.getElementById("real-rollout-caption");
  const playBtn = document.getElementById("real-rollout-play");
  const taskBtns = document.querySelectorAll("[data-real-task]");
  if (!stage || !thumbs) return;

  let currentTask = "cube";
  let frameIdx = 0;
  let timer = null;
  let playing = true;

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function renderFrame() {
    const cfg = REAL_ROLLOUTS[currentTask];
    const videoSrc = DROP_IN_VIDEOS[cfg.key];
    if (videoSrc) {
      stopTimer();
      stage.classList.add("is-video");
      stage.innerHTML = `<video src="${videoSrc}" autoplay loop muted playsinline controls></video>`;
      thumbs.style.display = "none";
      if (playBtn) playBtn.style.display = "none";
      if (caption) caption.textContent = cfg.caption;
      return;
    }

    stage.classList.remove("is-video");

    thumbs.style.display = "grid";
    if (playBtn) playBtn.style.display = "inline-block";
    const fr = cfg.frames[frameIdx % cfg.frames.length];
    stage.innerHTML = `
      <img src="${fr.img}" alt="${cfg.title} — ${fr.label}">
      <div class="rollout-overlay">
        <span class="rollout-pill">${cfg.title}</span>
        <span class="rollout-pill">${fr.label} (${frameIdx + 1}/${cfg.frames.length})</span>
      </div>`;
    thumbs.querySelectorAll(".thumb-btn").forEach((b, i) => {
      b.classList.toggle("is-active", i === frameIdx);
    });
    if (caption) caption.textContent = cfg.caption;
  }

  function buildThumbs() {
    const cfg = REAL_ROLLOUTS[currentTask];
    thumbs.innerHTML = cfg.frames
      .map(
        (fr, i) => `
        <button type="button" class="thumb-btn ${i === frameIdx ? "is-active" : ""}" data-frame-idx="${i}">
          <img src="${fr.img}" alt="${fr.label}" loading="lazy">
          <span>${fr.label}</span>
        </button>`
      )
      .join("");
    thumbs.querySelectorAll(".thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        frameIdx = Number(btn.getAttribute("data-frame-idx"));
        renderFrame();
      });
    });
  }

  function startTimer() {
    stopTimer();
    const cfg = REAL_ROLLOUTS[currentTask];
    if (DROP_IN_VIDEOS[cfg.key] || !playing) return;
    timer = setInterval(() => {
      frameIdx = (frameIdx + 1) % cfg.frames.length;
      renderFrame();
    }, 1150);
  }

  taskBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTask = btn.getAttribute("data-real-task");
      frameIdx = 0;
      taskBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      buildThumbs();
      renderFrame();
      startTimer();
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      playing = !playing;
      playBtn.textContent = playing ? "Pause Sequence" : "Play Sequence";
      if (playing) startTimer();
      else stopTimer();
    });
  }

  buildThumbs();
  renderFrame();
  startTimer();
}

/* ---------- Drop-In MP4 Upgrade for Simulation Showcase Slots ---------- */
function initDropInSimSlots() {
  document.querySelectorAll("[data-dropin-slot]").forEach((slot) => {
    const key = slot.getAttribute("data-dropin-slot");
    const src = DROP_IN_VIDEOS[key];
    if (!src) return;
    slot.innerHTML = `<video src="${src}" autoplay loop muted playsinline controls></video>`;
  });
}

/* ---------- Lightbox Modal for Full-Res Paper Figures ---------- */
function initLightbox() {
  const modal = document.getElementById("fig-lightbox");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-cap");
  const closeBtn = document.getElementById("lightbox-close");
  if (!modal || !img) return;

  let lastTrigger = null;

  function open(src, alt, captionText, trigger) {
    lastTrigger = trigger || null;
    img.src = src;
    img.alt = alt || "";
    if (cap) cap.textContent = captionText || alt || "";
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll(".figure-zoom-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pic = btn.querySelector("img");
      const fig = btn.closest("figure");
      const fc = fig ? fig.querySelector("figcaption") : null;
      if (pic) open(pic.src, pic.alt, fc ? fc.textContent.trim() : pic.alt, btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });
}

/* ---------- Copy BibTeX Button ---------- */
function initBibTeXCopy() {
  const btn = document.getElementById("copy-bibtex-btn");
  const pre = document.getElementById("bibtex-code");
  if (!btn || !pre) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent.trim());
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = "Copy BibTeX";
        btn.classList.remove("copied");
      }, 1800);
    } catch (_) {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(pre);
      sel.removeAllRanges();
      sel.addRange(range);
    }
  });
}

/* ---------- Active Section Highlight in Sticky Top Nav ---------- */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const targets = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
  );

  targets.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroRealDemo();
  initTabs();
  initVideoToolbars();
  initRoboTwinLeaderboard();
  initRoboTwin50Tasks();
  initRealRolloutPlayer();
  initDropInSimSlots();
  initLightbox();
  initBibTeXCopy();
  initScrollSpy();
});

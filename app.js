const FALLBACK_LOCALES = {
  id: {
    nav_home: "Home", nav_elec: "Elektronik", nav_ctrl: "Sistem Kontrol", nav_ong: "Oil & Gas", nav_travel: "Travel",
    back_home: "← Kembali ke Home", hero_title: "My Personal Journey",
    hero_desc: "Dokumentasi perjalanan karier, eksplorasi teknis, dan petualangan hidup di bidang Elektronik, Sistem Kontrol, Oil & Gas, serta Traveling.",
    view_more: "Lihat selengkapnya →", footer_text: "© 2026 Personal Journey. Dibuat untuk web & mobile.",
    card_elec_title: "Elektronik", card_elec_desc: "Eksplorasi rangkaian, mikrokontroler, sensor, dan perakitan perangkat keras.",
    card_ctrl_title: "Sistem Kontrol", card_ctrl_desc: "Otomasi industri, PLC, SCADA, PID tuning, dan instrumentasi proses.",
    card_ong_title: "Oil & Gas (ONG)", card_ong_desc: "Pengalaman lapangan, keselamatan kerja, dan operasi di industri energi.",
    card_travel_title: "Travel", card_travel_desc: "Catatan perjalanan, destinasi favorit, dan cerita dari berbagai tempat.",
    elec_subtitle: "Perjalanan di dunia elektronika, rangkaian, dan perangkat keras.",
    elec_t1_tag: "Tahap 1", elec_t1_title: "Dasar Rangkaian & Komponen", elec_t1_desc: "Memahami resistor, kapasitor, transistor, dan pembacaan skematik PCB.",
    elec_t2_tag: "Tahap 2", elec_t2_title: "Mikrokontroler & Sensor", elec_t2_desc: "Membangun prototipe menggunakan Arduino/ESP32 serta integrasi berbagai sensor.",
    ctrl_subtitle: "Otomasi industri, PLC, SCADA, dan instrumentasi proses.",
    ctrl_t1_tag: "Tahap 1", ctrl_t1_title: "PLC & Ladder Diagram", ctrl_t1_desc: "Perancangan logika kontrol otomatis untuk mesin dan lini produksi.",
    ctrl_t2_tag: "Tahap 2", ctrl_t2_title: "PID Control & SCADA", ctrl_t2_desc: "Monitoring real-time dan penyesuaian parameter kendali agar proses stabil.",
    ong_subtitle: "Pengalaman lapangan, keselamatan kerja (HSE), dan sistem energi.",
    ong_t1_tag: "Pengalaman", ong_t1_title: "Field Operations & Maintenance", ong_t1_desc: "Pemeliharaan instrumen lapangan, kalibrasi sensor tekanan/suhu, dan kepatuhan keselamatan.",
    ong_t2_tag: "Standar", ong_t2_title: "Safety & Reliability", ong_t2_desc: "Penerapan prosedur kerja aman di area berbahaya dan keandalan sistem operasi.",
    travel_subtitle: "Jejak langkah, cerita perjalanan, dan destinasi yang pernah dikunjungi.",
    travel_t1_tag: "Destinasi", travel_t1_title: "Eksplorasi Nusantara", travel_t1_desc: "Menikmati keindahan alam, budaya lokal, dan kuliner dari berbagai daerah.",
    travel_t2_tag: "Catatan", travel_t2_title: "Jurnal Perjalanan", travel_t2_desc: "Kumpulan momen, rekomendasi tempat, dan refleksi di setiap perjalanan."
  },
  en: {
    nav_home: "Home", nav_elec: "Electronic", nav_ctrl: "Control System", nav_ong: "Oil & Gas", nav_travel: "Travel",
    back_home: "← Back to Home", hero_title: "My Personal Journey",
    hero_desc: "Documentation of my career path, technical exploration, and life adventures in Electronics, Control Systems, Oil & Gas, and Travel.",
    view_more: "Learn more →", footer_text: "© 2026 Personal Journey. Built for web & mobile.",
    card_elec_title: "Electronic", card_elec_desc: "Exploring circuits, microcontrollers, sensors, and hardware assembly.",
    card_ctrl_title: "Control System", card_ctrl_desc: "Industrial automation, PLC, SCADA, PID tuning, and process instrumentation.",
    card_ong_title: "Oil & Gas (ONG)", card_ong_desc: "Field experience, workplace safety, and operations in the energy industry.",
    card_travel_title: "Travel", card_travel_desc: "Travel logs, favorite destinations, and stories from around the world.",
    elec_subtitle: "A journey through electronics, circuits, and hardware.",
    elec_t1_tag: "Phase 1", elec_t1_title: "Circuit & Component Basics", elec_t1_desc: "Understanding resistors, capacitors, transistors, and reading PCB schematics.",
    elec_t2_tag: "Phase 2", elec_t2_title: "Microcontrollers & Sensors", elec_t2_desc: "Building prototypes using Arduino/ESP32 and integrating various sensors.",
    ctrl_subtitle: "Industrial automation, PLC, SCADA, and process instrumentation.",
    ctrl_t1_tag: "Phase 1", ctrl_t1_title: "PLC & Ladder Diagram", ctrl_t1_desc: "Designing automated control logic for machines and production lines.",
    ctrl_t2_tag: "Phase 2", ctrl_t2_title: "PID Control & SCADA", ctrl_t2_desc: "Real-time monitoring and tuning control parameters for stable processes.",
    ong_subtitle: "Field experience, HSE safety, and energy systems.",
    ong_t1_tag: "Experience", ong_t1_title: "Field Operations & Maintenance", ong_t1_desc: "Maintaining field instruments, calibrating pressure/temperature sensors, and safety compliance.",
    ong_t2_tag: "Standard", ong_t2_title: "Safety & Reliability", ong_t2_desc: "Applying safe work procedures in hazardous areas and ensuring operational reliability.",
    travel_subtitle: "Footsteps, travel stories, and destinations visited.",
    travel_t1_tag: "Destination", travel_t1_title: "Archipelago Exploration", travel_t1_desc: "Enjoying natural beauty, local culture, and culinary experiences across regions.",
    travel_t2_tag: "Notes", travel_t2_title: "Travel Journal", travel_t2_desc: "A collection of moments, recommended places, and reflections from every trip."
  },
  ja: {
    nav_home: "ホーム", nav_elec: "電子工学", nav_ctrl: "制御システム", nav_ong: "石油・ガス", nav_travel: "旅行",
    back_home: "← ホームに戻る", hero_title: "My Personal Journey",
    hero_desc: "電子工学、制御システム、石油・ガス、そして旅行におけるキャリア、技術探求、人生の記録。",
    view_more: "詳しく見る →", footer_text: "© 2026 Personal Journey. Web・モバイル対応。",
    card_elec_title: "電子工学", card_elec_desc: "回路設計、マイコン、センサー、ハードウェア組み立ての探求。",
    card_ctrl_title: "制御システム", card_ctrl_desc: "産業オートメーション、PLC、SCADA、PID制御、プロセス計装。",
    card_ong_title: "石油・ガス (ONG)", card_ong_desc: "エネルギー産業における現場経験、安全管理、および運転業務。",
    card_travel_title: "旅行", card_travel_desc: "旅の記録、お気に入りの目的地、各地でのストーリー。",
    elec_subtitle: "電子回路とハードウェアの世界を巡る旅。",
    elec_t1_tag: "ステップ 1", elec_t1_title: "回路と部品の基礎", elec_t1_desc: "抵抗、コンデンサ、トランジスタの理解とPCB回路図の読解。",
    elec_t2_tag: "ステップ 2", elec_t2_title: "マイコンとセンサー", elec_t2_desc: "Arduino/ESP32を使った試作と各種センサーの統合。",
    ctrl_subtitle: "産業オートメーション、PLC、SCADA、プロセス計装。",
    ctrl_t1_tag: "ステップ 1", ctrl_t1_title: "PLC・ラダー図", ctrl_t1_desc: "機械および生産ライン向けの自動制御ロジックの設計。",
    ctrl_t2_tag: "ステップ 2", ctrl_t2_title: "PID制御・SCADA", ctrl_t2_desc: "リアルタイム監視と安定したプロセスのための制御パラメータ調整。",
    ong_subtitle: "現場経験、安全衛生（HSE）、エネルギーシステム。",
    ong_t1_tag: "経験", ong_t1_title: "フィールド運転・保守", ong_t1_desc: "現場計器の保守、圧力・温度センサーの校正、および安全基準の遵守。",
    ong_t2_tag: "基準", ong_t2_title: "安全性と信頼性", ong_t2_desc: "危険場所での安全作業手順の適用と運転システムの信頼性確保。",
    travel_subtitle: "旅の足跡、ストーリー、訪れた目的地の記録。",
    travel_t1_tag: "目的地", travel_t1_title: "各地の探索", travel_t1_desc: "自然の美しさ、現地の文化、各地域のグルメを楽しむ旅。",
    travel_t2_tag: "メモ", travel_t2_title: "トラベルジャーナル", travel_t2_desc: "思い出の瞬間、おすすめスポット、旅ごとの振り返り。"
  }
};

let activeTranslations = FALLBACK_LOCALES;

function applyTheme(theme) {
  const safeTheme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", safeTheme);
  try { localStorage.setItem("pj-theme", safeTheme); } catch (_) {}
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = safeTheme === "light" ? "🌙" : "☀️";
}

function applyLanguage(lang) {
  const safeLang = activeTranslations[lang] ? lang : "id";
  document.documentElement.lang = safeLang;
  try { localStorage.setItem("pj-lang", safeLang); } catch (_) {}

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (activeTranslations[safeLang][key]) {
      el.textContent = activeTranslations[safeLang][key];
    }
  });

  const sel = document.getElementById("langSelect");
  if (sel) sel.value = safeLang;
}

async function loadLocalesJson() {
  const path = window.location.pathname;
  const prefix = path.includes("/pages/electronic/")| path.includes("/pages/utility/")
    ? "../../"
    : path.includes("/pages/")
      ? "../"
      : "";
  try {
    const res = await fetch(`${prefix}locales.json`, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data && data.id && data.en && data.ja) {
      activeTranslations = data;
    }
  } catch (_) {
    activeTranslations = FALLBACK_LOCALES;
  }
}

function initDynamicWallpaper() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const mode = canvas.getAttribute("data-wallpaper") || "default";
  let width = 360;
  let height = 640;
  let t = 0;

  // Data khusus mode default (nodes + wave)
  let particles = [];
  // Data khusus mode electronic (PCB traces + signal pulses)
  let traces = [];
  let pulses = [];

  function buildElectronicTraces() {
    const step = width < 768 ? 44 : 56;
    const cols = Math.ceil(width / step);
    const rows = Math.ceil(height / step);
    const count = width < 768 ? 14 : 26;

    traces = Array.from({ length: count }, () => {
      let cx = Math.floor(Math.random() * cols) * step;
      let cy = Math.floor(Math.random() * rows) * step;
      const pts = [{ x: cx, y: cy }];
      const segments = 3 + Math.floor(Math.random() * 3);
      let dir = Math.floor(Math.random() * 4); // 0: kanan, 1: bawah, 2: kiri, 3: atas

      for (let s = 0; s < segments; s++) {
        const len = (1 + Math.floor(Math.random() * 2)) * step;
        if (dir === 0) cx += len;
        if (dir === 1) cy += len;
        if (dir === 2) cx -= len;
        if (dir === 3) cy -= len;
        pts.push({ x: cx, y: cy });
        dir = (dir + (Math.random() > 0.5 ? 1 : 3)) % 4;
      }

      return { pts };
    });

    pulses = traces.map((tr, idx) => ({
      traceIndex: idx,
      progress: Math.random(),
      speed: 0.004 + Math.random() * 0.006,
      radius: 2.6 + Math.random() * 1.4
    }));
  }

  function resize() {
    width = Math.max(window.innerWidth || document.documentElement.clientWidth || 360, 320);
    height = Math.max(window.innerHeight || document.documentElement.clientHeight || 640, 480);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (mode === "electronic") {
      buildElectronicTraces();
    } else {
      const count = width < 768 ? 30 : 60;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: Math.random() * 2 + 1.4
      }));
    }
  }

  function pointOnTrace(pts, progress) {
    const segCount = pts.length - 1;
    const scaled = progress * segCount;
    const i = Math.min(Math.floor(scaled), segCount - 1);
    const localT = scaled - i;
    const a = pts[i];
    const b = pts[i + 1];
    return {
      x: a.x + (b.x - a.x) * localT,
      y: a.y + (b.y - a.y) * localT
    };
  }

  function drawElectronic(lineRgb, dotColor) {
    // Jalur PCB & via pad
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const tr of traces) {
      ctx.beginPath();
      tr.pts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = `rgba(${lineRgb}, 0.22)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Pad di ujung awal & akhir
      const start = tr.pts[0];
      const end = tr.pts[tr.pts.length - 1];
      for (const pad of [start, end]) {
        ctx.beginPath();
        ctx.arc(pad.x, pad.y, 3.3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${lineRgb}, 0.45)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    // Pulsa sinyal yang melaju sepanjang jalur
    for (const pulse of pulses) {
      pulse.progress += pulse.speed;
      if (pulse.progress >= 1) pulse.progress = 0;

      const tr = traces[pulse.traceIndex];
      if (!tr) continue;
      const pos = pointOnTrace(tr.pts, pulse.progress);

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pulse.radius * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${lineRgb}, 0.16)`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pulse.radius, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();
    }
  }

  function drawUtility(lineRgb, dotColor) {
    const gap = width < 768 ? 36 : 48;
    ctx.strokeStyle = `rgba(${lineRgb}, 0.11)`;
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += gap) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gap) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const scanY = ((t * 42) % (height + 120)) - 60;
    const grad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
    grad.addColorStop(0, "rgba(56, 189, 248, 0)");
    grad.addColorStop(0.5, dotColor);
    grad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, scanY - 24, width, 48);
  }

  function drawDefault(lineRgb, dotColor) {
    ctx.beginPath();
    for (let x = 0; x <= width; x += 16) {
      const y = height * 0.5 + Math.sin(x * 0.008 + t) * 28 + Math.cos(x * 0.016 - t * 0.7) * 12;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${lineRgb}, 0.25)`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const maxDist = width < 768 ? 110 : 150;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / maxDist) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function draw() {
    t += 0.02;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const lineRgb = isLight ? "2, 132, 199" : "56, 189, 248";
    const dotColor = isLight ? "rgba(2, 132, 199, 0.85)" : "rgba(56, 189, 248, 0.95)";

    ctx.clearRect(0, 0, width, height);
    if (mode === "electronic") drawElectronic(lineRgb, dotColor);
    else if (mode === "utility") drawUtility(lineRgb, dotColor);
    else drawDefault(lineRgb, dotColor);

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

document.addEventListener("DOMContentLoaded", async () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
    });
  }

  let savedTheme = "dark";
  let savedLang = "id";
  try {
    savedTheme = localStorage.getItem("pj-theme") || "dark";
    savedLang = localStorage.getItem("pj-lang") || "id";
  } catch (_) {}

  applyTheme(savedTheme);
  await loadLocalesJson();
  applyLanguage(savedLang);

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => applyLanguage(e.target.value));
  }

  initDynamicWallpaper();
});
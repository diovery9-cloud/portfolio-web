// ==========================================
// 1. KONFIGURASI SUPABASE
// ==========================================
const SUPABASE_URL = "https://nqtccwdsozoioyxavugo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_foNnefAVdVu09AXldLSzgA_SXmOIT1D";

const supabaseClient =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// ==========================================
// 2. FUTURISTIC PRELOADER CONTROLLER (FAST & SMOOTH)
// ==========================================
(function initFuturisticLoader() {
  const preloader = document.getElementById("preloader");
  const barFill = document.getElementById("loaderBarFill");
  const percentEl = document.getElementById("loaderPercent");
  const statusEl = document.getElementById("loaderStatus");
  if (!preloader) return;

  window.__PRELOADER_ACTIVE = true;
  document.body.style.overflow = "hidden";

  const duration = 1900; // Cepat, mulus, tetap sempat dinikmati
  const startTime = performance.now();
  const statusSteps = [
    { at: 0, text: "INITIALIZING INTERFACE..." },
    { at: 35, text: "LOADING CREATIVE ASSETS..." },
    { at: 70, text: "SYNCING PORTFOLIO DATA..." },
    { at: 95, text: "SYSTEM READY" }
  ];

  let lastPct = -1;

  function tick(now) {
    const raw = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - raw, 2.2);
    const pct = Math.round(eased * 100);

    if (barFill) barFill.style.transform = `scaleX(${eased.toFixed(4)})`;

    if (pct !== lastPct) {
      lastPct = pct;
      if (percentEl) percentEl.textContent = `${String(pct).padStart(2, "0")}%`;
      if (statusEl) {
        for (let i = statusSteps.length - 1; i >= 0; i--) {
          if (pct >= statusSteps[i].at) {
            statusEl.textContent = statusSteps[i].text;
            break;
          }
        }
      }
    }

    if (raw < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        preloader.classList.add("is-done");
        document.body.style.overflow = "";
        window.__PRELOADER_ACTIVE = false;
        if (window.AOS) AOS.refresh();
      }, 250);
    }
  }

  requestAnimationFrame(tick);
})();

// ==========================================
// 3. ANIMATED DIAGONAL EMERALD GRID BACKGROUND
// ==========================================
(function initDiagonalGrid() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w, h, diag;
  let offset = 0;
  let time = 0;
  const gridSize = 58;
  const angle = (-16 * Math.PI) / 180; // Kemiringan grid -16 derajat

  const mouse = { x: null, y: null, smoothX: 0, smoothY: 0 };
  const pulses = [];

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    diag = Math.hypot(w, h);
    if (mouse.smoothX === 0) {
      mouse.smoothX = w / 2;
      mouse.smoothY = h / 2;
    }
  }
  resize();
  window.addEventListener("resize", resize);

  // Garis cahaya halus yang sesekali meluncur di sepanjang garis grid
  function spawnPulse() {
    if (pulses.length > 6) return;
    const cols = Math.floor(diag / gridSize);
    pulses.push({
      horizontal: Math.random() > 0.5,
      lineIndex: Math.floor((Math.random() - 0.5) * cols * 1.4),
      pos: -diag * 0.6,
      speed: Math.random() * 1.8 + 1.2,
      len: Math.random() * 110 + 70,
      alpha: Math.random() * 0.35 + 0.2
    });
  }
  setInterval(spawnPulse, 1400);

  function draw() {
    time += 0.008;
    offset = (offset + 0.22) % gridSize; // Kecepatan gerak grid yang halus

    // 1. Warna dasar gelap
    ctx.fillStyle = "#060b0d";
    ctx.fillRect(0, 0, w, h);

    // 2. Pendaran cahaya emerald/teal lembut (kanan-tengah & kiri-bawah) yang bernapas halus
    const pulseA = Math.sin(time) * 35;
    const pulseB = Math.cos(time * 0.8) * 35;

    const glowRight = ctx.createRadialGradient(
      w * 0.92 + pulseA, h * 0.38 + pulseB, 20,
      w * 0.92 + pulseA, h * 0.38 + pulseB, Math.max(w, h) * 0.62
    );
    glowRight.addColorStop(0, "rgba(20, 118, 112, 0.38)");
    glowRight.addColorStop(0.5, "rgba(13, 74, 72, 0.16)");
    glowRight.addColorStop(1, "rgba(6, 11, 13, 0)");
    ctx.fillStyle = glowRight;
    ctx.fillRect(0, 0, w, h);

    const glowLeft = ctx.createRadialGradient(
      w * 0.08 - pulseB, h * 0.88 - pulseA, 20,
      w * 0.08 - pulseB, h * 0.88 - pulseA, Math.max(w, h) * 0.58
    );
    glowLeft.addColorStop(0, "rgba(16, 112, 106, 0.42)");
    glowLeft.addColorStop(0.5, "rgba(11, 68, 66, 0.16)");
    glowLeft.addColorStop(1, "rgba(6, 11, 13, 0)");
    ctx.fillStyle = glowLeft;
    ctx.fillRect(0, 0, w, h);

    // 3. Spotlight halus mengikuti kursor (Desktop)
    if (mouse.x !== null && mouse.y !== null) {
      mouse.smoothX += (mouse.x - mouse.smoothX) * 0.08;
      mouse.smoothY += (mouse.y - mouse.smoothY) * 0.08;

      const cursorGlow = ctx.createRadialGradient(
        mouse.smoothX, mouse.smoothY, 0,
        mouse.smoothX, mouse.smoothY, 260
      );
      cursorGlow.addColorStop(0, "rgba(45, 212, 191, 0.14)");
      cursorGlow.addColorStop(1, "rgba(45, 212, 191, 0)");
      ctx.fillStyle = cursorGlow;
      ctx.fillRect(0, 0, w, h);
    }

    // 4. Grid miring yang bergerak mulus
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(angle);

    const half = diag * 0.75;
    const startX = -Math.ceil(half / gridSize) * gridSize + offset;
    const startY = -Math.ceil(half / gridSize) * gridSize + offset * 0.5;

    ctx.beginPath();
    ctx.strokeStyle = "rgba(153, 215, 210, 0.085)";
    ctx.lineWidth = 1;

    for (let x = startX; x <= half; x += gridSize) {
      ctx.moveTo(x, -half);
      ctx.lineTo(x, half);
    }
    for (let y = startY; y <= half; y += gridSize) {
      ctx.moveTo(-half, y);
      ctx.lineTo(half, y);
    }
    ctx.stroke();

    // 5. Efek cahaya meluncur tipis di sepanjang garis grid
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.pos += p.speed;

      if (p.horizontal) {
        const y = p.lineIndex * gridSize + offset * 0.5;
        const grad = ctx.createLinearGradient(p.pos - p.len, y, p.pos, y);
        grad.addColorStop(0, "rgba(94, 234, 212, 0)");
        grad.addColorStop(1, `rgba(94, 234, 212, ${p.alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p.pos - p.len, y);
        ctx.lineTo(p.pos, y);
        ctx.stroke();
      } else {
        const x = p.lineIndex * gridSize + offset;
        const grad = ctx.createLinearGradient(x, p.pos - p.len, x, p.pos);
        grad.addColorStop(0, "rgba(94, 234, 212, 0)");
        grad.addColorStop(1, `rgba(94, 234, 212, ${p.alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x, p.pos - p.len);
        ctx.lineTo(x, p.pos);
        ctx.stroke();
      }

      if (p.pos - p.len > half) pulses.splice(i, 1);
    }

    ctx.restore();
    requestAnimationFrame(draw);
  }
  draw();
})();


// ==========================================
// 4. AOS, SCROLL PROGRESS & ACTIVE NAVBAR
// ==========================================
AOS.init({ duration: 750, once: true, offset: 60 });

const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const top = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && max > 0) scrollProgress.style.width = `${(top / max) * 100}%`;

  sections.forEach((sec) => {
    const offset = sec.offsetTop - 160;
    const height = sec.offsetHeight;
    if (top >= offset && top < offset + height) {
      navLinks.forEach((l) => l.classList.remove("active"));
      const active = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (active) active.classList.add("active");
    }
  });
});

// ==========================================
// BACKGROUND MUSIC & SMART AUTOPLAY
// ==========================================
const soundBtn = document.getElementById("soundBtn");
const soundIcon = document.getElementById("soundIcon");
const bgMusic = document.getElementById("bgMusic");

if (soundBtn && soundIcon && bgMusic) {
  bgMusic.volume = 0.3; // Volume 30% (ubah 0.1 - 1.0 sesuai selera)
  let userMuted = false;

  const setIconState = (isPlaying) => {
    soundIcon.classList.toggle("fa-volume-high", isPlaying);
    soundIcon.classList.toggle("fa-volume-xmark", !isPlaying);
    soundBtn.classList.toggle("playing", isPlaying);
  };

  const tryPlayMusic = () => {
    if (userMuted) return;
    bgMusic
      .play()
      .then(() => {
        setIconState(true);
        // Hapus listener interaksi pertama setelah berhasil menyala
        window.removeEventListener("click", unlockAudio);
        window.removeEventListener("touchstart", unlockAudio);
        window.removeEventListener("keydown", unlockAudio);
      })
      .catch(() => {
        setIconState(false);
      });
  };

  const unlockAudio = (e) => {
    // Jangan dobel trigger jika klik pertama tepat di tombol volume
    if (soundBtn.contains(e.target)) return;
    tryPlayMusic();
  };

  // 1. Coba putar saat halaman selesai dimuat
  window.addEventListener("load", tryPlayMusic);

  // 2. Jika diblokir browser, otomatis menyala pada klik/sentuhan pertama
  window.addEventListener("click", unlockAudio, { passive: true });
  window.addEventListener("touchstart", unlockAudio, { passive: true });
  window.addEventListener("keydown", unlockAudio, { passive: true });

  // 3. Kontrol manual Play / Pause lewat tombol volume di Navbar
  soundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
      userMuted = false;
      bgMusic.play().then(() => setIconState(true));
    } else {
      userMuted = true;
      bgMusic.pause();
      setIconState(false);
    }
  });
}

// ==========================================
// 5. TYPING EFFECT
// ==========================================
const typingEl = document.getElementById("typingText");
let rIdx = 0, cIdx = 0, deleting = false;
function runTyping() {
  if (!typingEl) return;
  const word = PORTFOLIO_DATA.typingRoles[rIdx];
  typingEl.textContent = deleting ? word.substring(0, cIdx--) : word.substring(0, cIdx++);
  let delay = deleting ? 45 : 90;
  if (!deleting && cIdx === word.length + 1) { delay = 1600; deleting = true; }
  else if (deleting && cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % PORTFOLIO_DATA.typingRoles.length; delay = 350; }
  setTimeout(runTyping, delay);
}
runTyping();

// ==========================================
// SMOOTH 3D PHYSICS & PVC GLARE ID CARD
// ==========================================
const idCard = document.getElementById("idCard");
if (idCard) {
  const frontCard = idCard.querySelector(".id-card-front");
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let glareX = 50, glareY = 20, targetGop = 0.12, currentGop = 0.12;

  idCard.addEventListener("mousemove", (e) => {
    const rect = idCard.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    targetY = (px - 0.5) * 26;
    targetX = -(py - 0.5) * 24;
    glareX = px * 100;
    glareY = py * 100;
    targetGop = 0.45;
  });

  idCard.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
    glareX = 50;
    glareY = 20;
    targetGop = 0.12;
  });

  function animateCard() {
    // Faktor 0.08 membuat gerakan terasa lembut dan punya bobot
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    currentGop += (targetGop - currentGop) * 0.08;

    idCard.style.transform = `perspective(950px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;

    if (frontCard) {
      frontCard.style.setProperty("--gx", `${glareX}%`);
      frontCard.style.setProperty("--gy", `${glareY}%`);
      frontCard.style.setProperty("--gop", currentGop.toFixed(2));
    }

    requestAnimationFrame(animateCard);
  }
  animateCard();
}

const spiderBox = document.getElementById("spiderRevealBox");
const revealPhoto = document.getElementById("revealPhoto");
if (spiderBox && revealPhoto) {
  const updateReveal = (clientX, clientY) => {
    const rect = spiderBox.getBoundingClientRect();
    revealPhoto.style.setProperty("--x", `${clientX - rect.left}px`);
    revealPhoto.style.setProperty("--y", `${clientY - rect.top}px`);
    revealPhoto.style.setProperty("--r", "105px");
  };

  // Mouse (Desktop)
  spiderBox.addEventListener("mousemove", (e) => updateReveal(e.clientX, e.clientY));
  spiderBox.addEventListener("mouseleave", () => revealPhoto.style.setProperty("--r", "0px"));

  // Touch (Mobile)
  spiderBox.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    updateReveal(t.clientX, t.clientY);
  }, { passive: true });

  spiderBox.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    updateReveal(t.clientX, t.clientY);
  }, { passive: true });

  spiderBox.addEventListener("touchend", () => {
    revealPhoto.style.setProperty("--r", "0px");
  });
}

// ==========================================
// 7. RENDER DATA PORTFOLIO
// ==========================================
document.getElementById("statProjects").textContent = PORTFOLIO_DATA.projects.length;
document.getElementById("statCertificates").textContent = PORTFOLIO_DATA.certificates.length;
document.getElementById("statAchievements").textContent = PORTFOLIO_DATA.achievements.length;

document.getElementById("educationList").innerHTML = PORTFOLIO_DATA.education
  .map((item) => `<div class="timeline-item"><h5>${item.school}</h5><span>${item.major}</span><span>${item.period}</span></div>`)
  .join("");

document.getElementById("experienceList").innerHTML = PORTFOLIO_DATA.experience
  .map((item) => `<div class="timeline-item"><h5>${item.place}</h5><span>${item.role}</span><span>${item.period}</span></div>`)
  .join("");

function renderCards(id, items, withBtn = false) {
  document.getElementById(id).innerHTML = items
    .map((item, i) => `
      <article class="project-card">
        <img src="${item.image}" alt="${item.title}" class="project-thumb" loading="lazy" />
        <div class="project-body">
          <h3>${item.title}</h3>
          <div class="tag-row">${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <p>${item.desc}</p>
          ${withBtn ? `<button class="btn btn-dark btn-sm" onclick="openProjectModal(${i})">Details <i class="fa-solid fa-arrow-up-right-from-square"></i></button>` : ""}
        </div>
      </article>`)
    .join("");
}

// Certificates & Achievements tetap dari data.js
renderCards("certificatesGrid", PORTFOLIO_DATA.certificates, false);
renderCards("achievementsGrid", PORTFOLIO_DATA.achievements, false);

// Projects dinamis dari Supabase (fallback ke data.js jika tabel kosong)
let ALL_PROJECTS = PORTFOLIO_DATA.projects;

async function loadProjects() {
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      ALL_PROJECTS = data.map((p) => ({
        title: p.title,
        category: p.category || "Web Dev",
        desc: p.description,
        image: p.image_url,
        tags: Array.isArray(p.tags) ? p.tags : [],
        demoUrl: p.demo_url || "#",
        repoUrl: p.repo_url || "#"
      }));
    }
  }

  document.getElementById("statProjects").textContent = ALL_PROJECTS.length;
  renderFilteredProjects("All");
}

function renderFilteredProjects(category) {
  const filtered =
    category === "All"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === category);

  if (!filtered.length) {
    document.getElementById("projectsGrid").innerHTML =
      `<p style="grid-column:1/-1;text-align:center;color:#94a3b8;">Belum ada proyek di kategori ini.</p>`;
    return;
  }

  document.getElementById("projectsGrid").innerHTML = filtered
    .map((item) => {
      const realIndex = ALL_PROJECTS.indexOf(item);
      return `
      <article class="project-card">
        <img src="${item.image}" alt="${item.title}" class="project-thumb" loading="lazy" />
        <div class="project-body">
          <h3>${item.title}</h3>
          <div class="tag-row">
            <span class="tag">${item.category || "Project"}</span>
            ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <p>${item.desc}</p>
          <button class="btn btn-dark btn-sm" onclick="openProjectModal(${realIndex})">
            Details <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </button>
        </div>
      </article>`;
    })
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderFilteredProjects(btn.dataset.filter);
  });
});

loadProjects();



document.getElementById("techGrid").innerHTML = PORTFOLIO_DATA.techStack
  .map((t) => `
    <div class="tech-item">
      <div class="tech-icon-wrap" style="background: ${t.bg || 'transparent'}; color: ${t.color || '#60a5fa'}; border-color: ${t.badge ? t.color : 'transparent'};">
        ${t.badge ? `<span class="skill-badge-txt">${t.badge}</span>` : `<i class="${t.icon}"></i>`}
      </div>
      <span>${t.name}</span>
    </div>`)
  .join("");

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Modal Detail Proyek
const modal = document.getElementById("projectModal");
window.openProjectModal = (i) => {
  const p = ALL_PROJECTS[i];
  if (!p) return;
  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
  document.getElementById("modalDemo").href = p.demoUrl;
  document.getElementById("modalRepo").href = p.repoUrl;
  modal.classList.add("open");
};
document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

// ==========================================
// 8. FORM KONTAK & KOMENTAR REALTIME SUPABASE
// ==========================================
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (supabaseClient) {
    const { error } = await supabaseClient.from("messages").insert([{ name, email, message }]);
    if (error) return Swal.fire("Gagal", error.message, "error");
  }
  Swal.fire({ icon: "success", title: "Pesan Terkirim!", text: `Terima kasih ${name}, pesanmu sudah masuk.`, background: "#0b1120", color: "#fff" });
  e.target.reset();
});

const commentForm = document.getElementById("commentForm");
const commentsList = document.getElementById("commentsList");
const commentCount = document.getElementById("commentCount");
const avatarInput = document.getElementById("commentAvatar");
const fileNamePreview = document.getElementById("fileNamePreview");
const realtimeStatus = document.getElementById("realtimeStatus");

avatarInput.addEventListener("change", () => {
  const f = avatarInput.files[0];
  if (!f) return (fileNamePreview.innerHTML = `<i class="fa-regular fa-image"></i> Pilih Foto Profil`);
  if (f.size > 5 * 1024 * 1024) {
    Swal.fire("File Terlalu Besar", "Maksimal ukuran foto 5 MB.", "warning");
    avatarInput.value = "";
    return;
  }
  fileNamePreview.textContent = f.name;
});

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function renderComments(list) {
  commentCount.textContent = list.length;
  if (!list.length) {
    commentsList.innerHTML = `<p style="text-align:center;color:#94a3b8;font-size:0.88rem;">Belum ada komentar. Jadilah yang pertama!</p>`;
    return;
  }
  commentsList.innerHTML = list.map((c) => {
    const avatar = c.avatar_url || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(c.name)}`;
    const date = new Date(c.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    return `
      <div class="comment-item">
        <img src="${avatar}" alt="${escapeHtml(c.name)}" class="comment-avatar" />
        <div>
          <div class="comment-meta"><strong>${escapeHtml(c.name)}</strong><small>${date}</small></div>
          <p>${escapeHtml(c.message)}</p>
        </div>
      </div>`;
  }).join("");
}

async function loadComments() {
  if (supabaseClient) {
    realtimeStatus.textContent = "Realtime Active";
    const { data, error } = await supabaseClient.from("comments").select("*").order("created_at", { ascending: false });
    if (!error) renderComments(data || []);
  } else {
    renderComments(JSON.parse(localStorage.getItem("portfolio_comments") || "[]"));
  }
}

commentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("commentName").value.trim();
  const message = document.getElementById("commentText").value.trim();
  const file = avatarInput.files[0];

  if (supabaseClient) {
    let avatar_url = null;
    if (file) {
      const filePath = `avatars/${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
      const { error: upErr } = await supabaseClient.storage.from("portfolio-avatars").upload(filePath, file);
      if (upErr) return Swal.fire("Gagal Upload Foto", upErr.message, "error");
      avatar_url = supabaseClient.storage.from("portfolio-avatars").getPublicUrl(filePath).data.publicUrl;
    }
    const { error: insErr } = await supabaseClient.from("comments").insert([{ name, message, avatar_url }]);
    if (insErr) return Swal.fire("Gagal Simpan Komentar", insErr.message, "error");
    await loadComments();
  } else {
    const local = JSON.parse(localStorage.getItem("portfolio_comments") || "[]");
    local.unshift({ name, message, avatar_url: null, created_at: new Date().toISOString() });
    localStorage.setItem("portfolio_comments", JSON.stringify(local));
    renderComments(local);
  }
  commentForm.reset();
  fileNamePreview.innerHTML = `<i class="fa-regular fa-image"></i> Pilih Foto Profil`;
});

if (supabaseClient) {
  supabaseClient
    .channel("public:comments")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "comments" }, loadComments)
    .subscribe();
}
loadComments();


// ==========================================
// RENDER & ANIMASI MY SKILLS (SCROLL TRIGGER)
// ==========================================
(function initSkillsSection() {
  const skillsGrid = document.getElementById("skillsMasterGrid");
  if (!skillsGrid || !PORTFOLIO_DATA.techStack) return;

skillsGrid.innerHTML = PORTFOLIO_DATA.techStack
    .map(
      (s) => `
      <div class="skill-item">
        <div class="skill-icon-box" style="background: ${s.bg || 'rgba(255,255,255,0.05)'}; color: ${s.color || '#60a5fa'}; border-color: ${s.badge ? s.color : 'rgba(255,255,255,0.1)'};">
          ${s.badge ? `<span class="skill-badge-txt">${s.badge}</span>` : `<i class="${s.icon}"></i>`}
        </div>
        <div class="skill-content">
          <div class="skill-header">
            <span class="skill-name">${s.name}</span>
            <span class="skill-percent" data-target="${s.level || 80}">0%</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" data-level="${s.level || 80}"></div>
          </div>
        </div>
      </div>`
    )
    .join("");

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;

          // Animasikan lebar progress bar
          skillsGrid.querySelectorAll(".skill-fill").forEach((bar) => {
            bar.style.width = `${bar.dataset.level}%`;
          });

          // Animasikan angka persentase dari 0% ke target
          skillsGrid.querySelectorAll(".skill-percent").forEach((el) => {
            const target = parseInt(el.dataset.target, 10);
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));

            const counter = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = `${target}%`;
                clearInterval(counter);
              } else {
                el.textContent = `${current}%`;
              }
            }, 25);
          });

          observer.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(skillsGrid);
})();

// ==========================================
// LOAD DINAMIS CERTIFICATES, ACHIEVEMENTS & TECH STACK
// ==========================================
async function loadDynamicPortfolioExtras() {
  if (!supabaseClient) return;

  // 1. Certificates (Supabase + data.js)
  const { data: certData, error: certErr } = await supabaseClient
    .from("certificates")
    .select("*")
    .order("created_at", { ascending: false });

  if (!certErr && certData && certData.length > 0) {
    const mappedCerts = certData.map((c) => ({
      title: c.title,
      desc: c.description,
      image: c.image_url,
      tags: Array.isArray(c.tags) ? c.tags : []
    }));
    const allCerts = [...mappedCerts, ...PORTFOLIO_DATA.certificates];
    document.getElementById("statCertificates").textContent = allCerts.length;
    renderCards("certificatesGrid", allCerts, false);
  }

  // 2. Achievements (Supabase + data.js)
  const { data: achData, error: achErr } = await supabaseClient
    .from("achievements")
    .select("*")
    .order("created_at", { ascending: false });

  if (!achErr && achData && achData.length > 0) {
    const mappedAch = achData.map((a) => ({
      title: a.title,
      desc: a.description,
      image: a.image_url,
      tags: Array.isArray(a.tags) ? a.tags : []
    }));
    const allAch = [...mappedAch, ...PORTFOLIO_DATA.achievements];
    document.getElementById("statAchievements").textContent = allAch.length;
    renderCards("achievementsGrid", allAch, false);
  }

  // 3. Tech Stack & My Skills (Supabase + data.js)
  const { data: techData, error: techErr } = await supabaseClient
    .from("tech_stack")
    .select("*")
    .order("created_at", { ascending: false });

  if (!techErr && techData && techData.length > 0) {
    const mappedTech = techData.map((t) => ({
      name: t.name,
      badge: t.badge || "",
      icon: t.icon || "fa-solid fa-code",
      color: t.color || "#60a5fa",
      bg: t.bg || "rgba(59, 130, 246, 0.14)",
      level: t.level || 85
    }));
    const allTech = [...mappedTech, ...PORTFOLIO_DATA.techStack];

    // Update Tab Tech Stack
    const techGrid = document.getElementById("techGrid");
    if (techGrid) {
      techGrid.innerHTML = allTech
        .map((t) => `
          <div class="tech-item">
            <div class="tech-icon-wrap" style="background: ${t.bg}; color: ${t.color}; border-color: ${t.badge ? t.color : 'transparent'};">
              ${t.badge ? `<span class="skill-badge-txt">${t.badge}</span>` : `<i class="${t.icon}"></i>`}
            </div>
            <span>${t.name}</span>
          </div>`)
        .join("");
    }

    // Update Section My Skills (Progress Bars)
    const skillsGrid = document.getElementById("skillsMasterGrid");
    if (skillsGrid) {
      skillsGrid.innerHTML = allTech
        .map((s) => `
          <div class="skill-item">
            <div class="skill-icon-box" style="background: ${s.bg}; color: ${s.color}; border-color: ${s.badge ? s.color : 'rgba(255,255,255,0.1)'};">
              ${s.badge ? `<span class="skill-badge-txt">${s.badge}</span>` : `<i class="${s.icon}"></i>`}
            </div>
            <div class="skill-content">
              <div class="skill-header">
                <span class="skill-name">${s.name}</span>
                <span class="skill-percent" data-target="${s.level}">${s.level}%</span>
              </div>
              <div class="skill-track">
                <div class="skill-fill" data-level="${s.level}" style="width:${s.level}%;"></div>
              </div>
            </div>
          </div>`)
        .join("");
    }
  }
}

loadDynamicPortfolioExtras();

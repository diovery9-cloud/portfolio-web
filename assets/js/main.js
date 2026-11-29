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
// 2. OPENING PRELOADER
// ==========================================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloaderBar");
  const pctEl = document.getElementById("preloaderPercent");
  if (!preloader || !bar) return;

  let pct = 0;
  const iv = setInterval(() => {
    pct += 10;
    bar.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (pct >= 100) {
      clearInterval(iv);
      setTimeout(() => preloader.classList.add("hidden"), 250);
    }
  }, 55);
});

// ==========================================
// 3. COSMIC STARFIELD & SHOOTING STARS
// ==========================================
(function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, stars = [], meteors = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random(),
      da: (Math.random() - 0.5) * 0.015
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  function spawnMeteor() {
    meteors.push({
      x: Math.random() * w * 0.8 + w * 0.1,
      y: Math.random() * h * 0.35,
      len: Math.random() * 110 + 70,
      speed: Math.random() * 6 + 7,
      alpha: 1
    });
  }
  setInterval(spawnMeteor, 2600);

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      s.a += s.da;
      if (s.a < 0.15 || s.a > 1) s.da *= -1;
      ctx.fillStyle = `rgba(226, 232, 240, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.len, m.y - m.len * 0.65);
      grad.addColorStop(0, `rgba(147, 197, 253, ${m.alpha})`);
      grad.addColorStop(1, "rgba(147, 197, 253, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.len, m.y - m.len * 0.65);
      ctx.stroke();

      m.x += m.speed;
      m.y += m.speed * 0.65;
      m.alpha -= 0.018;
      if (m.alpha <= 0) meteors.splice(i, 1);
    }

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

// Sound Icon Toggle
const soundBtn = document.getElementById("soundBtn");
const soundIcon = document.getElementById("soundIcon");
if (soundBtn && soundIcon) {
  soundBtn.addEventListener("click", () => {
    soundIcon.classList.toggle("fa-volume-high");
    soundIcon.classList.toggle("fa-volume-xmark");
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
// 6. LANYARD ID CARD 3D TILT & SPIDER-MAN REVEAL
// ==========================================
const idCard = document.getElementById("idCard");
if (idCard) {
  idCard.addEventListener("mousemove", (e) => {
    const rect = idCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    idCard.style.transform = `perspective(750px) rotateY(${x * 28}deg) rotateX(${-y * 28}deg)`;
  });
  idCard.addEventListener("mouseleave", () => {
    idCard.style.transform = "perspective(750px) rotateY(0deg) rotateX(0deg)";
  });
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

renderCards("projectsGrid", PORTFOLIO_DATA.projects, true);
renderCards("certificatesGrid", PORTFOLIO_DATA.certificates, false);
renderCards("achievementsGrid", PORTFOLIO_DATA.achievements, false);

document.getElementById("techGrid").innerHTML = PORTFOLIO_DATA.techStack
  .map((t) => `<div class="tech-item"><i class="${t.icon}"></i><span>${t.name}</span></div>`)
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
  const p = PORTFOLIO_DATA.projects[i];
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

// ==========================================
// KONFIGURASI SUPABASE
// ==========================================
const SUPABASE_URL = "https://nqtccwdsozoioyxavugo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_foNnefAVdVu09AXldLSzgA_SXmOIT1D";

const supabaseClient =
  SUPABASE_URL && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes("PASTE_")
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// Inisialisasi AOS Animation
AOS.init({ duration: 750, once: true, offset: 60 });

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Typing Effect
const typingEl = document.getElementById("typingText");
let roleIdx = 0, charIdx = 0, isDeleting = false;

function runTyping() {
  const current = PORTFOLIO_DATA.typingRoles[roleIdx];
  typingEl.textContent = isDeleting
    ? current.substring(0, charIdx--)
    : current.substring(0, charIdx++);

  let speed = isDeleting ? 50 : 95;
  if (!isDeleting && charIdx === current.length + 1) {
    speed = 1600;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % PORTFOLIO_DATA.typingRoles.length;
    speed = 350;
  }
  setTimeout(runTyping, speed);
}
runTyping();

// Render Stats, Education & Experience
document.getElementById("statProjects").textContent = PORTFOLIO_DATA.projects.length;
document.getElementById("statCertificates").textContent = PORTFOLIO_DATA.certificates.length;
document.getElementById("statAchievements").textContent = PORTFOLIO_DATA.achievements.length;

document.getElementById("educationList").innerHTML = PORTFOLIO_DATA.education
  .map(
    (item) => `
    <div class="timeline-item">
      <h5>${item.school}</h5>
      <span>${item.major}</span>
      <span>${item.period}</span>
    </div>`
  )
  .join("");

document.getElementById("experienceList").innerHTML = PORTFOLIO_DATA.experience
  .map(
    (item) => `
    <div class="timeline-item">
      <h5>${item.place}</h5>
      <span>${item.role}</span>
      <span>${item.period}</span>
    </div>`
  )
  .join("");

// Render Portfolio Tabs
function renderCardGrid(containerId, items, showDetailBtn = false) {
  document.getElementById(containerId).innerHTML = items
    .map(
      (item, index) => `
      <article class="project-card glass">
        <img src="${item.image}" alt="${item.title}" class="project-thumb" loading="lazy" />
        <div class="project-body">
          <h3>${item.title}</h3>
          <div class="tag-list">
            ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <p>${item.desc}</p>
          ${
            showDetailBtn
              ? `<button class="btn btn-outline btn-sm" onclick="openProjectModal(${index})">
                  Details <i class="fa-solid fa-arrow-up-right-from-square"></i>
                 </button>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");
}

renderCardGrid("projectsGrid", PORTFOLIO_DATA.projects, true);
renderCardGrid("certificatesGrid", PORTFOLIO_DATA.certificates, false);
renderCardGrid("achievementsGrid", PORTFOLIO_DATA.achievements, false);

document.getElementById("techGrid").innerHTML = PORTFOLIO_DATA.techStack
  .map(
    (tech) => `
    <div class="tech-item glass">
      <i class="${tech.icon}"></i>
      <span>${tech.name}</span>
    </div>`
  )
  .join("");

// Tab Switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Project Modal
const modal = document.getElementById("projectModal");
window.openProjectModal = (index) => {
  const p = PORTFOLIO_DATA.projects[index];
  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalTags").innerHTML = p.tags
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");
  document.getElementById("modalDemo").href = p.demoUrl;
  document.getElementById("modalRepo").href = p.repoUrl;
  modal.classList.add("open");
};

document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

// Contact Form Handler
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (supabaseClient) {
    const { error } = await supabaseClient
      .from("messages")
      .insert([{ name, email, message }]);
    if (error) {
      return Swal.fire("Gagal", error.message, "error");
    }
  }

  Swal.fire({
    icon: "success",
    title: "Pesan Terkirim!",
    text: `Terima kasih ${name}, pesanmu sudah masuk.`,
    background: "#0b0822",
    color: "#fff"
  });
  e.target.reset();
});

// ==========================================
// KOMENTAR (Supabase Realtime / Local Preview)
// ==========================================
const commentForm = document.getElementById("commentForm");
const commentsList = document.getElementById("commentsList");
const commentCount = document.getElementById("commentCount");
const avatarInput = document.getElementById("commentAvatar");
const fileNamePreview = document.getElementById("fileNamePreview");
const realtimeStatus = document.getElementById("realtimeStatus");

avatarInput.addEventListener("change", () => {
  const file = avatarInput.files[0];
  if (!file) return (fileNamePreview.textContent = "Pilih Foto Profil");
  if (file.size > 5 * 1024 * 1024) {
    Swal.fire("File Terlalu Besar", "Maksimal ukuran foto 5 MB.", "warning");
    avatarInput.value = "";
    return;
  }
  fileNamePreview.textContent = file.name;
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function renderComments(list) {
  commentCount.textContent = list.length;
  if (!list.length) {
    commentsList.innerHTML = `<p class="muted" style="text-align:center;font-size:0.9rem;">Belum ada komentar. Jadilah yang pertama!</p>`;
    return;
  }
  commentsList.innerHTML = list
    .map((c) => {
      const avatar = c.avatar_url || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(c.name)}`;
      const time = new Date(c.created_at).toLocaleDateString("id-ID", {
        day: "numeric", month: "short", year: "numeric"
      });
      return `
        <div class="comment-item">
          <img src="${avatar}" alt="${escapeHtml(c.name)}" class="comment-avatar" />
          <div>
            <div class="comment-meta">
              <strong>${escapeHtml(c.name)}</strong>
              <small>${time}</small>
            </div>
            <p>${escapeHtml(c.message)}</p>
          </div>
        </div>`;
    })
    .join("");
}

async function loadComments() {
  if (supabaseClient) {
    realtimeStatus.textContent = "Realtime Active";
    const { data, error } = await supabaseClient
      .from("comments")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) renderComments(data || []);
  } else {
    const localData = JSON.parse(localStorage.getItem("portfolio_comments") || "[]");
    renderComments(localData);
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
      const { error: uploadErr } = await supabaseClient.storage
        .from("portfolio-avatars")
        .upload(filePath, file);

      if (uploadErr) {
        return Swal.fire("Gagal Upload Foto", uploadErr.message, "error");
      }
      const { data } = supabaseClient.storage.from("portfolio-avatars").getPublicUrl(filePath);
      avatar_url = data.publicUrl;
    }

    const { error: insertErr } = await supabaseClient
      .from("comments")
      .insert([{ name, message, avatar_url }]);

    if (insertErr) {
      return Swal.fire("Gagal Simpan Komentar", insertErr.message, "error");
    }

    await loadComments();
  } else {
    const localData = JSON.parse(localStorage.getItem("portfolio_comments") || "[]");
    localData.unshift({ name, message, avatar_url: null, created_at: new Date().toISOString() });
    localStorage.setItem("portfolio_comments", JSON.stringify(localData));
    renderComments(localData);
  }

  commentForm.reset();
  fileNamePreview.textContent = "Pilih Foto Profil";
});

// Subscribe Realtime jika Supabase aktif
if (supabaseClient) {
  supabaseClient
    .channel("public:comments")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "comments" }, loadComments)
    .subscribe();
}

loadComments();

// ==========================================
// EFEK SCROLL, CURSOR GLOW, 3D TILT & SPIDER-MAN
// ==========================================

// 1. Scroll Progress Bar + Rotasi 3D Spider-Man mengikuti Scroll
const scrollProgress = document.getElementById("scrollProgress");
const spiderman3D = document.getElementById("spiderman3D");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (scrollProgress) scrollProgress.style.width = `${progress}%`;

  // Putar sudut kamera 3D sesuai posisi scroll
  if (spiderman3D) {
    const angle = (scrollTop * 0.35) % 360;
    spiderman3D.cameraOrbit = `${angle}deg 75deg 105%`;
  }
});

// 2. Cursor Spotlight Glow (Desktop)
const cursorGlow = document.getElementById("cursorGlow");
if (cursorGlow && window.innerWidth > 900) {
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// 3. Efek 3D Tilt pada Kartu Proyek & Stats
if (typeof VanillaTilt !== "undefined") {
  VanillaTilt.init(document.querySelectorAll(".project-card, .stat-card"), {
    max: 10,
    speed: 400,
    glare: true,
    "max-glare": 0.18
  });
}

// ==========================================
// PRELOADER, ID CARD 3D & SPIDER-MAN CURSOR REVEAL
// ==========================================

// 1. Opening Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("preloaderFill");
  if (!preloader || !fill) return;

  let pct = 0;
  const timer = setInterval(() => {
    pct += 20;
    fill.style.width = `${pct}%`;
    if (pct >= 100) {
      clearInterval(timer);
      setTimeout(() => preloader.classList.add("hidden"), 250);
    }
  }, 90);
});

// 2. Efek 3D Interaktif pada Lanyard ID Card
const idCard = document.getElementById("idCard");
if (idCard) {
  idCard.addEventListener("mousemove", (e) => {
    const rect = idCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    idCard.style.transform = `perspective(700px) rotateY(${x * 26}deg) rotateX(${-y * 26}deg)`;
  });
  idCard.addEventListener("mouseleave", () => {
    idCard.style.transform = "perspective(700px) rotateY(0deg) rotateX(0deg)";
  });
}

// 3. Spider-Man Cursor Reveal di Foto About Me
const spiderBox = document.getElementById("spiderRevealBox");
const revealPhoto = document.getElementById("revealPhoto");
if (spiderBox && revealPhoto) {
  spiderBox.addEventListener("mousemove", (e) => {
    const rect = spiderBox.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    revealPhoto.style.setProperty("--x", `${x}px`);
    revealPhoto.style.setProperty("--y", `${y}px`);
    revealPhoto.style.setProperty("--r", "85px");
  });
  spiderBox.addEventListener("mouseleave", () => {
    revealPhoto.style.setProperty("--r", "0px");
  });
}

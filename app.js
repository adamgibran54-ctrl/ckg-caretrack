(() => {
  "use strict";

  const STORE_KEY = "ckg-caretrack-demo-v1";
  const SESSION_KEY = "ckg-caretrack-session-v1";
  const PAGE_SIZE = 10;
  const dateFormatter = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const names = [
    "Hendra Santoso", "Dedi Santoso", "Yusuf Rahayu", "Budi Wijaya", "Joko Wijaya", "Ahmad Nugroho", "Nur Wijaya", "Dewi Hidayat", "Yusuf Kusuma", "Ani Rahayu",
    "Rizki Hartono", "Endang Lestari", "Fitri Wibowo", "Agus Nugroho", "Bambang Hartono", "Siti Aminah", "Eko Pratama", "Rina Susanti", "Wahyu Setiawan", "Lilis Handayani",
    "Dian Purnama", "Sulastri", "Andi Saputra", "Maya Sari", "Teguh Prakoso", "Nina Kurnia", "Rudi Hermawan", "Sri Wahyuni", "Tono Suharto", "Indah Permata",
  ];
  const diseases = ["Hipertensi", "Diabetes Melitus Tipe 2", "Hipertensi & DM Tipe 2"];
  const navGroups = [
    { title: "Main Menu", links: [["dashboard", "Dashboard", "grid"], ["patients", "Data Pasien CKG", "users"], ["monitoring", "Monitoring Tindak Lanjut", "clipboard"], ["analytics", "Analitik Kesehatan", "chart"], ["reports", "Laporan", "file"]] },
    { title: "Management", links: [["users", "Manajemen Pengguna", "user-cog"], ["audit", "Audit Trail", "shield"]] },
    { title: "System", links: [["settings", "Pengaturan", "settings"]] },
  ];
  const pageTitles = {
    dashboard: "Dashboard Overview", patients: "Data Pasien CKG", monitoring: "Monitoring Tindak Lanjut",
    analytics: "Analitik Kesehatan", reports: "Laporan", settings: "Pengaturan",
    users: "Manajemen Pengguna", audit: "Audit Trail", detail: "Detail Pasien", followup: "Catat Tindak Lanjut",
  };
  const iconPaths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1 1.5 1.5 0 0 0-3 1ZM9 12l2 2 4-4"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/><path d="M15 9h4v4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
    "user-cog": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m19.4 15 .6 1 .6-1 1.1-.2-.3-1.1.7-.8-.9-.7v-1.1l-1.1.2-.8-.7-.5 1-1.1.2.3 1.1-.7.8.9.7v1.1z"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9L16 21h-2.8l-.4-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9L13.1 8h2.8l.4 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1-.2 1.4Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  };

  let state = loadState();
  let session = readSession();
  let currentPage = "dashboard";
  let currentPatientId = "";
  let pageNumber = 1;
  let patientFilters = { search: "", disease: "all", status: "all", jkn: "all", month: "all" };
  let monitoringFilter = "overdue";
  let monitoringSearch = "";
  let reportPeriod = "6";
  let reportDisease = "all";
  let modalCloseCallback = null;

  function icon(name, cls = "") {
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.activity}</svg>`;
  }

  function seedPatients() {
    const patients = [];
    for (let i = 0; i < 300; i += 1) {
      const num = i + 1;
      const month = i % 6;
      const day = (i * 11 + 3) % (month === 5 ? 23 : 28) + 1;
      const date = new Date(Date.UTC(2026, 6 + month, day));
      let status = "Sudah kembali";
      if (i >= 162 && i < 217) status = "Perlu dipantau";
      if (i >= 217) status = "Belum kembali";
      const disease = i < 160 ? diseases[0] : i < 261 ? diseases[1] : diseases[2];
      const gender = i % 3 === 0 ? "Perempuan" : "Laki-laki";
      const controlled = i < 132;
      const daysUntilReference = Math.max(0, Math.floor((Date.UTC(2026, 11, 23) - date.getTime()) / 86400000));
      const lastVisit = status === "Belum kembali" ? "" : formatDate(new Date(date.getTime() + Math.min(((i % 8) + 1) * 12, daysUntilReference) * 86400000));
      patients.push({
        id: `CKG-2026-${String(num).padStart(4, "0")}`,
        name: names[(i * 13 + Math.floor(i / names.length)) % names.length],
        age: 35 + ((i * 17 + 3) % 42),
        gender,
        disease,
        jkn: i % 5 === 0 ? "Non-JKN" : "Aktif",
        status,
        treated: i < 259,
        date: formatDate(date),
        dateISO: date.toISOString().slice(0, 10),
        lastVisit,
        controlled,
        bp: controlled ? `${118 + (i % 18)}/${72 + (i % 12)}` : `${142 + (i % 22)}/${90 + (i % 10)}`,
        glucose: disease === diseases[0] ? null : controlled ? 92 + (i % 30) : 130 + (i % 70),
        priority: status === "Belum kembali" ? (num % 3 === 0 ? "Sedang" : "Tinggi") : status === "Perlu dipantau" ? "Pantau" : "Rutin",
        phone: `08${String(1200000000 + num * 3791).slice(0, 10)}`,
        address: ["Harapan Jaya", "Sukamaju", "Mekar Sari", "Cempaka", "Kebon Jeruk"][i % 5],
        history: status === "Sudah kembali" ? [{ date: lastVisit, type: "Kunjungan kontrol", note: "Evaluasi rutin tindak lanjut CKG." }] : [],
      });
    }
    return patients;
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved && Array.isArray(saved.patients) && saved.patients.length) {
        return { patients: saved.patients, audit: Array.isArray(saved.audit) ? saved.audit : [], profile: saved.profile || {} };
      }
    } catch (error) {
      console.warn("Data prototipe tidak dapat dibaca; data sintetis baru dibuat.", error);
    }
    return { patients: seedPatients(), audit: [], profile: { facility: "Puskesmas Harapan Jaya", admin: "Admin", email: "admin@puskesmas-contoh.id" } };
  }

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Perubahan tidak dapat disimpan di penyimpanan lokal.", error);
      toast("Penyimpanan lokal tidak tersedia. Perubahan ini mungkin tidak bertahan setelah halaman ditutup.");
    }
  }

  function readSession() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); }
    catch (error) { console.warn("Sesi demo tidak dapat dibaca.", error); return null; }
  }

  function formatDate(date) {
    return dateFormatter.format(date).replace(/\./g, "");
  }

  function parseISODate(value) {
    const parsed = new Date(`${value}T00:00:00Z`);
    return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? null : parsed;
  }

  function dateFromDisplay(value) {
    if (!value) return null;
    const match = value.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
    if (!match) return new Date(value);
    const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5, Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11 };
    const month = months[match[2]];
    return month === undefined ? new Date(value) : new Date(Number(match[3]), month, Number(match[1]));
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function toast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    region.append(node);
    window.setTimeout(() => node.remove(), 3500);
  }

  function logAction(action, detail) {
    state.audit.unshift({
      id: `AUD-${Date.now()}-${state.audit.length}`,
      date: new Date().toISOString(),
      user: session?.name || "Admin",
      role: session?.role || "Administrator",
      action,
      detail,
    });
    state.audit = state.audit.slice(0, 250);
    persist();
  }

  function statusClass(status) {
    if (status === "Sudah kembali") return "success";
    if (status === "Perlu dipantau") return "warning";
    if (status === "Belum kembali") return "danger";
    return "neutral";
  }

  function statusBadge(status) {
    return `<span class="badge ${statusClass(status)}">${escapeHtml(status)}</span>`;
  }

  function navigation() {
    return navGroups.map((group) => `<div class="nav-section">${group.title}</div><nav class="nav-list" aria-label="${group.title}">${group.links.map(([key, title, symbol]) => `<a class="nav-link ${currentPage === key || (currentPage === "detail" && key === "patients") || (currentPage === "followup" && key === "monitoring") ? "active" : ""}" href="#${key}" data-page="${key}"><span class="nav-icon">${icon(symbol)}</span><span>${title}</span></a>`).join("")}</nav>`).join("");
  }

  function renderShell(content) {
    const root = document.getElementById("app");
    const title = pageTitles[currentPage] || "CKG CareTrack";
    const initials = (session?.name || "Admin").split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    root.innerHTML = `<div class="app-shell">
      <div class="mobile-backdrop hidden" id="mobile-backdrop"></div>
      <aside class="sidebar" id="sidebar">
        <a class="brand" href="#dashboard" data-page="dashboard"><span class="brand-mark">CKG</span><span><span class="brand-name">CareTrack</span><span class="brand-sub">Pemantauan Tindak Lanjut CKG</span></span></a>
        ${navigation()}
        <div class="sidebar-bottom"><div class="facility-chip"><strong>${escapeHtml(state.profile.facility || "Puskesmas Harapan Jaya")}</strong><span>Data sintetis · ${state.patients.length} pasien</span></div></div>
      </aside>
      <section class="main-area">
        <header class="topbar">
          <button class="icon-btn mobile-menu" type="button" aria-label="Buka navigasi" data-action="toggle-menu">${icon("menu")}</button>
          <h1 class="page-heading">${escapeHtml(title)}</h1>
          <div class="topbar-spacer"></div>
          <label class="top-search"><span class="search-icon">${icon("search")}</span><input class="input" type="search" placeholder="Cari pasien prioritas..." aria-label="Cari pasien, tekan Enter" data-global-search></label>
          <button class="profile-button" type="button" data-page="settings" aria-label="Buka pengaturan profil"><span class="avatar">${escapeHtml(initials)}</span><span class="profile-copy"><span class="profile-name">${escapeHtml(session?.name || "Admin")}</span><br><span class="profile-role">${escapeHtml(session?.role || "Administrator")}</span></span></button>
        </header>
        <main class="content" id="page-content">${content}<footer class="app-footer">CKG CareTrack · Prototipe akademik · 100% data sintetis · Tidak terhubung dengan SATUSEHAT atau BPJS</footer></main>
      </section>
    </div>`;
  }

  function renderLogin() {
    const root = document.getElementById("app");
    const imagePath = "login_ckg_caretrack/images/image_1.png";
    root.innerHTML = `<main class="auth-page"><section class="auth-wrap" aria-label="Masuk ke CKG CareTrack">
      <div class="auth-visual"><img src="${imagePath}" alt="" onerror="this.style.display='none'"><div class="auth-caption"><h2>Pemantauan yang lebih baik, tindak lanjut yang berkesinambungan.</h2><p>Prototipe akademik untuk membantu tim Puskesmas memantau tindak lanjut pasien Hipertensi dan Diabetes Melitus Tipe 2.</p></div></div>
      <div class="auth-panel"><div class="auth-logo"><span class="brand-mark">CKG</span><span><strong>CareTrack</strong><br><span class="small muted">Sistem Informasi Tindak Lanjut CKG</span></span></div>
        <h1>Selamat datang</h1><p>Masuk menggunakan akun demo untuk melihat alur aplikasi dan data pasien sintetis.</p>
        <form class="auth-form" id="login-form">
          <div class="field"><label for="login-role">Peran akses</label><select class="select" id="login-role"><option>Administrator</option><option>Dokter</option><option>Perawat</option><option>Koordinator CKG</option></select></div>
          <div class="field"><label for="login-email">Email atau username</label><input class="input" id="login-email" type="email" autocomplete="username" value="admin@puskesmas-contoh.id" required></div>
          <div class="field"><label for="login-password">Kata sandi demo</label><div class="password-wrap"><input class="input" id="login-password" type="password" autocomplete="current-password" value="caretrack-demo" required><button class="password-toggle" type="button" data-action="toggle-password">Tampilkan</button></div><span class="hint">Akun demo lokal; tidak mengirimkan data ke server.</span></div>
          <button class="btn primary" type="submit">Masuk ke Dashboard ${icon("arrow")}</button>
        </form>
        <div class="auth-disclaimer">${icon("lock")} Data ini bersifat sintetis untuk demonstrasi. Jangan masukkan informasi pasien nyata. Prototipe tidak menyediakan autentikasi produksi atau koneksi ke layanan kesehatan eksternal.</div>
        <div class="auth-foot">CKG CareTrack · Prototipe akademik</div>
      </div>
    </section></main>`;
  }

  function monthlySummary() {
    return Array.from({ length: 6 }, (_, index) => {
      const month = index + 7;
      const monthPatients = state.patients.filter((patient) => Number(patient.dateISO.slice(5, 7)) === month);
      return {
        label: ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"][index],
        total: monthPatients.length,
        follow: monthPatients.filter((patient) => patient.treated).length,
        returned: monthPatients.filter((patient) => patient.status === "Sudah kembali").length,
      };
    });
  }

  function lineChart() {
    const series = monthlySummary();
    const width = 560; const height = 205; const left = 34; const right = 12; const top = 14; const bottom = 30;
    const max = Math.max(...series.map((item) => item.total)) * 1.18 || 1;
    const x = (index) => left + index * ((width - left - right) / (series.length - 1));
    const y = (value) => top + (height - top - bottom) * (1 - value / max);
    const line = (key) => series.map((item, index) => `${index ? "L" : "M"}${x(index)},${y(item[key])}`).join(" ");
    const gridLines = [0, .33, .66, 1].map((ratio) => `<line x1="${left}" y1="${top + (height - top - bottom) * ratio}" x2="${width - right}" y2="${top + (height - top - bottom) * ratio}" stroke="#e8edf3" stroke-dasharray="${ratio === 1 ? "0" : "3 4"}"/>`).join("");
    const labels = series.map((item, index) => `<text x="${x(index)}" y="${height - 6}" text-anchor="middle" fill="#64748b" font-size="10">${item.label}</text>`).join("");
    const paths = [["total", "#163a5f"], ["follow", "#2878b5"], ["returned", "#14a6a0"]].map(([key, color]) => `<path d="${line(key)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${series.map((item, index) => `<circle cx="${x(index)}" cy="${y(item[key])}" r="3.1" fill="${color}"><title>${item.label}: ${item[key]} pasien</title></circle>`).join("")}`).join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik tren temuan dan tindak lanjut pasien bulanan">${gridLines}${paths}${labels}</svg>`;
  }

  function tableRows(patients, variant = "patients") {
    if (!patients.length) return `<tr><td colspan="10"><div class="empty-state"><strong>Pasien tidak ditemukan</strong>Coba sesuaikan kata kunci atau filter.</div></td></tr>`;
    return patients.map((patient, index) => {
      const days = Math.max(0, Math.floor((new Date("2026-12-23") - new Date(patient.dateISO)) / 86400000));
      const action = variant === "monitoring"
        ? `<button class="link-button" data-action="detail" data-id="${patient.id}">Detail</button><button class="link-button" data-action="followup" data-id="${patient.id}">Catat</button>`
        : `<button class="link-button" data-action="detail" data-id="${patient.id}">Detail</button>`;
      if (variant === "priority") return `<tr><td class="patient-id">${patient.id}</td><td class="patient-name">${escapeHtml(patient.name)}</td><td>${escapeHtml(patient.disease)}</td><td>${patient.date}</td><td>${patient.lastVisit || "Belum ada"}</td><td>${statusBadge(patient.status)}</td><td><span class="badge neutral">${patient.priority}</span></td><td><div class="table-actions">${action}<button class="link-button" data-action="followup" data-id="${patient.id}">Catat</button></div></td></tr>`;
      if (variant === "monitoring") return `<tr><td class="patient-id">${patient.id}</td><td class="patient-name">${escapeHtml(patient.name)}</td><td>${escapeHtml(patient.disease)}</td><td>${patient.date}</td><td>${patient.lastVisit || "Belum ada"}</td><td>${days} hari</td><td><span class="badge ${patient.priority === "Tinggi" ? "danger" : patient.priority === "Sedang" ? "warning" : "neutral"}">${patient.priority}</span></td><td>${statusBadge(patient.status)}</td><td><div class="table-actions">${action}</div></td></tr>`;
      return `<tr><td>${index + 1 + (pageNumber - 1) * PAGE_SIZE}</td><td class="patient-id">${patient.id}</td><td class="patient-name">${escapeHtml(patient.name)}</td><td>${patient.age} th</td><td>${patient.gender === "Perempuan" ? "P" : "L"}</td><td>${escapeHtml(patient.disease)}</td><td><span class="badge neutral">${patient.jkn}</span></td><td>${statusBadge(patient.status)}</td><td>${patient.date}</td><td><div class="table-actions">${action}</div></td></tr>`;
    }).join("");
  }

  function dashboardPage() {
    const patients = state.patients;
    const returned = patients.filter((patient) => patient.status === "Sudah kembali").length;
    const watched = patients.filter((patient) => patient.status === "Perlu dipantau").length;
    const overdue = patients.filter((patient) => patient.status === "Belum kembali").length;
    const controlled = patients.filter((patient) => patient.controlled).length;
    const treated = patients.filter((patient) => patient.treated).length;
    const statusRank = { "Belum kembali": 0, "Perlu dipantau": 1, "Sudah kembali": 2 };
    const topPriorities = patients.filter((patient) => patient.status !== "Sudah kembali")
      .sort((a, b) => statusRank[a.status] - statusRank[b.status] || daysSince(b.dateISO) - daysSince(a.dateISO))
      .slice(0, 7);
    const diseaseCounts = diseases.map((disease) => patients.filter((patient) => patient.disease === disease).length);
    return `<section class="page-intro"><div><h2>Selamat datang kembali, ${escapeHtml(session?.name || "Admin")}</h2><p>Pemantauan kesinambungan layanan Hipertensi & DM Tipe 2 program CKG · <strong>${escapeHtml(state.profile.facility || "Puskesmas Harapan Jaya")}</strong></p></div><div class="page-actions"><select class="select" aria-label="Periode dashboard" data-action="dashboard-period"><option>Jul – Des 2026 (6 Bulan)</option></select><button class="btn primary" data-action="go-reports">${icon("file")} Ekspor Laporan</button></div></section>
      <section class="grid kpi-grid" aria-label="Ringkasan indikator">
        ${kpi("Total Temuan CKG", patients.length, "Data sintetis untuk demonstrasi", "users", "blue")}
        ${kpi("Sudah Mendapat Tata Laksana", treated, `${((treated / Math.max(1, patients.length)) * 100).toFixed(1)}% dari temuan`, "activity", "blue")}
        ${kpi("Sudah Kembali Kontrol", returned, `${((returned / Math.max(1, patients.length)) * 100).toFixed(1)}% kunjungan ulang`, "check", "green")}
        ${kpi("Belum Kembali Kontrol", overdue, `${((overdue / Math.max(1, patients.length)) * 100).toFixed(1)}% perlu penjangkauan`, "clock", "red")}
        ${kpi("Pasien Terkendali", controlled, "Target klinis tercapai*", "heart", "teal")}
      </section>
      <section class="grid dashboard-grid">
        <article class="card"><div class="card-header"><div><h3 class="card-title">Tren Temuan dan Tindak Lanjut Bulanan</h3><p class="card-description">Perbandingan temuan, tata laksana, dan kunjungan kembali</p></div></div><div class="chart-legend"><span class="legend-item"><i class="legend-dot" style="background:#163a5f"></i>Temuan</span><span class="legend-item"><i class="legend-dot" style="background:#2878b5"></i>Tata laksana</span><span class="legend-item"><i class="legend-dot" style="background:#14a6a0"></i>Kontrol</span></div><div class="chart-wrap">${lineChart()}</div></article>
        <article class="card"><div class="card-header"><div><h3 class="card-title">Distribusi Penyakit</h3><p class="card-description">Proporsi diagnosis dari temuan CKG</p></div></div><div class="card-body donut-layout"><div class="donut"><div class="donut-center">${patients.length}<small>Pasien</small></div></div><div class="donut-legend"><span><span><i class="color-dot"></i>Hipertensi</span><strong>${diseaseCounts[0]} (${Math.round(diseaseCounts[0] / patients.length * 100)}%)</strong></span><span><span><i class="color-dot" style="background:#14a6a0"></i>DM Tipe 2</span><strong>${diseaseCounts[1]} (${Math.round(diseaseCounts[1] / patients.length * 100)}%)</strong></span><span><span><i class="color-dot" style="background:#2878b5"></i>Keduanya</span><strong>${diseaseCounts[2]} (${Math.round(diseaseCounts[2] / patients.length * 100)}%)</strong></span></div></div></article>
        <article class="card"><div class="card-header"><div><h3 class="card-title">Status Tindak Lanjut</h3><p class="card-description">Pemantauan kunjungan ulang berdasarkan kohort</p></div></div><div class="card-body">${progressBar("Sudah kembali kontrol", returned, patients.length, "green")}${progressBar("Perlu dipantau", watched, patients.length, "amber")}${progressBar("Belum kembali", overdue, patients.length, "red")}</div></article>
        <article class="card"><div class="card-header"><div><h3 class="card-title">Status Pengendalian Penyakit</h3><p class="card-description">Evaluasi target klinis TD (&lt;140/90) dan GDP (&lt;126 mg/dL)</p></div></div><div class="card-body">${progressBar("Terkendali (target tercapai)", controlled, patients.length, "teal")}${progressBar("Belum terkendali", patients.length - controlled, patients.length, "amber")}</div></article>
      </section>
      <div class="priority-heading"><div><h3>Prioritas Tindak Lanjut</h3><p>Pasien yang memerlukan kontak ulang atau evaluasi klinis segera.</p></div><button class="btn ghost" data-page="monitoring">Lihat semua di Monitoring ${icon("arrow")}</button></div>
      <section class="card table-card"><div class="table-scroll"><table><thead><tr><th>ID Pasien</th><th>Nama Pasien</th><th>Kategori Penyakit</th><th>Tanggal CKG</th><th>Kontrol Terakhir</th><th>Status</th><th>Prioritas</th><th>Aksi</th></tr></thead><tbody>${topPriorities.length ? tableRows(topPriorities, "priority") : `<tr><td colspan="8"><div class="empty-state"><strong>Tidak ada tindak lanjut tertunda</strong>Semua pasien tercatat sudah kembali kontrol.</div></td></tr>`}</tbody></table></div></section>
      <div class="app-footer">*Data pengendalian dan seluruh rekam pasien pada prototipe ini merupakan data sintetis, bukan informasi klinis nyata.</div>`;
  }

  function kpi(label, value, note, symbol, color) {
    return `<article class="card kpi-card"><div class="kpi-top"><span>${label}</span><span class="kpi-icon ${color}">${icon(symbol)}</span></div><div class="kpi-value number">${value}</div><div class="kpi-foot">${note}</div></article>`;
  }

  function progressBar(label, value, total, color) {
    const percent = total ? Math.round(value / total * 100) : 0;
    return `<div class="bar-row"><div class="bar-label"><span>${label}</span><strong class="number">${value} <span class="muted">(${percent}%)</span></strong></div><div class="bar-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${label}"><div class="bar-fill ${color}" style="width:${percent}%"></div></div></div>`;
  }

  function filteredPatients() {
    const query = patientFilters.search.trim().toLocaleLowerCase("id-ID");
    return state.patients.filter((patient) => {
      const disease = patientFilters.disease === "all" || patient.disease === patientFilters.disease;
      const status = patientFilters.status === "all" || patient.status === patientFilters.status;
      const jkn = patientFilters.jkn === "all" || patient.jkn === patientFilters.jkn;
      const month = patientFilters.month === "all" || Number(patient.dateISO.slice(5, 7)) === Number(patientFilters.month);
      const match = !query || `${patient.id} ${patient.name} ${patient.disease}`.toLocaleLowerCase("id-ID").includes(query);
      return disease && status && jkn && month && match;
    });
  }

  function patientsPage() {
    const filtered = filteredPatients();
    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    pageNumber = Math.min(pageNumber, pages);
    const shown = filtered.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE);
    return `<section class="page-intro"><div><h2>Direktori Pasien CKG</h2><p>Kelola rekam pasien temuan Hipertensi dan Diabetes Melitus Tipe 2.</p></div><div class="page-actions"><button class="btn" data-action="export-patients">${icon("download")} Ekspor CSV</button><button class="btn blue" data-action="add-patient">${icon("plus")} Tambah Pasien</button></div></section>
      <div class="filter-bar" role="search">
        <input class="input" type="search" placeholder="Cari nama atau ID..." aria-label="Cari nama atau ID pasien" value="${escapeHtml(patientFilters.search)}" data-filter="search">
        <select class="select" aria-label="Filter penyakit" data-filter="disease">${option("all", "Semua Penyakit", patientFilters.disease)}${diseases.map((disease) => option(disease, disease, patientFilters.disease)).join("")}</select>
        <select class="select" aria-label="Filter status tindak lanjut" data-filter="status">${option("all", "Semua Status", patientFilters.status)}${["Sudah kembali", "Perlu dipantau", "Belum kembali"].map((item) => option(item, item, patientFilters.status)).join("")}</select>
        <select class="select" aria-label="Filter status JKN" data-filter="jkn">${option("all", "Semua JKN", patientFilters.jkn)}${["Aktif", "Non-JKN"].map((item) => option(item, item, patientFilters.jkn)).join("")}</select>
        <select class="select" aria-label="Filter bulan CKG" data-filter="month">${option("all", "Semua Bulan", patientFilters.month)}${[["7","Jul 2026"],["8","Agu 2026"],["9","Sep 2026"],["10","Okt 2026"],["11","Nov 2026"],["12","Des 2026"]].map(([value,label]) => option(value,label,patientFilters.month)).join("")}</select>
      </div>
      <section class="card table-card" style="margin-top:16px"><div class="table-scroll"><table><thead><tr><th>No.</th><th>ID Pasien</th><th>Nama Pasien</th><th>Usia</th><th>JK</th><th>Penyakit</th><th>JKN</th><th>Status Tindak Lanjut</th><th>Tanggal CKG</th><th>Aksi</th></tr></thead><tbody>${tableRows(shown)}</tbody></table></div><div class="pagination"><span>Menampilkan ${filtered.length ? (pageNumber - 1) * PAGE_SIZE + 1 : 0}–${Math.min(pageNumber * PAGE_SIZE, filtered.length)} dari ${filtered.length} pasien</span><div class="pagination-actions"><button class="btn small-btn" data-action="patient-page" data-step="-1" ${pageNumber <= 1 ? "disabled" : ""}>Sebelumnya</button><span class="badge neutral">Halaman ${pageNumber} / ${pages}</span><button class="btn small-btn" data-action="patient-page" data-step="1" ${pageNumber >= pages ? "disabled" : ""}>Berikutnya</button></div></div></section>`;
  }

  function option(value, label, selected) {
    return `<option value="${escapeHtml(value)}" ${String(value) === String(selected) ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }

  function monitoringPage() {
    const overdue = state.patients.filter((patient) => patient.status === "Belum kembali");
    const returned = state.patients.filter((patient) => patient.status === "Sudah kembali");
    const watch = state.patients.filter((patient) => patient.status === "Perlu dipantau");
    const day15 = overdue.filter((patient) => {
      const d = Math.floor((new Date("2026-12-23") - new Date(patient.dateISO)) / 86400000);
      return d >= 15;
    });
    let rows = monitoringFilter === "overdue" ? overdue : monitoringFilter === "returned" ? returned : monitoringFilter === "watch" ? watch : state.patients;
    const query = monitoringSearch.toLocaleLowerCase("id-ID").trim();
    if (query) rows = rows.filter((p) => `${p.id} ${p.name} ${p.disease}`.toLocaleLowerCase("id-ID").includes(query));
    return `<section class="page-intro"><div><h2>Pantau kunjungan ulang pasien</h2><p>Kenali pasien yang memerlukan tindak lanjut dan catat aktivitas petugas.</p></div><div class="page-actions"><button class="btn primary" data-action="followup">${icon("plus")} Catat Tindak Lanjut</button></div></section>
      <section class="grid monitor-kpis">
        ${monitorKpi("Belum kembali kontrol", overdue.length, "Perlu kontak ulang segera", "danger")}
        ${monitorKpi("Kembali dalam 30 hari", returned.filter((p) => daysSince(p.dateISO) <= 30).length, "Kunjungan tepat waktu", "success")}
        ${monitorKpi("Kembali dalam 90 hari", returned.length, "Kontrol tercatat", "blue")}
        ${monitorKpi("Obat >15 hari tanpa kunjungan", day15.length, "Prioritas pengingat", "warning")}
      </section>
      <div class="table-toolbar"><div class="tab-row" role="tablist" aria-label="Filter status tindak lanjut">
        ${tab("all", "Semua Pasien", monitoringFilter)}${tab("overdue", "Belum Kembali", monitoringFilter)}${tab("returned", "Sudah Kembali", monitoringFilter)}${tab("watch", "Perlu Dipantau", monitoringFilter)}
      </div><input class="input" type="search" placeholder="Cari ID atau nama pasien..." aria-label="Cari pasien monitoring" value="${escapeHtml(monitoringSearch)}" data-filter="monitoring-search"></div>
      <section class="card table-card"><div class="table-scroll"><table><thead><tr><th>ID Pasien</th><th>Nama Pasien</th><th>Penyakit</th><th>Tanggal CKG</th><th>Kunjungan Terakhir</th><th>Hari Sejak CKG</th><th>Prioritas</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${tableRows(rows.slice(0, 40), "monitoring")}</tbody></table></div><div class="pagination"><span>Menampilkan ${Math.min(rows.length, 40)} dari ${rows.length} pasien</span><span class="muted">Gunakan pencarian untuk menemukan pasien</span></div></section>`;
  }

  function daysSince(iso) { return Math.max(0, Math.floor((new Date("2026-12-23") - new Date(iso)) / 86400000)); }
  function monitorKpi(label, value, note, color) { return `<article class="card monitor-kpi"><div class="kpi-top"><span>${label}</span><span class="legend-dot" style="background:var(--${color})"></span></div><div class="kpi-value number">${value}</div><div class="kpi-foot ${color === "danger" ? "text-danger" : color === "warning" ? "text-warning" : color === "success" ? "text-success" : ""}">${note}</div></article>`; }
  function tab(value, label, active) { return `<button role="tab" aria-selected="${value === active}" class="tab-button ${value === active ? "active" : ""}" data-monitor-filter="${value}">${label}</button>`; }

  function analyticsPage() {
    const count = state.patients.length;
    const groups = [
      { label: "Hipertensi", value: state.patients.filter((p) => p.disease === diseases[0]).length, color: "#163a5f" },
      { label: "Diabetes Melitus Tipe 2", value: state.patients.filter((p) => p.disease === diseases[1]).length, color: "#14a6a0" },
      { label: "Hipertensi & DM Tipe 2", value: state.patients.filter((p) => p.disease === diseases[2]).length, color: "#2878b5" },
    ];
    const controlled = state.patients.filter((p) => p.controlled).length;
    const returned = state.patients.filter((p) => p.status === "Sudah kembali").length;
    const summary = monthlySummary();
    return `<section class="page-intro"><div><h2>Analitik Kesehatan</h2><p>Ringkasan temuan dan kepatuhan tindak lanjut dari dataset demonstrasi.</p></div><span class="simulated-label">Data Simulasi</span></section>
      <div class="notice warning" style="margin-bottom:16px"><strong>Interpretasi:</strong> seluruh nilai, grafik, dan hasil regresi pada halaman ini merupakan data sintetis untuk keperluan akademik. Analisis tidak menggambarkan hasil klinis populasi nyata.</div>
      <section class="grid report-summary">
        <article class="card metric-box"><div class="metric-label">Temuan pasien</div><div class="metric-number number">${count}</div><div class="kpi-foot">Data sintetis CKG</div></article>
        <article class="card metric-box"><div class="metric-label">Tindak lanjut selesai</div><div class="metric-number number">${count ? Math.round(returned / count * 100) : 0}%</div><div class="kpi-foot">${returned} pasien kembali kontrol</div></article>
        <article class="card metric-box"><div class="metric-label">Pasien terkendali*</div><div class="metric-number number">${count ? Math.round(controlled / count * 100) : 0}%</div><div class="kpi-foot">${controlled} dari ${count} pasien</div></article>
        <article class="card metric-box"><div class="metric-label">Rentang data</div><div class="metric-number" style="font-size:17px">Jul – Des 2026</div><div class="kpi-foot">Enam bulan periode simulasi</div></article>
      </section>
      <section class="grid dashboard-grid" style="margin-top:16px">
        <article class="card"><div class="card-header"><div><h3 class="card-title">Temuan pasien per bulan</h3><p class="card-description">Jumlah temuan CKG bulanan dalam data simulasi</p></div></div><div class="chart-wrap">${lineChart()}</div></article>
        <article class="card"><div class="card-header"><div><h3 class="card-title">Perbandingan diagnosis</h3><p class="card-description">Jumlah pasien berdasarkan diagnosis CKG</p></div></div><div class="card-body"><div class="horizontal-chart">${groups.map((item) => `<div class="horizontal-row"><span>${item.label}</span><span class="horizontal-track"><span class="horizontal-fill" style="display:block;width:${count ? item.value / count * 100 : 0}%;background:${item.color}"></span></span><strong class="number">${item.value}</strong></div>`).join("")}</div></div></article>
        <article class="card"><div class="card-header"><div><h3 class="card-title">Kepatuhan tindak lanjut per bulan</h3><p class="card-description">Persentase tindak lanjut tercatat dibanding temuan</p></div></div><div class="card-body"><div class="horizontal-chart">${summary.map((item) => `<div class="horizontal-row"><span>${item.label} 2026</span><span class="horizontal-track"><span class="horizontal-fill" style="display:block;width:${item.total ? item.returned / item.total * 100 : 0}%"></span></span><strong class="number">${item.total ? Math.round(item.returned / item.total * 100) : 0}%</strong></div>`).join("")}</div></div></article>
        <article class="card"><div class="card-header"><div><h3 class="card-title">Status pengendalian penyakit</h3><p class="card-description">Ringkasan kategori pengendalian klinis sintetis</p></div></div><div class="card-body">${progressBar("Terkendali (simulasi)", controlled, count, "teal")}${progressBar("Belum terkendali (simulasi)", count - controlled, count, "amber")}</div></article>
      </section>
      <section class="card table-card" style="margin-top:16px"><div class="card-header"><div><h3 class="card-title">Hasil regresi logistik (simulasi)</h3><p class="card-description">Contoh format pelaporan; bukan inferensi statistik atau saran klinis.</p></div><span class="simulated-label">Data Simulasi</span></div><div class="table-scroll"><table><thead><tr><th>Variabel independen</th><th>Odds Ratio</th><th>IK 95%</th><th>P-value</th><th>Interpretasi simulasi</th></tr></thead><tbody><tr><td>Usia (per 10 tahun)</td><td class="number">1.24</td><td class="number">1.08 – 1.43</td><td class="number">0.003</td><td>Asosiasi positif dalam data contoh</td></tr><tr><td>Diagnosis Diabetes</td><td class="number">0.82</td><td class="number">0.66 – 1.02</td><td class="number">0.074</td><td>Tidak signifikan pada contoh</td></tr><tr><td>Status JKN aktif</td><td class="number">1.36</td><td class="number">1.11 – 1.68</td><td class="number">0.004</td><td>Asosiasi positif dalam data contoh</td></tr><tr><td>Jenis kelamin perempuan</td><td class="number">1.09</td><td class="number">0.89 – 1.34</td><td class="number">0.402</td><td>Tidak signifikan pada contoh</td></tr></tbody></table></div><div class="card-body small muted">*Ambang dan hasil pengendalian bersifat ilustratif. Data pasien sepenuhnya fiktif.</div></section>`;
  }

  function reportsPage() {
    const fromMonth = reportPeriod === "1" ? 12 : reportPeriod === "3" ? 10 : 7;
    const filtered = state.patients.filter((patient) => Number(patient.dateISO.slice(5, 7)) >= fromMonth && (reportDisease === "all" || patient.disease === reportDisease));
    const returned = filtered.filter((patient) => patient.status === "Sudah kembali").length;
    const due = filtered.filter((patient) => patient.status === "Belum kembali").length;
    const controlled = filtered.filter((patient) => patient.controlled).length;
    const periodLabel = reportPeriod === "1" ? "Desember 2026" : reportPeriod === "3" ? "Oktober – Desember 2026" : "Juli – Desember 2026";
    return `<section class="page-intro"><div><h2>Laporan CKG</h2><p>Ringkasan temuan dan kinerja tindak lanjut pasien.</p></div><div class="page-actions"><button class="btn" data-action="print-report">${icon("printer")} Cetak Laporan</button><button class="btn primary" data-action="export-report">${icon("download")} Ekspor CSV</button></div></section>
      <section class="card card-pad" style="margin-bottom:16px"><div class="form-grid"><div class="field"><label for="report-period">Periode laporan</label><select id="report-period" class="select" data-filter="report-period"><option value="6" ${reportPeriod === "6" ? "selected" : ""}>6 bulan terakhir</option><option value="3" ${reportPeriod === "3" ? "selected" : ""}>3 bulan terakhir</option><option value="1" ${reportPeriod === "1" ? "selected" : ""}>Bulan terakhir</option></select></div><div class="field"><label for="report-disease">Penyakit</label><select id="report-disease" class="select" data-filter="report-disease"><option value="all" ${reportDisease === "all" ? "selected" : ""}>Semua penyakit</option>${diseases.map((d) => `<option value="${escapeHtml(d)}" ${reportDisease === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}</select></div></div><div class="notice" style="margin-top:14px">Periode: <strong>${periodLabel}</strong> · Data bersifat sintetis, dibuat untuk demonstrasi akademik.</div></section>
      <section class="grid report-summary">
        <article class="card metric-box"><div class="metric-label">Total temuan</div><div class="metric-number number">${filtered.length}</div><div class="kpi-foot">${periodLabel}</div></article>
        <article class="card metric-box"><div class="metric-label">Sudah kembali kontrol</div><div class="metric-number number">${returned}</div><div class="kpi-foot">${filtered.length ? Math.round(returned / filtered.length * 100) : 0}% dari temuan</div></article>
        <article class="card metric-box"><div class="metric-label">Belum kembali</div><div class="metric-number number">${due}</div><div class="kpi-foot">${filtered.length ? Math.round(due / filtered.length * 100) : 0}% memerlukan tindak lanjut</div></article>
        <article class="card metric-box"><div class="metric-label">Terkendali (simulasi)</div><div class="metric-number number">${controlled}</div><div class="kpi-foot">${filtered.length ? Math.round(controlled / filtered.length * 100) : 0}% dari temuan</div></article>
      </section>
      <section class="card table-card" style="margin-top:16px"><div class="card-header"><div><h3 class="card-title">Ringkasan pasien dalam laporan</h3><p class="card-description">Baris yang diekspor mengikuti filter periode dan penyakit.</p></div></div><div class="table-scroll"><table><thead><tr><th>ID Pasien</th><th>Nama</th><th>Penyakit</th><th>Tanggal CKG</th><th>Status tindak lanjut</th><th>JKN</th></tr></thead><tbody>${filtered.slice(0, 30).map((p) => `<tr><td class="patient-id">${p.id}</td><td class="patient-name">${escapeHtml(p.name)}</td><td>${escapeHtml(p.disease)}</td><td>${p.date}</td><td>${statusBadge(p.status)}</td><td>${p.jkn}</td></tr>`).join("") || `<tr><td colspan="6"><div class="empty-state"><strong>Tidak ada data pada filter ini</strong>Ubah periode atau pilihan penyakit.</div></td></tr>`}</tbody></table></div>${filtered.length > 30 ? `<div class="pagination"><span>Pratinjau 30 dari ${filtered.length} pasien. Ekspor CSV berisi seluruh hasil filter.</span></div>` : ""}</section>`;
  }

  function settingsPage() {
    const profile = state.profile;
    return `<section class="page-intro"><div><h2>Pengaturan sistem</h2><p>Profil fasilitas dan preferensi akun prototipe.</p></div></section>
      <section class="grid settings-grid">
        <article class="card card-pad"><h3 class="card-title">Profil Puskesmas</h3><p class="card-description" style="margin-bottom:18px">Perubahan disimpan hanya pada browser ini.</p><form id="facility-form" class="form-grid">
          <div class="field span-2"><label for="facility">Nama fasilitas</label><input class="input" id="facility" name="facility" value="${escapeHtml(profile.facility || "")}" required></div>
          <div class="field"><label for="district">Kecamatan</label><input class="input" id="district" name="district" value="${escapeHtml(profile.district || "Kecamatan Harapan")}"></div>
          <div class="field"><label for="city">Kabupaten/Kota</label><input class="input" id="city" name="city" value="${escapeHtml(profile.city || "Kota Contoh")}"></div>
          <div class="field"><label for="admin-name">Nama pengguna</label><input class="input" id="admin-name" name="admin" value="${escapeHtml(profile.admin || session?.name || "Admin")}" required></div>
          <div class="field"><label for="admin-email">Email pengguna</label><input class="input" id="admin-email" name="email" type="email" value="${escapeHtml(profile.email || session?.email || "")}" required></div>
          <div class="span-2"><button class="btn primary" type="submit">Simpan Perubahan</button></div>
        </form></article>
        <article class="card card-pad"><h3 class="card-title">Akun dan preferensi</h3><p class="card-description" style="margin-bottom:10px">Pengaturan sederhana untuk prototipe.</p><div class="setting-list">
          <div class="setting-row"><div><strong>Pengingat tindak lanjut</strong><div class="small muted">Tampilkan indikator pasien yang perlu dihubungi</div></div><input class="toggle" type="checkbox" checked aria-label="Pengingat tindak lanjut"></div>
          <div class="setting-row"><div><strong>Peran akses</strong><div class="small muted">${escapeHtml(session?.role || "Administrator")} · akun demo lokal</div></div><span class="badge blue">${escapeHtml(session?.role || "Admin")}</span></div>
          <div class="setting-row"><div><strong>Privasi data</strong><div class="small muted">Dataset sintetis tersimpan di browser</div></div>${icon("lock")}</div>
          <div class="setting-row"><div><strong>Aplikasi terhubung</strong><div class="small muted">Tidak ada koneksi SATUSEHAT atau BPJS</div></div><span class="badge neutral">Lokal</span></div>
          <div style="padding-top:16px"><button class="btn danger" data-action="logout">${icon("logout")} Keluar dari akun demo</button></div>
        </div></article>
      </section>
      <section class="card card-pad" style="margin-top:16px"><h3 class="card-title">Tentang prototipe</h3><p class="card-description">CKG CareTrack merupakan demonstrasi akademik dengan data sintetis. Autentikasi, role, dan penyimpanan lokal bukan kontrol keamanan produksi. Jangan masukkan data pribadi atau data kesehatan yang sebenarnya.</p></section>`;
  }

  function usersPage() {
    const users = [
      { name: session?.name || "Admin", email: session?.email || "admin@puskesmas-contoh.id", role: session?.role || "Administrator", status: "Aktif", initials: "AD" },
      { name: "Dra. Sari Mulyani", email: "sari.mulyani@puskesmas-contoh.id", role: "Dokter", status: "Aktif", initials: "SM" },
      { name: "Budi Santoso", email: "budi.santoso@puskesmas-contoh.id", role: "Perawat", status: "Aktif", initials: "BS" },
      { name: "Rina Kurniawati", email: "rina.kurnia@puskesmas-contoh.id", role: "Koordinator CKG", status: "Nonaktif", initials: "RK" },
    ];
    return `<section class="page-intro"><div><h2>Manajemen Pengguna</h2><p>Contoh tampilan peran dan akses untuk demonstrasi antarmuka.</p></div><button class="btn blue" data-action="add-user">${icon("plus")} Tambah Pengguna</button></section>
      <div class="notice warning" style="margin-bottom:16px">Manajemen akun ini hanya simulasi antarmuka. Tidak ada akun sungguhan atau kontrol akses backend.</div>
      <section class="card table-card"><div class="table-scroll"><table><thead><tr><th>Pengguna</th><th>Email</th><th>Peran</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${users.map((user, i) => `<tr><td><span style="display:inline-flex;align-items:center;gap:8px"><span class="avatar">${user.initials}</span><span class="patient-name">${escapeHtml(user.name)}</span></span></td><td>${escapeHtml(user.email)}</td><td><span class="badge neutral">${escapeHtml(user.role)}</span></td><td><span class="badge ${user.status === "Aktif" ? "success" : "neutral"}">${user.status}</span></td><td>${i === 0 ? `<span class="muted small">Akun saat ini</span>` : `<button class="link-button" data-action="edit-user" data-name="${escapeHtml(user.name)}">Kelola</button>`}</td></tr>`).join("")}</tbody></table></div></section>
      <section class="grid settings-grid" style="margin-top:16px"><article class="card card-pad"><h3 class="card-title">Administrator</h3><p class="card-description">Akses seluruh modul prototipe, termasuk laporan, pengaturan, dan pengguna.</p></article><article class="card card-pad"><h3 class="card-title">Dokter / Perawat</h3><p class="card-description">Peran ilustratif untuk akses pemantauan pasien dan pencatatan tindak lanjut.</p></article></section>`;
  }

  function auditPage() {
    const entries = state.audit;
    return `<section class="page-intro"><div><h2>Audit Trail</h2><p>Riwayat aktivitas prototipe yang tersimpan di browser ini.</p></div><span class="badge neutral">${entries.length} aktivitas</span></section>
      <div class="notice" style="margin-bottom:16px">Catatan ini bersifat lokal dan tidak menggantikan sistem audit keamanan yang persisten atau tersertifikasi.</div>
      <section class="card table-card"><div class="table-scroll"><table><thead><tr><th>Waktu</th><th>Pengguna</th><th>Peran</th><th>Aktivitas</th><th>Detail</th></tr></thead><tbody>${entries.length ? entries.map((entry) => `<tr><td>${new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(entry.date))}</td><td class="patient-name">${escapeHtml(entry.user)}</td><td>${escapeHtml(entry.role)}</td><td><span class="badge blue">${escapeHtml(entry.action)}</span></td><td>${escapeHtml(entry.detail)}</td></tr>`).join("") : `<tr><td colspan="5"><div class="empty-state"><strong>Belum ada aktivitas</strong>Aktivitas demo, seperti login atau perubahan data, akan tercatat di sini.</div></td></tr>`}</tbody></table></div></section>`;
  }

  function detailPage() {
    const patient = state.patients.find((item) => item.id === currentPatientId);
    if (!patient) return `<button class="back-link" data-page="patients">${icon("left")} Kembali ke Data Pasien</button><div class="card card-pad empty-state"><strong>Pasien tidak ditemukan</strong>Pasien mungkin sudah dihapus dari data lokal.</div>`;
    const history = [...(patient.history || [])].sort((a, b) => dateFromDisplay(b.date) - dateFromDisplay(a.date));
    return `<button class="back-link" data-page="patients">${icon("left")} Kembali ke Data Pasien</button>
      <section class="page-intro"><div><h2>${escapeHtml(patient.name)}</h2><p class="patient-id">${patient.id} · ${escapeHtml(patient.disease)}</p></div><div class="page-actions"><button class="btn" data-action="followup" data-id="${patient.id}">${icon("plus")} Catat Tindak Lanjut</button><button class="btn primary" data-action="edit-patient" data-id="${patient.id}">${icon("edit")} Edit Pasien</button></div></section>
      <section class="grid detail-grid">
        <article class="card card-pad"><h3 class="card-title">Informasi Pasien</h3><p class="card-description" style="margin-bottom:16px">Rekam contoh dengan identitas sintetis.</p><dl class="detail-list">
          ${detail("ID Pasien", patient.id, true)}${detail("Usia", `${patient.age} tahun`)}${detail("Jenis kelamin", patient.gender)}${detail("Status JKN", patient.jkn)}${detail("Tanggal CKG", patient.date)}${detail("Status tindak lanjut", statusBadge(patient.status), false, true)}${detail("Nomor telepon", patient.phone)}${detail("Wilayah", patient.address)}
        </dl></article>
        <article class="card card-pad"><h3 class="card-title">Hasil Pemeriksaan CKG</h3><p class="card-description" style="margin-bottom:16px">Nilai ilustratif; bukan data pemeriksaan nyata.</p><dl class="detail-list">
          ${detail("Tekanan darah", `${patient.bp} mmHg`)}${detail("Glukosa darah", patient.glucose === null ? "Tidak dicatat" : `${patient.glucose} mg/dL`)}${detail("Diagnosis", escapeHtml(patient.disease))}${detail("Tata laksana", patient.treated ? "Sudah mendapatkan tata laksana" : "Belum mendapatkan tata laksana")}${detail("Kategori kendali", patient.controlled ? "Terkendali (simulasi)" : "Belum terkendali (simulasi)")}
        </dl></article>
        <article class="card card-pad"><h3 class="card-title">Status Tata Laksana</h3><p class="card-description" style="margin-bottom:15px">Status tindak lanjut yang tercatat.</p>${statusBadge(patient.status)}<p class="small muted" style="line-height:1.55">Terakhir diperbarui: ${patient.lastVisit || "Belum ada kunjungan tercatat"}. Simulasi ini tidak menggantikan catatan klinis.</p></article>
        <article class="card card-pad"><h3 class="card-title">Riwayat Tindak Lanjut</h3><p class="card-description" style="margin-bottom:15px">Catatan lokal untuk pasien ini.</p>${history.length ? `<div class="timeline">${history.map((item) => `<div class="timeline-item"><strong>${escapeHtml(item.type)} · ${escapeHtml(item.date)}</strong><p>${escapeHtml(item.note)}</p></div>`).join("")}</div>` : `<div class="empty-state"><strong>Belum ada riwayat</strong>Gunakan tombol “Catat Tindak Lanjut” untuk menambah catatan.</div>`}</article>
      </section>`;
  }

  function detail(label, value, mono = false, html = false) {
    return `<div class="detail-item"><dt>${label}</dt><dd class="${mono ? "patient-id" : ""}">${html ? value : escapeHtml(value)}</dd></div>`;
  }

  function followupPage() {
    const patient = state.patients.find((item) => item.id === currentPatientId);
    return `<button class="back-link" data-page="${patient ? "detail" : "monitoring"}">${icon("left")} Kembali</button><section class="page-intro"><div><h2>Catat Tindak Lanjut</h2><p>${patient ? `${escapeHtml(patient.name)} · ${patient.id}` : "Catat aktivitas tindak lanjut pasien."}</p></div></section>
      <section class="card card-pad" style="max-width:760px"><div class="notice warning" style="margin-bottom:16px">Form ini menyimpan catatan sintetis pada browser lokal. Jangan mencatat informasi pasien nyata.</div>${followupFormMarkup(patient)}</section>`;
  }

  function followupFormMarkup(patient) {
    return `<form id="followup-form" class="form-grid">
      <div class="field span-2"><label for="followup-patient">Pasien</label><select class="select" id="followup-patient" name="patientId" required>${option("", "Pilih pasien", patient?.id || "")}${state.patients.map((p) => option(p.id, `${p.id} · ${p.name}`, patient?.id || "")).join("")}</select></div>
      <div class="field"><label for="followup-date">Tanggal tindak lanjut</label><input class="input" id="followup-date" name="date" type="date" value="2026-12-23" required></div>
      <div class="field"><label for="followup-type">Jenis tindak lanjut</label><select class="select" id="followup-type" name="type" required><option>Kunjungan kontrol</option><option>Telepon pengingat</option><option>Kunjungan rumah</option><option>Rujukan</option><option>Edukasi kesehatan</option><option>Lainnya</option></select></div>
      <div class="field"><label for="followup-status">Status setelah tindak lanjut</label><select class="select" id="followup-status" name="status"><option>Sudah kembali</option><option>Perlu dipantau</option><option>Belum kembali</option></select></div>
      <div class="field"><label for="followup-priority">Prioritas tindak lanjut</label><select class="select" id="followup-priority" name="priority"><option>Rutin</option><option>Pantau</option><option>Sedang</option><option>Tinggi</option></select></div>
      <div class="field span-2"><label for="followup-note">Catatan singkat</label><textarea class="textarea" id="followup-note" name="note" placeholder="Masukkan catatan simulasi..." required></textarea></div>
      <div class="span-2 page-actions"><button class="btn primary" type="submit">Simpan Catatan</button><button class="btn" type="button" data-page="${patient ? "detail" : "monitoring"}">Batal</button></div>
    </form>`;
  }

  function renderPage() {
    if (!session) { renderLogin(); return; }
    let content;
    switch (currentPage) {
      case "dashboard": content = dashboardPage(); break;
      case "patients": content = patientsPage(); break;
      case "monitoring": content = monitoringPage(); break;
      case "analytics": content = analyticsPage(); break;
      case "reports": content = reportsPage(); break;
      case "settings": content = settingsPage(); break;
      case "users": content = usersPage(); break;
      case "audit": content = auditPage(); break;
      case "detail": content = detailPage(); break;
      case "followup": content = followupPage(); break;
      default: currentPage = "dashboard"; content = dashboardPage();
    }
    renderShell(content);
  }

  function navigate(page) {
    if (!pageTitles[page]) return;
    currentPage = page;
    if (page !== "detail" && page !== "followup") currentPatientId = "";
    pageNumber = 1;
    if (location.hash !== `#${page}`) history.pushState({ page }, "", `#${page}`);
    renderPage();
    window.scrollTo(0, 0);
  }

  function openModal(title, subtitle, body, options = {}) {
    closeModal();
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = "modal-backdrop";
    backdrop.innerHTML = `<section class="modal ${options.wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-header"><div><h3 id="modal-title">${title}</h3>${subtitle ? `<p>${subtitle}</p>` : ""}</div><button class="icon-btn" type="button" aria-label="Tutup dialog" data-action="close-modal">${icon("close")}</button></header><div class="modal-body">${body}</div>${options.footer || ""}</section>`;
    backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(); });
    document.body.append(backdrop);
    document.body.style.overflow = "hidden";
    modalCloseCallback = options.onClose || null;
    const focusable = backdrop.querySelector("input,select,textarea,button");
    if (focusable) focusable.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    if (backdrop) backdrop.remove();
    document.body.style.overflow = "";
    if (modalCloseCallback) modalCloseCallback();
    modalCloseCallback = null;
  }

  function patientModal(patient) {
    const editing = Boolean(patient);
    const formPatient = patient || { name: "", age: "", gender: "Perempuan", disease: diseases[0], jkn: "Aktif", status: "Belum kembali", treated: false, dateISO: "2026-12-23" };
    const body = `<form id="patient-form" class="form-grid">
      <input type="hidden" name="id" value="${escapeHtml(patient?.id || "")}">
      <div class="field span-2"><label for="patient-name">Nama pasien sintetis</label><input class="input" id="patient-name" name="name" value="${escapeHtml(formPatient.name)}" required maxlength="70"></div>
      <div class="field"><label for="patient-age">Usia</label><input class="input" id="patient-age" name="age" type="number" min="18" max="110" value="${escapeHtml(formPatient.age)}" required></div>
      <div class="field"><label for="patient-gender">Jenis kelamin</label><select class="select" id="patient-gender" name="gender"><option ${formPatient.gender === "Perempuan" ? "selected" : ""}>Perempuan</option><option ${formPatient.gender === "Laki-laki" ? "selected" : ""}>Laki-laki</option></select></div>
      <div class="field span-2"><label for="patient-disease">Penyakit</label><select class="select" id="patient-disease" name="disease">${diseases.map((d) => `<option ${d === formPatient.disease ? "selected" : ""}>${d}</option>`).join("")}</select></div>
      <div class="field"><label for="patient-jkn">Status JKN</label><select class="select" id="patient-jkn" name="jkn"><option ${formPatient.jkn === "Aktif" ? "selected" : ""}>Aktif</option><option ${formPatient.jkn === "Non-JKN" ? "selected" : ""}>Non-JKN</option></select></div>
      <div class="field"><label for="patient-date">Tanggal CKG</label><input class="input" id="patient-date" name="dateISO" type="date" value="${escapeHtml(formPatient.dateISO)}" required></div>
      <div class="field span-2"><label for="patient-status">Status tindak lanjut</label><select class="select" id="patient-status" name="status">${["Sudah kembali", "Perlu dipantau", "Belum kembali"].map((s) => `<option ${s === formPatient.status ? "selected" : ""}>${s}</option>`).join("")}</select></div>
      <div class="field span-2"><label for="patient-treated">Status tata laksana</label><select class="select" id="patient-treated" name="treated"><option value="true" ${formPatient.treated ? "selected" : ""}>Sudah mendapatkan tata laksana</option><option value="false" ${!formPatient.treated ? "selected" : ""}>Belum mendapatkan tata laksana</option></select></div>
      <div class="span-2 notice warning">Gunakan nama fiktif saja. Form ini untuk simulasi dan tidak mengamankan data medis.</div>
      <div class="span-2 page-actions"><button class="btn primary" type="submit">${editing ? "Simpan Perubahan" : "Tambah Pasien"}</button><button class="btn" type="button" data-action="close-modal">Batal</button></div>
    </form>`;
    openModal(editing ? "Edit Data Pasien" : "Tambah Pasien", "Data sintetis untuk demonstrasi aplikasi.", body, { wide: true });
  }

  function detailModal(patient) {
    if (!patient) return;
    const body = `<div class="profile-card"><span class="avatar large">${escapeHtml(patient.name.split(/\s+/).map((s) => s[0]).slice(0, 2).join("").toUpperCase())}</span><div><strong>${escapeHtml(patient.name)}</strong><div class="patient-id">${patient.id}</div>${statusBadge(patient.status)}</div></div>
      <dl class="detail-list">${detail("Usia", `${patient.age} tahun`)}${detail("Jenis kelamin", patient.gender)}${detail("Diagnosis", escapeHtml(patient.disease))}${detail("Status JKN", patient.jkn)}${detail("Tanggal CKG", patient.date)}${detail("Kontrol terakhir", patient.lastVisit || "Belum ada")}${detail("Tekanan darah", `${patient.bp} mmHg`)}${detail("Pengendalian", patient.controlled ? "Terkendali (simulasi)" : "Belum terkendali (simulasi)")}</dl>
      <div class="notice warning">Semua rekam pada prototipe merupakan data sintetis; nilai klinis tidak untuk pengambilan keputusan.</div>`;
    openModal("Detail Pasien", `${patient.id} · ${escapeHtml(patient.disease)}`, body, { wide: true, footer: `<div class="modal-footer"><button class="btn" data-action="close-modal">Tutup</button><button class="btn primary" data-action="modal-followup" data-id="${patient.id}">Catat Tindak Lanjut</button></div>` });
  }

  function followupModal(patient) {
    const form = followupFormMarkup(patient);
    openModal("Catat Tindak Lanjut", patient ? `${patient.id} · ${escapeHtml(patient.name)}` : "Pilih pasien dan catat tindak lanjut sintetis.", form, { wide: true });
  }

  function exportCsv(rows, filename, headers) {
    const csvRows = [headers, ...rows].map((row) => row.map((field) => `"${String(field ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF", csvRows], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = filename; anchor.click();
    URL.revokeObjectURL(url);
    toast(`CSV berhasil dibuat: ${filename}`);
  }

  function exportPatients(rows = filteredPatients()) {
    exportCsv(rows.map((p) => [p.id, p.name, p.age, p.gender, p.disease, p.date, p.jkn, p.status, p.lastVisit || "", p.priority]), "ckg-caretrack-data-pasien.csv", ["ID Pasien", "Nama", "Usia", "Jenis Kelamin", "Penyakit", "Tanggal CKG", "Status JKN", "Status Tindak Lanjut", "Kontrol Terakhir", "Prioritas"]);
    logAction("Ekspor CSV", `${rows.length} data pasien diekspor`);
  }

  function handlePatientSubmit(form) {
    const data = new FormData(form);
    const id = String(data.get("id") || "");
    const dateISO = String(data.get("dateISO") || "");
    const parsedDate = parseISODate(dateISO);
    if (!parsedDate) { toast("Tanggal CKG tidak valid."); return; }
    if (id) {
      const patient = state.patients.find((p) => p.id === id);
      if (!patient) { toast("Pasien tidak ditemukan. Perubahan tidak disimpan."); return; }
      patient.name = String(data.get("name")).trim();
      patient.age = Number(data.get("age"));
      patient.gender = String(data.get("gender"));
      patient.disease = String(data.get("disease"));
      patient.jkn = String(data.get("jkn"));
      patient.status = String(data.get("status"));
      patient.treated = data.get("treated") === "true";
      patient.dateISO = dateISO;
      patient.date = formatDate(parsedDate);
      logAction("Edit data pasien", `${patient.id} · ${patient.name}`);
      toast("Data pasien berhasil diperbarui.");
    } else {
      const number = Math.max(...state.patients.map((p) => Number(p.id.slice(-4)) || 0)) + 1;
      const patient = {
        id: `CKG-2026-${String(number).padStart(4, "0")}`,
        name: String(data.get("name")).trim(), age: Number(data.get("age")),
        gender: String(data.get("gender")), disease: String(data.get("disease")),
        jkn: String(data.get("jkn")), status: String(data.get("status")),
        treated: data.get("treated") === "true",
        dateISO, date: formatDate(parsedDate), lastVisit: "", controlled: false,
        bp: "—", glucose: null, priority: "Tinggi", phone: "—", address: "Belum diisi", history: [],
      };
      state.patients.unshift(patient);
      logAction("Tambah pasien", `${patient.id} · ${patient.name}`);
      toast("Pasien sintetis berhasil ditambahkan.");
    }
    persist();
    closeModal();
    navigate(currentPage === "detail" ? "detail" : "patients");
  }

  function handleFollowupSubmit(form) {
    const data = new FormData(form);
    const patient = state.patients.find((p) => p.id === data.get("patientId"));
    if (!patient) { toast("Pilih pasien yang valid sebelum menyimpan."); return; }
    const rawDate = String(data.get("date"));
    const parsedDate = parseISODate(rawDate);
    if (!parsedDate) { toast("Tanggal tindak lanjut tidak valid."); return; }
    const date = formatDate(parsedDate);
    const note = String(data.get("note") || "").trim();
    if (!note) { toast("Catatan singkat wajib diisi."); return; }
    patient.history = patient.history || [];
    patient.history.unshift({ date, type: String(data.get("type")), note });
    patient.status = String(data.get("status"));
    patient.priority = String(data.get("priority"));
    patient.lastVisit = patient.status === "Belum kembali" ? patient.lastVisit : date;
    logAction("Catat tindak lanjut", `${patient.id} · ${data.get("type")} · status ${patient.status}`);
    persist();
    const isModal = Boolean(form.closest(".modal"));
    closeModal();
    toast("Catatan tindak lanjut berhasil disimpan.");
    if (!isModal) navigate(currentPage === "detail" ? "detail" : "monitoring");
    else renderPage();
  }

  function saveSettings(form) {
    const data = new FormData(form);
    state.profile = {
      ...state.profile,
      facility: String(data.get("facility")).trim(),
      district: String(data.get("district")).trim(),
      city: String(data.get("city")).trim(),
      admin: String(data.get("admin")).trim(),
      email: String(data.get("email")).trim(),
    };
    if (session) {
      session.name = state.profile.admin;
      session.email = state.profile.email;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
    persist();
    logAction("Perbarui pengaturan", `Profil ${state.profile.facility} diperbarui`);
    toast("Pengaturan berhasil disimpan di browser ini.");
    renderPage();
  }

  function handleAction(action, target) {
    const id = target.dataset.id || "";
    const patient = id ? state.patients.find((p) => p.id === id) : null;
    switch (action) {
      case "toggle-menu": {
        document.getElementById("sidebar")?.classList.toggle("open");
        document.getElementById("mobile-backdrop")?.classList.toggle("hidden");
        break;
      }
      case "patient-page": pageNumber = Math.max(1, pageNumber + Number(target.dataset.step)); renderPage(); break;
      case "detail":
        if (!patient) return toast("Pasien tidak ditemukan.");
        currentPatientId = id; navigate("detail"); break;
      case "followup":
        if (id) {
          currentPatientId = id;
          followupModal(patient);
        } else {
          currentPatientId = "";
          navigate("followup");
        }
        break;
      case "modal-followup":
        currentPatientId = id; closeModal(); followupModal(patient); break;
      case "add-patient": patientModal(null); break;
      case "edit-patient":
        if (!patient) return toast("Pasien tidak ditemukan.");
        patientModal(patient); break;
      case "close-modal": closeModal(); break;
      case "export-patients": exportPatients(); break;
      case "export-report": {
        const fromMonth = reportPeriod === "1" ? 12 : reportPeriod === "3" ? 10 : 7;
        const rows = state.patients.filter((p) => Number(p.dateISO.slice(5, 7)) >= fromMonth && (reportDisease === "all" || p.disease === reportDisease));
        exportCsv(rows.map((p) => [p.id, p.name, p.disease, p.date, p.status, p.jkn, p.controlled ? "Terkendali (simulasi)" : "Belum terkendali (simulasi)"]), "ckg-caretrack-laporan.csv", ["ID Pasien", "Nama", "Penyakit", "Tanggal CKG", "Status Tindak Lanjut", "JKN", "Status Kendali (Simulasi)"]);
        logAction("Ekspor laporan CSV", `${rows.length} pasien · periode ${reportPeriod} bulan`);
        break;
      }
      case "print-report": window.print(); logAction("Cetak laporan", "Pratinjau cetak laporan dibuka"); break;
      case "go-reports": navigate("reports"); break;
      case "logout": {
        logAction("Keluar", "Akun demo keluar");
        sessionStorage.removeItem(SESSION_KEY); session = null; currentPage = "dashboard";
        renderPage(); toast("Anda telah keluar dari akun demo."); break;
      }
      case "toggle-password": {
        const input = document.getElementById("login-password");
        if (input) { input.type = input.type === "password" ? "text" : "password"; target.textContent = input.type === "password" ? "Tampilkan" : "Sembunyikan"; }
        break;
      }
      case "add-user": openUserModal(); break;
      case "edit-user": openUserModal(target.dataset.name || "Pengguna"); break;
      default: break;
    }
  }

  function openUserModal(name = "") {
    const edit = Boolean(name);
    const body = `<form id="user-form" class="form-grid"><div class="field span-2"><label for="user-name">Nama pengguna</label><input class="input" id="user-name" name="name" value="${escapeHtml(edit ? name : "")}" required></div><div class="field span-2"><label for="user-email">Email demo</label><input class="input" id="user-email" name="email" type="email" placeholder="nama@puskesmas-contoh.id" required></div><div class="field"><label for="user-role">Peran simulasi</label><select class="select" id="user-role" name="role"><option>Administrator</option><option>Dokter</option><option>Perawat</option><option>Koordinator CKG</option></select></div><div class="field"><label for="user-state">Status</label><select class="select" id="user-state" name="status"><option>Aktif</option><option>Nonaktif</option></select></div><div class="span-2 notice warning">Form ini hanya simulasi; tidak membuat akun atau kredensial sungguhan.</div><div class="span-2 page-actions"><button class="btn primary" type="submit">${edit ? "Simpan Perubahan" : "Tambah Pengguna"}</button><button class="btn" type="button" data-action="close-modal">Batal</button></div></form>`;
    openModal(edit ? "Kelola Pengguna" : "Tambah Pengguna", "Tampilan contoh role untuk prototipe lokal.", body);
  }

  document.addEventListener("click", (event) => {
    if (event.target.id === "mobile-backdrop") {
      document.getElementById("sidebar")?.classList.remove("open");
      event.target.classList.add("hidden");
      return;
    }
    const pageLink = event.target.closest("[data-page]");
    if (pageLink) {
      event.preventDefault();
      navigate(pageLink.dataset.page);
      document.getElementById("sidebar")?.classList.remove("open");
      document.getElementById("mobile-backdrop")?.classList.add("hidden");
      return;
    }
    const actionTarget = event.target.closest("[data-action]");
    if (actionTarget) { event.preventDefault(); handleAction(actionTarget.dataset.action, actionTarget); return; }
    const filterTab = event.target.closest("[data-monitor-filter]");
    if (filterTab) { monitoringFilter = filterTab.dataset.monitorFilter; renderPage(); }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.dataset.filter === "search") { patientFilters.search = target.value; pageNumber = 1; renderPagePreservingFocus(target, "search"); }
    if (target.dataset.filter === "monitoring-search") { monitoringSearch = target.value; renderPagePreservingFocus(target, "monitoring-search"); }
  });

  function renderPagePreservingFocus(target, key) {
    const start = target.selectionStart;
    renderPage();
    const replacement = document.querySelector(`[data-filter="${key}"]`);
    if (replacement) { replacement.focus(); replacement.setSelectionRange(start, start); }
  }

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.dataset.filter === "disease" || target.dataset.filter === "status" || target.dataset.filter === "jkn" || target.dataset.filter === "month") {
      patientFilters[target.dataset.filter] = target.value; pageNumber = 1; renderPage();
    }
    if (target.dataset.filter === "report-period") { reportPeriod = target.value; renderPage(); }
    if (target.dataset.filter === "report-disease") { reportDisease = target.value; renderPage(); }
  });

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const formId = form.getAttribute("id");
    if (formId === "login-form") {
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      if (!email || !password) return toast("Isi email dan kata sandi demo.");
      session = { email, role: document.getElementById("login-role").value, name: email === (state.profile.email || "admin@puskesmas-contoh.id") ? state.profile.admin || "Admin" : email.split("@")[0] };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
      logAction("Masuk", `Masuk sebagai ${session.role}`);
      navigate("dashboard");
    } else if (formId === "patient-form") handlePatientSubmit(form);
    else if (formId === "followup-form") handleFollowupSubmit(form);
    else if (formId === "facility-form") saveSettings(form);
    else if (formId === "user-form") {
      const data = new FormData(form);
      logAction("Simulasi manajemen pengguna", `${data.get("name")} · ${data.get("role")}`);
      closeModal(); toast("Perubahan simulasi pengguna dicatat di audit trail.");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches("[data-global-search]")) {
      const query = event.target.value.trim();
      if (query) {
        event.preventDefault();
        patientFilters.search = query;
        navigate("patients");
      }
    }
    if (event.key === "Escape") {
      closeModal();
      document.getElementById("sidebar")?.classList.remove("open");
      document.getElementById("mobile-backdrop")?.classList.add("hidden");
    }
  });

  window.addEventListener("popstate", () => {
    const page = location.hash.slice(1);
    if (pageTitles[page]) { currentPage = page; renderPage(); }
  });

  const initialPage = location.hash.slice(1);
  if (pageTitles[initialPage]) currentPage = initialPage;
  renderPage();
})();

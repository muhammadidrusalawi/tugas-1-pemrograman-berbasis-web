import { getUser, login, logout } from "./auth.js";
import {
  getTrackingKeyword,
  searchTracking,
  setTrackingKeyword,
} from "./tracking.js";
import { getAllBahanAjar, tambahBahanAjar } from "./stock.js";

document.addEventListener("DOMContentLoaded", () => {
  // Login Form
  const form = document.getElementById("loginForm");
  if (form != null) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      login(email, password);
    });
  }

  // User Menu Dropdown
  const DropdownMenu = document.getElementById("userMenuDropdown");
  if (DropdownMenu) {
    const user = getUser();
    if (!user) {
      window.location.href = "index.html";
    }

    DropdownMenu.innerHTML = `
        <button id="userBtn" class="dropdown-button">
            ${user.nama[0].toUpperCase()}
        </button>
        <div id="userDropdown" class="dropdown-menu" style="display:none;">
            <div style="padding:12px; border-bottom:1px solid #eee;">
                <strong>${user.nama}</strong><br>
                <small>${user.email}</small>
            </div>
            <button class="logout-button" id="dropdownLogoutBtn">
                Logout
            </button>
        </div>
    `;

    const btn = document.getElementById("userBtn");
    const dropdown = document.getElementById("userDropdown");
    const logoutDropdown = document.getElementById("dropdownLogoutBtn");
    const logoutSidebar = document.getElementById("sidebarLogoutBtn");

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
    });

    if (logoutDropdown) {
      logoutDropdown.addEventListener("click", logout);
    }

    if (logoutSidebar) {
      logoutSidebar.addEventListener("click", logout);
    }

    document.addEventListener("click", () => {
      dropdown.style.display = "none";
    });
  }

  // Mobile Nav
  const hamburger = document.getElementById("hamburgerBtn");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("active");
    if (hamburger) hamburger.classList.add("active");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
    if (hamburger) hamburger.classList.remove("active");
  }

  if (hamburger) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (sidebar.classList.contains("open")) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeSidebar);
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 769) {
      closeSidebar();
    }
  });

  // Greeting Card
  const user = getUser();
  if (user && location.pathname.includes("dashboard.html")) {
    const now = new Date();

    const hour = now.getHours();
    let greeting = "Selamat Pagi";

    if (hour >= 12 && hour < 15) greeting = "Selamat Siang";
    else if (hour >= 15 && hour < 19) greeting = "Selamat Sore";
    else if (hour >= 19) greeting = "Selamat Malam";

    const card = document.createElement("div");
    card.className = "greeting-card";

    card.innerHTML = `
    <div class="greeting-container">
      <div>
        <div class="greeting-title">
          ${greeting}, ${user.nama}
        </div>

        <div class="greeting-text">
          Semoga harimu lancar dan produktif.
        </div>
      </div>

      <div>
        <div class="greeting-time" id="liveClock"></div>
        <div class="greeting-date" id="liveDate"></div>
      </div>
    </div>
  `;

    document.getElementById("greetingContainer").prepend(card);

    function updateClock() {
      const now = new Date();

      const jam = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const tanggal = now.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      document.getElementById("liveClock").textContent = jam;
      document.getElementById("liveDate").textContent = tanggal;
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  // Tracking
  const trackingList = document.getElementById("tracking-list");
  const input = document.getElementById("trackingInput");
  const button = document.getElementById("trackingSearchBtn");
  const illustrationEl = document.getElementById("emptyIllustration");

  if (trackingList) {
    trackingList.innerHTML = "";

    const keyword = getTrackingKeyword();
    input.value = keyword;

    if (keyword === "") {
      if (illustrationEl) illustrationEl.style.display = "flex";
    } else {
      if (illustrationEl) illustrationEl.style.display = "none";
      renderTracking(searchTracking(keyword));
    }

    button?.addEventListener("click", handleSearch);
    input?.addEventListener("keyup", (e) => {
      if (e.key === "Enter") {
        handleSearch();
      }
    });
  }

  function handleSearch() {
    const keyword = input.value.trim();
    setTrackingKeyword(keyword);

    if (keyword === "") {
      trackingList.innerHTML = "";
      return;
    }

    if (illustrationEl) illustrationEl.style.display = "none";

    renderTracking(searchTracking(keyword));
  }

  function renderTracking(data) {
    if (!data || data.length === 0) {
      trackingList.innerHTML = `
      <div>
        Tidak ada hasil untuk nomor DO yang dimasukkan.
      </div>
    `;
      return;
    }

    trackingList.innerHTML = data
      .map(
        (item) => `
      <div class="tracking-card">
        <div class="tracking-header">
          <div><span class="tracking-label">Nomor DO</span><div class="tracking-value">${item.nomorDO}</div></div>
          <div><span class="tracking-label">Status</span><div class="tracking-status">${item.status}</div></div>
        </div>
        <hr class="tracking-divider">
        <div class="tracking-details">
          <div>
              <div class="tracking-label">Nama</div>
              <div class="tracking-value">${item.nama}</div>
          </div>
          <div>
              <div class="tracking-label">Ekspedisi</div>
              <div class="tracking-value">${item.ekspedisi}</div>
          </div>
          <div>
              <div class="tracking-label">Tanggal Kirim</div>
              <div class="tracking-value">
                ${new Date(item.tanggalKirim).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
          </div>
          <div>
              <div class="tracking-label">Paket</div>
              <div class="tracking-value">${item.paket}</div>
          </div>
          <div>
              <div class="tracking-label">Total</div>
              <div class="tracking-value">${item.total}</div>
          </div>
        </div>
        <hr class="tracking-divider">
        <div class="tracking-journey" style="margin-bottom: 1rem;"><b>Riwayat Perjalanan</b></div>
        <div class="tracking-steps">
            ${item.perjalanan
              .map(
                (step) => `
                 <div class="tracking-step">
                     <div class="tracking-step-dot"></div>
                     <div class="tracking-step-time">${step.waktu}</div>
                     <div class="tracking-step-desc">${step.keterangan}</div>
                </div>
            `,
              )
              .join("")}
        </div>
      </div>
      `,
      )
      .join("");
  }

  // Stock
  const stockContainer = document.getElementById("list-data");
  if (stockContainer) {
    if (!document.getElementById("modalAnimasi")) {
      const style = document.createElement("style");
      style.id = "modalAnimasi";
      style.textContent = `@keyframes modalPop{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}`;
      document.head.appendChild(style);
    }

    function renderBahanAjar() {
      const data = getAllBahanAjar();
      stockContainer.innerHTML = data
        .map(
          (item, index) => `
          <div class="book-card" data-index="${index}">
            <img src="${item.cover}" alt="${item.namaBarang}">
          </div>
        `,
        )
        .join("");
      document.querySelectorAll(".book-card").forEach((card) => {
        card.addEventListener("click", () => {
          const idx = card.dataset.index;
          if (idx !== undefined) showDetailModal(data[idx]);
        });
      });
    }

    function showDetailModal(item) {
      const modalLama = document.getElementById("modalDetailBahan");
      if (modalLama) modalLama.remove();

      const backdrop = document.createElement("div");
      backdrop.id = "modalDetailBahan";
      backdrop.style.cssText = `position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:10001;`;
      const modal = document.createElement("div");
      modal.style.cssText = `background:white; border-radius:16px; width:90%; max-width:500px; font-family:'Inter',sans-serif; box-shadow:0 20px 40px rgba(0,0,0,0.2); animation:modalPop 0.2s ease; max-height:90vh; overflow-y:auto;`;
      modal.innerHTML = `
        <div style="padding:1rem 1.5rem; border-bottom:1px solid #e5e7eb; display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0;">Detail Bahan Ajar</h3>
          <button id="closeDetailBtn" style="background:none; border:none; font-size:1.5rem; cursor:pointer;">&times;</button>
        </div>
        <div style="padding:1.5rem;">
          <div style="display:flex; gap:1rem; margin-bottom:1rem;">
            <img src="${item.cover}" style="width:100px; height:120px; object-fit:cover; border-radius:8px;">
            <div><div style="font-weight:bold;">${item.namaBarang}</div><div style="font-size:0.8rem; color:#6b7280;">${item.kodeBarang}</div></div>
          </div>
          <table style="width:100%; font-size:0.85rem;">
            <tr><td style="padding:6px 0; font-weight:500;">Kode Lokasi</td><td style="padding:6px 0;">${item.kodeLokasi}</td></tr>
            <tr><td style="padding:6px 0; font-weight:500;">Jenis Barang</td><td style="padding:6px 0;">${item.jenisBarang}</td></tr>
            <tr><td style="padding:6px 0; font-weight:500;">Edisi</td><td style="padding:6px 0;">${item.edisi}</td></tr>
            <tr><td style="padding:6px 0; font-weight:500;">Stok</td><td style="padding:6px 0;">${item.stok}</td></tr>
          </table>
        </div>
        <div style="padding:1rem 1.5rem; border-top:1px solid #e5e7eb; text-align:right;">
          <button id="tutupDetailBtn" style="padding:6px 16px; background:#2563eb; color:white; border:none; border-radius:30px;">Tutup</button>
        </div>
      `;
      backdrop.appendChild(modal);
      document.body.appendChild(backdrop);

      const closeModal = () => backdrop.remove();
      modal.querySelector("#closeDetailBtn").onclick = closeModal;
      modal.querySelector("#tutupDetailBtn").onclick = closeModal;
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
      };
    }

    function showTambahModal() {
      const modalLama = document.getElementById("modalTambahBahan");
      if (modalLama) modalLama.remove();

      const backdrop = document.createElement("div");
      backdrop.id = "modalTambahBahan";
      backdrop.style.cssText = `position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:10000;`;
      const modal = document.createElement("div");
      modal.style.cssText = `background:white; border-radius:16px; width:90%; max-width:500px; font-family:'Inter',sans-serif; box-shadow:0 20px 40px rgba(0,0,0,0.2); animation:modalPop 0.2s ease; max-height:90vh; overflow-y:auto;`;
      modal.innerHTML = `
        <div style="padding:1rem 1.5rem; border-bottom:1px solid #e5e7eb;"><h3 style="margin:0;">Tambah Bahan Ajar Baru</h3></div>
        <div style="padding:1.5rem;">
          <label style="display:block; margin-bottom:4px;">Kode Lokasi</label>
          <input id="kodeLokasi" placeholder="0TMP01" style="width:100%; padding:8px; margin-bottom:12px; border:1px solid #ccc; border-radius:8px;">
          <label style="display:block; margin-bottom:4px;">Kode Barang</label>
          <input id="kodeBarang" placeholder="ASIP4301" style="width:100%; padding:8px; margin-bottom:12px; border:1px solid #ccc; border-radius:8px;">
          <label style="display:block; margin-bottom:4px;">Nama Barang *</label>
          <input id="namaBarang" placeholder="Wajib diisi" style="width:100%; padding:8px; margin-bottom:12px; border:1px solid #ccc; border-radius:8px;">
          <label style="display:block; margin-bottom:4px;">Jenis Barang</label>
          <input id="jenisBarang" placeholder="BMP" style="width:100%; padding:8px; margin-bottom:12px; border:1px solid #ccc; border-radius:8px;">
          <label style="display:block; margin-bottom:4px;">Edisi</label>
          <input id="edisi" placeholder="1" style="width:100%; padding:8px; margin-bottom:12px; border:1px solid #ccc; border-radius:8px;">
          <label style="display:block; margin-bottom:4px;">Stok</label>
          <input id="stok" type="number" value="1" style="width:100%; padding:8px; margin-bottom:12px; border:1px solid #ccc; border-radius:8px;">
          <label style="display:block; margin-bottom:4px;">Cover URL</label>
          <input id="cover" placeholder="img/cover.jpg" style="width:100%; padding:8px; border:1px solid #ccc; border-radius:8px;">
        </div>
        <div style="padding:1rem 1.5rem; border-top:1px solid #e5e7eb; display:flex; justify-content:flex-end; gap:8px;">
          <button id="btnBatal" style="padding:6px 16px; background:#f3f4f6; border:none; border-radius:30px;">Batal</button>
          <button id="btnSimpan" style="padding:6px 16px; background:#2563eb; color:white; border:none; border-radius:30px;">Simpan</button>
        </div>
      `;
      backdrop.appendChild(modal);
      document.body.appendChild(backdrop);

      const closeModal = () => backdrop.remove();
      modal.querySelector("#btnBatal").onclick = closeModal;
      modal.querySelector("#btnSimpan").onclick = () => {
        const kodeLokasi = document.getElementById("kodeLokasi").value.trim();
        const kodeBarang = document.getElementById("kodeBarang").value.trim();
        const namaBarang = document.getElementById("namaBarang").value.trim();
        const jenisBarang = document.getElementById("jenisBarang").value.trim();
        const edisi = document.getElementById("edisi").value.trim();
        const stok = parseInt(document.getElementById("stok").value) || 0;
        let cover = document.getElementById("cover").value.trim();

        if (!namaBarang) return alert("Nama Barang wajib diisi!");
        if (!kodeLokasi) return alert("Kode Lokasi wajib diisi");
        if (!kodeBarang) return alert("Kode Barang wajib diisi");
        if (!cover) cover = "https://ui.shadcn.com/placeholder.svg";

        tambahBahanAjar({
          kodeLokasi,
          kodeBarang,
          namaBarang,
          jenisBarang: jenisBarang || "BMP",
          edisi: edisi || "1",
          stok,
          cover,
        });
        renderBahanAjar();
        closeModal();
      };
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
      };
    }

    const tombolTambah = document.querySelector(".add-book");
    if (tombolTambah) tombolTambah.addEventListener("click", showTambahModal);

    renderBahanAjar();
  }
});

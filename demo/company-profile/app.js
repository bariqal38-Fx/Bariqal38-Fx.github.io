// Ikon dipilih bergiliran karena data layanan di database tidak menyimpan ikon.
const IKON_LAYANAN = ["💻", "📱", "💡", "📈", "🎨", "⚙️"];

async function muatLayanan() {
  const wadah = document.querySelector("#daftar-layanan");
  try {
    const res = await fetch("/api/services");
    if (!res.ok) throw new Error("Gagal memuat layanan");
    const data = await res.json();

    wadah.innerHTML = "";
    if (data.length === 0) wadah.textContent = "Belum ada layanan.";
    data.forEach((item, i) => {
      const kartu = document.createElement("article");
      kartu.className = "kartu kartu-layanan";

      const ikon = document.createElement("span");
      ikon.className = "ikon";
      ikon.setAttribute("aria-hidden", "true");
      ikon.textContent = IKON_LAYANAN[i % IKON_LAYANAN.length];

      // textContent, bukan innerHTML: teks dari database tidak dijalankan sebagai HTML (cegah XSS).
      const judul = document.createElement("h3");
      judul.textContent = item.nama;
      const isi = document.createElement("p");
      isi.textContent = item.deskripsi ?? "";

      kartu.append(ikon, judul, isi);
      wadah.append(kartu);
    });
  } catch (err) {
    const defaultServices = [
      { nama: "Pembuatan Website", deskripsi: "Website company profile, landing page, dan toko online yang cepat dan responsif." },
      { nama: "Aplikasi Mobile & Web", deskripsi: "Solusi sistem informasi dan aplikasi kustom sesuai kebutuhan bisnis Anda." },
      { nama: "Konsultasi IT", deskripsi: "Pendampingan arsitektur sistem, integrasi API, dan keamanan data perusahaan." },
    ];
    let fallback = defaultServices;
    try {
      const saved = JSON.parse(localStorage.getItem("demo_company_services") || "null");
      if (Array.isArray(saved) && saved.length) fallback = saved;
    } catch {}
    wadah.innerHTML = "";
    fallback.forEach((item, i) => {
      const kartu = document.createElement("article");
      kartu.className = "kartu kartu-layanan";
      const ikon = document.createElement("span");
      ikon.className = "ikon";
      ikon.setAttribute("aria-hidden", "true");
      ikon.textContent = IKON_LAYANAN[i % IKON_LAYANAN.length];
      const judul = document.createElement("h3");
      judul.textContent = item.nama;
      const isi = document.createElement("p");
      isi.textContent = item.deskripsi;
      kartu.append(ikon, judul, isi);
      wadah.append(kartu);
    });
  }
}

// Menu HP: tombol garis tiga membuka/menutup navigasi.
const tombolMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

function aturMenu(buka) {
  menu.classList.toggle("terbuka", buka);
  tombolMenu.setAttribute("aria-expanded", String(buka));
  tombolMenu.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
}

tombolMenu.addEventListener("click", () =>
  aturMenu(!menu.classList.contains("terbuka")),
);
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") aturMenu(false);
});

document.querySelector("#tahun").textContent = new Date().getFullYear();
muatLayanan();

// Status login: kalau sudah login, ganti link "Masuk" jadi email + tombol Keluar.
let userLogin = null;
try {
  userLogin = JSON.parse(localStorage.getItem("user"));
} catch {
  userLogin = null; // data rusak → anggap belum login
}
const linkMasuk = document.querySelector("#link-masuk");
if (linkMasuk && userLogin?.email) {
  const email = document.createElement("span");
  email.className = "max-w-[160px] truncate font-medium text-teks-lembut";
  email.title = userLogin.email;
  email.textContent = userLogin.email; // textContent, bukan innerHTML: aman dari XSS

  const adminLink = document.createElement("a");
  adminLink.href = "admin.html";
  adminLink.textContent = "Admin";
  adminLink.className = "font-medium text-utama hover:underline";

  const tombolKeluar = document.createElement("button");
  tombolKeluar.type = "button";
  tombolKeluar.textContent = "Keluar";
  tombolKeluar.className =
    "cursor-pointer rounded-full border-2 border-slate-300 bg-white px-[1.1rem] py-2 font-semibold text-teks transition duration-150 hover:border-utama hover:text-utama";
  tombolKeluar.addEventListener("click", () => {
    localStorage.removeItem("user"); // hapus info login dari browser
    window.location.reload(); // navbar kembali menampilkan "Masuk"
  });

  linkMasuk.replaceWith(email, adminLink, tombolKeluar);
}

const formKontak = document.querySelector("#form-kontak");
const statusKontak = document.querySelector("#status-kontak");
if (formKontak && statusKontak) {
  formKontak.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = formKontak.nama.value.trim();
    const emailKontak = formKontak.email.value.trim();
    const isi = formKontak.isi.value.trim();
    if (!nama || !emailKontak || !isi) {
      statusKontak.textContent = "Mohon lengkapi semua kolom.";
      statusKontak.className = "gagal";
      return;
    }
    statusKontak.textContent = `Terima kasih ${nama}, pesan Anda berhasil dikirim!`;
    statusKontak.className = "berhasil";
    formKontak.reset();
  });
}

const form = document.querySelector("#form-layanan");
const tabel = document.querySelector("#tabel-layanan");
const statusAdmin = document.querySelector("#status-admin");
const tombolSimpan = document.querySelector("#tombol-simpan");
const tombolBatal = document.querySelector("#tombol-batal");

function modeTambah() {
  form.reset();
  form.elements.id.value = "";
  tombolSimpan.textContent = "Tambah";
  tombolBatal.hidden = true;
}

function modeUbah(item) {
  form.elements.id.value = item.id;
  form.elements.nama.value = item.nama;
  form.elements.deskripsi.value = item.deskripsi ?? "";
  tombolSimpan.textContent = "Simpan Perubahan";
  tombolBatal.hidden = false;
  form.elements.nama.focus();
}

const DEFAULT_DEMO_SERVICES = [
  { id: 1, nama: "Pembuatan Website", deskripsi: "Website company profile, landing page, dan toko online yang cepat dan responsif." },
  { id: 2, nama: "Aplikasi Mobile & Web", deskripsi: "Solusi sistem informasi dan aplikasi kustom sesuai kebutuhan bisnis Anda." },
  { id: 3, nama: "Konsultasi IT", deskripsi: "Pendampingan arsitektur sistem, integrasi API, dan keamanan data perusahaan." },
];

function getDemoServices() {
  try {
    const raw = JSON.parse(localStorage.getItem("demo_company_services") || "null");
    if (Array.isArray(raw)) return raw;
  } catch {}
  localStorage.setItem("demo_company_services", JSON.stringify(DEFAULT_DEMO_SERVICES));
  return [...DEFAULT_DEMO_SERVICES];
}

function saveDemoServices(items) {
  localStorage.setItem("demo_company_services", JSON.stringify(items));
}

async function muatLayanan() {
  let data = null;
  try {
    const res = await fetch("/api/services");
    const ct = res.headers.get("content-type") || "";
    if (res.ok && ct.includes("application/json")) {
      data = await res.json();
    }
  } catch {}
  if (!data) data = getDemoServices();

  tabel.innerHTML = "";
  data.forEach((item) => {
    const baris = document.createElement("tr");
    const nama = document.createElement("td");
    nama.textContent = item.nama;
    const deskripsi = document.createElement("td");
    deskripsi.textContent = item.deskripsi ?? "";

    const aksi = document.createElement("td");
    const ubah = document.createElement("button");
    ubah.textContent = "Ubah";
    ubah.addEventListener("click", () => modeUbah(item));
    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.addEventListener("click", () => hapusLayanan(item));
    aksi.append(ubah, " ", hapus);

    baris.append(nama, deskripsi, aksi);
    tabel.append(baris);
  });
}

async function hapusLayanan(item) {
  if (!confirm(`Hapus layanan "${item.nama}"?`)) return;
  try {
    const res = await fetch(`/api/services/${item.id}`, { method: "DELETE" });
    const ct = res.headers.get("content-type") || "";
    if (!res.ok && ct.includes("application/json")) {
      throw new Error((await res.json()).error);
    }
    if (!res.ok) {
      saveDemoServices(getDemoServices().filter((x) => x.id !== item.id));
    }
    statusAdmin.textContent = "Layanan dihapus.";
    modeTambah();
    muatLayanan();
  } catch (err) {
    statusAdmin.textContent = err.message || "Gagal menghapus layanan.";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const { id, ...data } = Object.fromEntries(new FormData(form));
  try {
    const res = await fetch(id ? `/api/services/${id}` : "/api/services", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const ct = res.headers.get("content-type") || "";
    if (!res.ok && ct.includes("application/json")) {
      throw new Error((await res.json()).error);
    }
    if (!res.ok) {
      const items = getDemoServices();
      if (id) {
        const idx = items.findIndex((x) => x.id === Number(id));
        if (idx !== -1) items[idx] = { ...items[idx], ...data };
      } else {
        items.push({ id: Date.now(), ...data });
      }
      saveDemoServices(items);
    }
    statusAdmin.textContent = id
      ? "Layanan diperbarui."
      : "Layanan ditambahkan.";
    modeTambah();
    muatLayanan();
  } catch (err) {
    statusAdmin.textContent = err.message || "Gagal menyimpan layanan.";
  }
});

tombolBatal.addEventListener("click", modeTambah);

muatLayanan();

// Dipakai oleh register.html dan login.html.
// Data dikirim ke backend (Express + Prisma), lalu disimpan ke MySQL.
const form = document.querySelector("#form-register, #form-login");
const status = document.querySelector("#status-auth");
const tombol = form.querySelector('button[type="submit"]');

function tampil(pesan, berhasil) {
  status.textContent = pesan;
  status.className = berhasil ? "berhasil" : "gagal";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  const password = form.password.value;

  // Khusus halaman registrasi: pastikan password diketik dua kali dengan sama
  if (form.id === "form-register" && password !== form.konfirmasi.value) {
    tampil("Password dan ulangi password tidak sama.", false);
    return;
  }

  const jalur = form.id === "form-register" ? "/api/auth/register" : "/api/auth/login";
  tombol.disabled = true;
  tampil("Memproses...", true);
  try {
    const res = await fetch(jalur, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Terjadi kesalahan");

    if (form.id === "form-register") {
      tampil("Registrasi berhasil! Mengalihkan ke halaman masuk...", true);
      setTimeout(() => (window.location.href = "login.html"), 1200);
    } else {
      // Simpan info login di browser (tanpa password) supaya halaman lain tahu siapa yang masuk
      localStorage.setItem("user", JSON.stringify(data.user));
      tampil(`Login berhasil! Halo, ${data.user.email}`, true);
      setTimeout(() => (window.location.href = "/"), 1200);
    }
  } catch (err) {
    tampil(err.message, false);
  } finally {
    tombol.disabled = false;
  }
});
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
    let data = null;
    try {
      const res = await fetch(jalur, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        data = await res.json();
        if (!res.ok) throw new Error(data.error || "Terjadi kesalahan");
      }
    } catch (netErr) {
      if (netErr instanceof SyntaxError || netErr.name === "TypeError") {
        data = null;
      } else {
        throw netErr;
      }
    }

    // Fallback mode statis (GitHub Pages tanpa backend Express)
    if (!data) {
      const users = JSON.parse(localStorage.getItem("demo_company_users") || "[]");
      const key = email.toLowerCase();
      const enc = new TextEncoder().encode(password);
      const hashBuf = await crypto.subtle.digest("SHA-256", enc);
      const passHash = Array.from(new Uint8Array(hashBuf)).map((b) => b.toString(16).padStart(2, "0")).join("");

      if (form.id === "form-register") {
        if (password.length < 6) throw new Error("Password minimal 6 karakter");
        if (users.some((u) => u.email === key)) throw new Error("Email sudah terdaftar");
        users.push({ id: Date.now(), email: key, passHash });
        localStorage.setItem("demo_company_users", JSON.stringify(users));
        data = { user: { email: key } };
      } else {
        const found = users.find((u) => u.email === key && u.passHash === passHash);
        if (!found) throw new Error("Email atau password salah (daftar dulu di halaman Buat Akun)");
        data = { user: { id: found.id, email: found.email } };
      }
    }

    if (form.id === "form-register") {
      tampil("Registrasi berhasil! Mengalihkan ke halaman masuk...", true);
      setTimeout(() => (window.location.href = "login.html"), 1000);
    } else {
      localStorage.setItem("user", JSON.stringify(data.user));
      tampil(`Login berhasil! Halo, ${data.user.email}`, true);
      setTimeout(() => (window.location.href = "index.html"), 1000);
    }
  } catch (err) {
    tampil(err.message, false);
  } finally {
    tombol.disabled = false;
  }
});
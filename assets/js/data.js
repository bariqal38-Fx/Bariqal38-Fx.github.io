/* ==========================================================================
   DATA PORTOFOLIO — Alif Bariq Al-Qalbi
   --------------------------------------------------------------------------
   Semua konten yang bisa diubah ada di file ini.
   Tambah project / sertifikat cukup edit array di bawah, lalu refresh.

   Struktur project:
     {
       title, year, category, desc,   (desc = 1 kalimat untuk kartu)
       descLong  : 'penjelasan lengkap (tampil di modal video)'   (opsional)
       img       : 'path/gambar.jpg'   (opsional)
       cover     : 'sipadu' | 'portfolio' (cover CSS kalau tanpa gambar)
       video     : 'ID_ATAU_URL_YOUTUBE'  (opsional — kalau diisi, dipakai lebih dulu)
       videoFile : 'work/videos/demo.mp4' (video lokal kalau belum ada YouTube)
       videoDuration: '0:32'           (label durasi di tombol)
       galleryLabel: 'ERD, DFD & mockup' (label tombol galeri, opsional)
       gallery   : [{ title, img, caption }]  (ERD / DFD / flowchart / mockup)
       badge, stack: ['React', 'PHP'],
       live, repo, featured: true/false,
       metrics: [{ k: 'Login', v: 'HttpOnly' }]
     }
   ========================================================================== */

const PORTFOLIO = {

    /* Teks yang mengetik di hero */
    roles: [
        'Belajar Web Development',
        'AI Explorer',
        'Pasar Finansial',
        'Terus Belajar'
    ],

    /* Angka singkat di hero */
    stats: [
        { value: 5,  suffix: '',  label: 'Proyek pilihan' },
        { value: 5,  suffix: '',  label: 'Sertifikat & penghargaan' },
        { value: 12, suffix: '+', label: 'Teknologi dicoba' }
    ],

    /* Moto di bagian About */
    motto: {
        text: 'Execute with measurable risk.',
        note: 'Jalankan dengan risiko yang terukur — bukan sekadar nekat.'
    },

    /* Kartu "About" */
    about: [
        {
            icon: 'bi-code-slash',
            title: 'The Vibe Coder',
            desc: 'Saya menyebut diri saya vibe coder, bukan programmer. Gelar programmer butuh perjalanan panjang, sementara saya masih di tahap belajar memahami struktur kode dan database dengan bantuan AI sebagai mentor. Setiap baris kode yang dihasilkan AI saya bedah artinya agar saya benar-benar paham cara kerja sebuah sistem.'
        },
        {
            icon: 'bi-graph-up-arrow',
            title: 'Financial Market Enthusiast',
            desc: 'Mulai mendalami saham, crypto, forex, obligasi, dan reksa dana. Tujuannya jelas: saya tidak ingin selamanya dipimpin, melainkan ingin memegang kendali penuh atas keuangan pribadi dan membangun fund sendiri di masa depan.'
        },
        {
            icon: 'bi-music-note-beamed',
            title: 'Music as an Outlet',
            desc: 'Bermain alat musik adalah cara saya melepas penat. Tidak perlu menjadi expert untuk menikmatinya, karena bagi saya, musik adalah bahasa kedua ketika kata-kata tak lagi cukup untuk meluapkan isi kepala.'
        }
    ],

    /* Chip skill */
    skills: [
        'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS',
        'PHP', 'MySQL', 'PostgreSQL', 'Express', 'Node.js', 'Git',
        'Figma', 'Pine Script', 'Python', 'Linux'
    ],

    /* ------------------------------------------------------------------
       PROJECT UNGGULAN
       ------------------------------------------------------------------ */
    projects: [
        {
            title: 'Finance Journal Pro',
            year: '2026',
            category: 'Aplikasi Web Full-Stack',
            desc: 'Aplikasi jurnal keuangan pribadi full-stack untuk mencatat pemasukan dan pengeluaran lewat teks maupun suara, lengkap dengan rasio keuangan, ekspor CSV, dan panel admin.',
            descLong: 'Aplikasi jurnal keuangan pribadi dengan panel admin. Mencatat pemasukan & pengeluaran (teks maupun suara), menghitung rasio keuangan, dan mengekspor mutasi ke CSV. Login memakai cookie HttpOnly, data tiap pengguna dipisah dari server, dan halaman admin dibatasi role.',
            img: 'work/finance-journal-pro.png',
            video: '', // isi ID / URL YouTube setelah upload — dipakai lebih dulu daripada videoFile
            videoFile: 'work/videos/finance-journal-pro.mp4',
            videoDuration: '0:32',
            gallery: [
                { title: 'ERD', img: 'work/diagrams/finance-erd.png', caption: 'Entity Relationship Diagram — tabel users, daftar_akun, dan transactions beserta relasinya (PostgreSQL).' },
                { title: 'DFD Level 0', img: 'work/diagrams/finance-dfd-level0.png', caption: 'Diagram Konteks — aliran data antara Pengguna, Admin, dan Sistem Jurnal Keuangan.' },
                { title: 'DFD Level 1', img: 'work/diagrams/finance-dfd-level1.png', caption: 'DFD Level 1 — daftar & login, catat pemasukan/pengeluaran, lihat jurnal pribadi, dan monitoring admin.' }
            ],
            badge: 'Unggulan',
            stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Neon', 'Tailwind CSS'],
            metrics: [
                { k: 'Login', v: 'HttpOnly session' },
                { k: 'Data', v: 'PostgreSQL' },
                { k: 'Deploy', v: 'Vercel' }
            ],
            live: 'https://finance-nu-eight-81.vercel.app/',
            repo: 'https://github.com/bariqal38-Fx/finance',
            featured: true
        },
        {
            title: 'Absensi Kelas',
            year: '2026',
            category: 'Aplikasi Absensi Sekolah',
            desc: 'Sistem absensi kelas sesuai PRD dengan tiga peran (admin, guru, siswa) untuk mencatat kehadiran per sesi, memverifikasi surat izin atau sakit, dan merekap kehadiran bulanan ke CSV.',
            descLong: 'Sistem absensi satu kelas yang dibangun mengikuti PRD: tiga peran (admin, guru, siswa), pencatatan status H/I/S/A per sesi pertemuan, unggah surat izin atau sakit dengan verifikasi admin yang otomatis menyinkronkan absensi, rekap kehadiran bulanan, dan ekspor CSV.',
            img: 'work/absensi-kelas.png',
            video: '', // isi ID / URL YouTube setelah upload — dipakai lebih dulu daripada videoFile
            videoFile: 'work/videos/absensi-kelas.mp4',
            videoDuration: '0:39',
            gallery: [
                { title: 'ERD', img: 'work/diagrams/absensi-erd.png', caption: 'Entity Relationship Diagram — 8 tabel: pengguna, siswa, guru, mata_pelajaran, sesi_pertemuan, status_kehadiran, absensi, dan surat_izin.' },
                { title: 'DFD Level 0', img: 'work/diagrams/absensi-dfd-level0.png', caption: 'Diagram Konteks — aliran data antara Siswa, Guru, Admin, dan Sistem Absensi Kelas.' },
                { title: 'DFD Level 1', img: 'work/diagrams/absensi-dfd-level1.png', caption: 'DFD Level 1 — 7 proses (autentikasi, data master, sesi, absensi, surat izin, verifikasi, laporan) dan 9 data store.' }
            ],
            badge: 'Sesuai PRD · Node.js',
            stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Drizzle', 'Tailwind CSS'],
            metrics: [
                { k: 'Role', v: 'Admin / Guru / Siswa' },
                { k: 'Surat izin', v: 'Verifikasi + sinkron absensi' },
                { k: 'Laporan', v: 'Rekap bulanan · CSV' }
            ],
            live: 'https://bariqal38-fx.github.io/demo/absensi-kelas/',
            repo: '',
            featured: true
        },
        {
            title: 'Company Profile — PT Contoh Jaya',
            year: '2026',
            category: 'Tugas Guru Tamu · Full-Stack',
            desc: 'Website company profile interaktif hasil tugas Guru Tamu yang menampilkan profil dan layanan perusahaan secara dinamis lewat REST API Express.js, Prisma ORM, dan MySQL.',
            descLong: 'Website company profile interaktif yang dibangun pada sesi Guru Tamu: halaman profil perusahaan modern dengan Tailwind CSS, sistem registrasi dan login (hash bcrypt), serta REST API Express.js + Prisma ORM + MySQL untuk mengelola layanan perusahaan secara dinamis melalui panel admin.',
            img: 'work/company-profile.png',
            video: '', // isi ID / URL YouTube setelah upload — dipakai lebih dulu daripada videoFile
            videoFile: 'work/videos/company-profile.mp4',
            videoDuration: '0:43',
            gallery: [
                { title: 'ERD', img: 'work/diagrams/company-profile-erd.png', caption: 'Entity Relationship Diagram — skema Prisma: tabel users (akun) dan services (layanan perusahaan) di MySQL.' },
                { title: 'DFD Level 0', img: 'work/diagrams/company-profile-dfd-level0.png', caption: 'Diagram Konteks — aliran data antara Pengunjung, Admin, dan Sistem Company Profile PT Contoh Jaya.' },
                { title: 'DFD Level 1', img: 'work/diagrams/company-profile-dfd-level1.png', caption: 'DFD Level 1 — autentikasi, kelola layanan (CRUD /api/services), tampilkan profil & layanan, dan terima pesan kontak.' }
            ],
            badge: 'Guru Tamu · Express + Prisma',
            stack: ['Express.js', 'Node.js', 'Prisma', 'MySQL', 'bcryptjs', 'Tailwind CSS'],
            metrics: [
                { k: 'API', v: 'REST CRUD /api/services' },
                { k: 'Auth', v: 'Register & Login (bcrypt)' },
                { k: 'Database', v: 'MySQL + Prisma ORM' }
            ],
            live: 'https://bariqal38-fx.github.io/demo/company-profile/',
            repo: '',
            featured: true
        },
        {
            title: 'SIPADU',
            year: '2026',
            category: 'Sistem Pengaduan Sekolah',
            desc: 'Sistem pengaduan siswa berbasis web untuk menyampaikan aspirasi seputar sarana, kebersihan, keamanan, dan layanan akademik, dilengkapi login Google, multi-bahasa, lampiran, dan dashboard admin.',
            descLong: 'Sistem pengaduan siswa berbasis web untuk menyampaikan aspirasi sarana, kebersihan, keamanan, dan layanan akademik. Dilengkapi login Google OAuth, multi-bahasa, lampiran gambar/PDF, dashboard admin, serta alur tanggapan dan umpan balik.',
            img: 'work/sipadu.png',
            video: '', // isi ID / URL YouTube setelah upload — dipakai lebih dulu daripada videoFile
            videoFile: 'work/videos/sipadu.mp4',
            videoDuration: '0:34',
            galleryLabel: 'ERD, flowchart & mockup',
            gallery: [
                { title: 'ERD', img: 'work/diagrams/sipadu-erd.png', caption: 'Entity Relationship Diagram — lima tabel: USERS, KATEGORI, PENGADUAN, TANGGAPAN, dan UMPAN_BALIK.' },
                { title: 'Flowchart Pengaduan', img: 'work/diagrams/sipadu-flowchart-pengaduan.png', caption: 'Flowchart alur siswa mengirim pengaduan sampai pengaduan ditindaklanjuti.' },
                { title: 'Flowchart Admin', img: 'work/diagrams/sipadu-flowchart-admin.png', caption: 'Flowchart alur admin menangani pengaduan dan memperbarui status penanganan.' },
                { title: 'Mockup UI', img: 'work/diagrams/sipadu-mockup.png', caption: 'Mockup UI & design system SIPADU — palet warna, tipografi, komponen, hero, dan wireframe halaman.' }
            ],
            badge: 'PHP · MySQL',
            stack: ['PHP', 'MySQL', 'Bootstrap', 'OAuth 2.0'],
            metrics: [
                { k: 'Role', v: 'Siswa / Petugas / Admin' },
                { k: 'Bahasa', v: '4 bahasa' },
                { k: 'Upload', v: 'JPG · PNG · PDF' }
            ],
            live: 'https://sipadu.freedev.app',
            repo: '',
            featured: false
        },
        {
            title: 'Portfolio v3',
            year: '2026',
            category: 'Website Pribadi',
            desc: 'Website portofolio pribadi tanpa framework yang menampilkan karya, sertifikat, hobi, dan kontak dengan HTML semantik, CSS modern, serta konten yang dipisah ke satu file data.',
            descLong: 'Website yang sedang Anda lihat. Dibangun tanpa framework, dengan HTML semantik, CSS modern, animasi ringan, dan konten yang dipisahkan ke satu file data. Didesain untuk cepat, aksesibel, dan mudah diperbarui.',
            cover: 'portfolio',
            badge: 'HTML · CSS · JS',
            stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
            metrics: [
                { k: 'Bundle', v: 'Tanpa framework' },
                { k: 'Host', v: 'GitHub Pages' },
                { k: 'Motion', v: 'Reduced-motion aware' }
            ],
            live: '#home',
            repo: 'https://github.com/bariqal38-Fx/Bariqal38-Fx.github.io',
            featured: false
        }
    ],

    /* ------------------------------------------------------------------
       PASAR FINANSIAL & AI LAB
       ------------------------------------------------------------------ */
    lab: [
        {
            kicker: 'Market Study',
            title: 'Belajar Struktur Pasar',
            desc: 'Mengamati pasar saham, crypto, dan instrumen lain: arah tren, area penting, serta batas risiko. Setiap ide diuji dulu di chart sebelum dipakai.',
            img: 'Unik/trade3.jpeg',
            tags: ['Analisis Pasar', 'Manajemen Risiko', 'Uji Data']
        },
        {
            kicker: 'AI Exploration',
            title: 'AI-Assisted Workflow',
            desc: 'Memakai Gemini, Claude, dan ChatGPT sebagai teman belajar: mempercepat debugging, membandingkan cara penyelesaian, dan merapikan catatan.',
            logos: ['work/1.jpg', 'work/2.jpg', 'work/3.jpg'],
            tags: ['Gemini', 'Claude', 'ChatGPT']
        },
        {
            kicker: 'Risk Journal',
            title: 'Disiplin Risiko',
            desc: 'Kerangka sederhana supaya tetap konsisten: tentukan batas risiko, target yang realistis, catat keputusan, lalu evaluasi hasil dalam jangka panjang.',
            img: 'Unik/trade2.png',
            tags: ['Rasio Risiko', 'Jurnal', 'Disiplin']
        }
    ],

    /* ------------------------------------------------------------------
       SERTIFIKAT & PENGHARGAAN
       ------------------------------------------------------------------ */
    certificates: [
        {
            title: 'Dai Muda',
            year: '2023',
            desc: 'Penghargaan atas kemampuan retorika, penguasaan materi keagamaan, dan penyampaian dakwah bernuansa Islami tingkat regional. Dipublikasikan pada kegiatan IMCO VII oleh SMAN 9 Malang.',
            img: 'akademik/ser1.webp',
            link: 'akademik/ser1.webp'
        },
        {
            title: 'Penulis Nasional',
            year: '2023',
            desc: 'Apresiasi atas dedikasi dan kontribusi aktif dalam bidang literasi nasional melalui Gerakan Sekolah Menulis Buku Nasional (GSMB Nasional) oleh Nyalanesia.',
            img: 'akademik/ser2.webp',
            link: 'akademik/ser2.webp'
        },
        {
            title: 'Kompetensi Menulis',
            year: '2023',
            desc: 'Sertifikat kompetensi yang membuktikan keahlian mengolah kata dan menyusun karya tulis melalui rangkaian pelatihan literasi nasional.',
            img: 'akademik/ser3.webp',
            link: 'akademik/ser3.webp'
        },
        {
            title: 'Akademi Penyair Juara',
            year: '2024',
            desc: 'Kelulusan Workshop 52 Jam Akademi Penyair Juara Nyalanesia. Menegaskan komitmen dalam mengasah bakat kepenyairan dan keterampilan seni sastra.',
            img: 'akademik/ser4.webp',
            link: 'akademik/ser4.webp'
        },
        {
            title: 'Juara I Lomba Dai',
            year: '2025',
            desc: "Penghargaan Juara I Lomba Dai dalam rangka Isra' Mi'raj Nabi Muhammad SAW. Menunjukkan kemampuan public speaking untuk menginspirasi generasi muda.",
            img: 'akademik/ser5.webp',
            link: 'akademik/ser5.webp'
        }
    ],

    /* ------------------------------------------------------------------
       HOBI & GITAR
       ------------------------------------------------------------------ */
    hobi: {
        feature: {
            img: 'gitar/gitar-pink.png',
            word: 'MUSIK',
            cap: 'Di sela aktivitas berkode, gitar jadi tempat untuk berhenti sejenak, menyusun ulang fokus, lalu kembali dengan energi baru.'
        },
        quote: '"Tidak semua kelelahan tubuh bisa dibicarakan secara lisan, kadang ada seseorang yang menceritakan lelahnya dengan indah petik jarinya."',
        cards: [
            {
                title: 'Latihan di Studio',
                desc: 'Pemanasan dengan gitar elektrik studio.',
                img: 'gitar/gitar-1.jpg'
            },
            {
                title: 'Twibon Simphovers',
                desc: 'Poster resmi acara — tampil memegang gitar elektrik.',
                img: 'gitar/gitar-2.jpg',
                featured: true
            },
            {
                title: 'Tampil di Panggung',
                desc: 'Tampil di Lomba Simpho.',
                img: 'gitar/gitar-3.jpg'
            }
        ]
    },

    /* Kontak */
    contact: {
        email: 'bariqal38@gmail.com',
        whatsapp: 'https://wa.me/6282142511517',
        whatsappLabel: '0821 4251 1517',
        github: 'https://github.com/bariqal38-Fx',
        instagram: 'https://www.instagram.com/alifbariqq'
    }
};

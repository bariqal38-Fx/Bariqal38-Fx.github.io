/* ==========================================================================
   DATA PORTOFOLIO — Alif Bariq Al-Qalbi
   --------------------------------------------------------------------------
   Semua konten yang bisa diubah ada di file ini.
   Tambah project / sertifikat cukup edit array di bawah, lalu refresh.

   Struktur project:
     {
       title, year, category, desc,
       img     : 'path/gambar.jpg'   (opsional)
       cover   : 'sipadu' | 'portfolio' (cover CSS kalau tanpa gambar)
       badge, stack: ['React', 'PHP'],
       live, repo, featured: true/false,
       metrics: [{ k: 'Auth', v: 'HttpOnly' }]
     }
   ========================================================================== */

const PORTFOLIO = {

    /* Teks yang mengetik di hero */
    roles: [
        'Software Engineer',
        'AI Explorer',
        'Financial Market Analyst',
        'Continuous Learner'
    ],

    /* Angka singkat di hero */
    stats: [
        { value: 3,  suffix: '',  label: 'Featured projects' },
        { value: 5,  suffix: '',  label: 'Awards & certificates' },
        { value: 12, suffix: '+', label: 'Technologies used' }
    ],

    /* Kartu "About" */
    about: [
        {
            icon: 'bi-code-slash',
            title: 'Software Engineering',
            desc: 'Membangun antarmuka yang bersih, responsif, dan fungsional. Fokus pada logika yang rapi, performa, dan pengalaman pengguna yang terasa natural.'
        },
        {
            icon: 'bi-cpu',
            title: 'AI & Data Exploration',
            desc: 'Mengeksplorasi penerapan AI untuk mempercepat riset, menulis kode, dan membaca pola data — bukan untuk menggantikan proses berpikir.'
        },
        {
            icon: 'bi-graph-up-arrow',
            title: 'Financial Markets',
            desc: 'Mempelajari struktur pasar, manajemen risiko, dan jurnal trading. Semua keputusan diukur, dicatat, lalu dievaluasi dengan data.'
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
            category: 'Full-Stack Web App',
            desc: 'Aplikasi jurnal keuangan pribadi dengan panel monitoring admin. Mencatat pemasukan & pengeluaran (teks maupun suara), menghitung rasio keuangan, dan mengekspor mutasi ke CSV. Sesi login memakai cookie HttpOnly, transaksi selalu difilter berdasarkan pemilik dari server, dan endpoint admin dilindungi role.',
            img: 'work/finance-journal-pro.png',
            badge: 'Featured',
            stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Neon', 'Tailwind CSS'],
            metrics: [
                { k: 'Auth', v: 'HttpOnly session' },
                { k: 'Data', v: 'PostgreSQL' },
                { k: 'Deploy', v: 'Vercel' }
            ],
            live: 'https://finance-nu-eight-81.vercel.app/',
            repo: 'https://github.com/bariqal38-Fx/finance',
            featured: true
        },
        {
            title: 'SIPADU',
            year: '2026',
            category: 'School Complaint System',
            desc: 'Sistem pengaduan siswa berbasis web untuk menyampaikan aspirasi sarana, kebersihan, keamanan, dan layanan akademik. Dilengkapi login Google OAuth, multi-bahasa, lampiran gambar/PDF, dashboard admin, serta alur tanggapan dan umpan balik.',
            cover: 'sipadu',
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
            category: 'Personal Website',
            desc: 'Website yang sedang Anda lihat. Dibangun tanpa framework, dengan HTML semantik, CSS modern, animasi ringan, dan konten yang dipisahkan ke satu file data. Didesain untuk cepat, aksesibel, dan mudah diperbarui.',
            cover: 'portfolio',
            badge: 'HTML · CSS · JS',
            stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
            metrics: [
                { k: 'Bundle', v: 'No framework' },
                { k: 'Host', v: 'GitHub Pages' },
                { k: 'Motion', v: 'Reduced-motion aware' }
            ],
            live: '#home',
            repo: 'https://github.com/bariqal38-Fx/Bariqal38-Fx.github.io',
            featured: false
        }
    ],

    /* ------------------------------------------------------------------
       TRADING & AI LAB
       ------------------------------------------------------------------ */
    lab: [
        {
            kicker: 'Trading Experiment',
            title: 'Market Structure Study',
            desc: 'Latihan membaca struktur pasar: area demand/supply, konfirmasi breakout, dan penempatan stop loss yang logis. Setiap ide diuji di chart sebelum dipakai.',
            img: 'Unik/trade3.jpeg',
            tags: ['Price Action', 'Risk Management', 'Backtesting']
        },
        {
            kicker: 'AI Exploration',
            title: 'AI-Assisted Workflow',
            desc: 'Menggunakan Gemini, Claude, dan ChatGPT sebagai partner riset: mempercepat debugging, membandingkan pendekatan arsitektur, dan merapikan dokumentasi.',
            logos: ['work/1.jpg', 'work/2.jpg', 'work/3.jpg'],
            tags: ['Gemini', 'Claude', 'ChatGPT']
        },
        {
            kicker: 'Quant Journal',
            title: 'Risk / Reward Discipline',
            desc: 'Kerangka kerja sederhana untuk menjaga konsistensi: tentukan risiko per posisi, target minimal 1:2, catat emosi, lalu evaluasi hasil dalam jangka panjang.',
            img: 'Unik/trade2.png',
            tags: ['1:2 RR', 'Journaling', 'Discipline']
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
                title: 'Training di Studio',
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
                title: 'Perform On Stage',
                desc: 'Tampil Lomba Simpho.',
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

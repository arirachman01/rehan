import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------
   DATA — pulled from Raihan Gebrian's portfolio deck
------------------------------------------------------------------- */

const NAV = [
  { id: "profil", label: "Profil" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "organisasi", label: "Organisasi" },
  { id: "volunteer", label: "Volunteer" },
  { id: "kontak", label: "Kontak" },
];

const SKILLS = [
  "Microsoft Word",
  "Microsoft PowerPoint",
  "Microsoft Excel",
  "OneDrive",
  "CapCut",
  "Adobe Premiere Pro",
  "SPSS & STATA",
  "Canva",
];

const EDUCATION = [
  {
    school: "Universitas Sriwijaya",
    program: "S1 Ekonomi Pembangunan, Fakultas Ekonomi",
    period: "Agustus 2021 — Agustus 2026",
  },
  {
    school: "Universitas Mataram",
    program: "Pertukaran Pelajar — Ekonomi Pembangunan, Fakultas Ekonomi",
    period: "Agustus 2023 — Desember 2023",
  },
];

const EXPERIENCE = [
  {
    org: "Litter Kiyowo",
    role: "Program Kewirausahaan Mahasiswa",
    period: "2023",
    image: "./b.png",
    imageAlt: "Raihan Gebrian memegang produk Litter Kiyowo",
    points: [
      "Merancang, mengembangkan, dan merinci konsep bisnis Litter Kiyowo bersama tim, dengan 20+ unggahan promosi di Instagram.",
      "Bertanggung jawab atas produksi dan menjaga kualitas produk dengan bahan ramah lingkungan.",
      "Merancang strategi pemasaran, kemasan, dan branding hingga produk memperoleh pendanaan pengembangan dari kampus.",
    ],
    stat: { value: "20+", label: "unggahan promosi" },
  },
  {
    org: "PMM 3 Universitas Mataram",
    role: "Pertukaran Mahasiswa Merdeka — Tim Media Sosial & Dokumentasi",
    period: "Agustus — Desember 2023",
    image: "./c.png",
    imageAlt:
      "Foto bersama peserta Pertukaran Mahasiswa Merdeka di Universitas Mataram",
    points: [
      "Mengikuti pertukaran pelajar di Universitas Mataram, jurusan Ekonomi Pembangunan, selama satu semester.",
      "Mengelola admin, desain, dan dokumentasi akun @pmm3_unram_gililawang — 100+ pengikut, 30+ unggahan, 3.000+ penayangan.",
      "Menjadi sutradara sekaligus editor After Movie PMM 3 Unram Gililawang.",
      "Membagikan buku ke perpustakaan desa di Sekotong, Lombok Barat, sebagai kontribusi sosial modul nusantara.",
    ],
    stat: { value: "3.000+", label: "penayangan konten" },
  },
  {
    org: "JourneyTravelling.ID",
    role: "Founder",
    period: "Mei 2026 — sekarang",
    image: "./d.png",
    imageAlt: "Cuplikan unggahan Instagram JourneyTravelling.ID",
    points: [
      "Mendirikan dan mengelola usaha jasa perjalanan dan trip wisata, dari perencanaan hingga pelaksanaan.",
      "Turun langsung sebagai tour guide dan dokumentator — termasuk dokumentasi bawah laut, kamera, dan drone.",
      "Mengelola promosi di media sosial untuk membangun brand awareness — 20+ unggahan, 250+ pengikut Instagram.",
      "Mengasah entrepreneurship, leadership, problem solving, negosiasi, dan manajemen proyek lewat bisnis mandiri.",
    ],
    stat: { value: "250+", label: "pengikut Instagram" },
  },
  {
    org: "Raihan Store",
    role: "Founder",
    period: "Agustus 2025 — sekarang",
    image: "./e.png",
    imageAlt: "Statistik live TikTok Raihan Store",
    points: [
      "Merancang dan menyusun konsep bisnis Raihan Store, dipromosikan lewat live TikTok di @VALOBOY5.",
      "Meraih 1,5 juta like dan 500+ pengikut baru dalam satu minggu live streaming.",
    ],
    stat: { value: "1,5 jt", label: "like dalam 1 minggu live" },
  },
  {
    org: "Magang studi idependen bersitifikat",
    role: "Young banker at Bank Mandiri tbk",
    period: "September 2024 — Desember 2024",
    image: "./e.png",
    imageAlt: "Statistik live TikTok Raihan Store",
    points: [
      "Menyelesaikan Program Magang Bersertifikat Kampus Merdeka – Young Banker Program selama 4 bulan dengan total 900 jam/20 SKS dan memperoleh final score 87,9. Menguasai pemahaman dan penerapan produk perbankan Retail Funding dan Retail Lending, termasuk Funding Tabungan, Giro,Deposito, E-Channel, serta dasar analisis dan pengelolaan kredit. .",
    ],
    stat: { value: "1,5 jt", label: "like dalam 1 minggu live" },
  },
];

const ORGANIZATION = [
  {
    org: "Panwaslu KM FE Unsri",
    role: "Ketua Umum",
    period: "Maret 2023",
    image: "./f.png",
    points: [
      "Memantau dan bertanggung jawab atas pelaksanaan pemilihan umum Universitas Sriwijaya 2023 agar berjalan bebas dari kecurangan.",
      "Membangun akun media sosial Panwaslu dari nol — 15+ unggahan, 100+ pengikut.",
    ],
  },
  {
    org: "DPM KM FE Universitas Sriwijaya",
    role: "Ketua Komisi 1",
    period: "Mei 2023 — Maret 2024",
    image: "./g.png",
    points: [
      "Mengadakan rapat koordinasi dengan BEM FE Unsri untuk menentukan kebijakan di lingkungan fakultas.",
      "Membentuk dan mengawal pembentukan KPU dan Panwaslu hingga pelantikan dalam waktu satu bulan.",
      "Menyukseskan Majelis Umum Mahasiswa FE Unsri, menaungi satu himpunan mahasiswa dan enam organisasi kemahasiswaan.",
    ],
  },
  {
    org: "Ikatan Pelajar dan Mahasiswa Bangka (ISBA Indralaya)",
    role: "Pengurus",
    period: "Oktober 2022 — September 2023",
    image: "./h.png",
    points: [
      "Bertanggung jawab menyelesaikan produksi 100+ jaket organisasi.",
      "Mengelola penjualan makanan, pulsa, top up game, dan promosi selama satu tahun penuh.",
      "Bekerja sama dengan divisi minat dan olahraga selama pelaksanaan ISBA Cup.",
    ],
  },
  {
    org: "Ikatan Mahasiswa Ekonomi Pembangunan (IMEPA)",
    role: "Ketua Pelaksana, Sriwijaya Edtal",
    period: "Maret 2022 — Februari 2024",
    image: "./i.png",
    points: [
      "Memimpin proyek Sriwijaya Edtal — enam program kegiatan selama enam bulan, seluruhnya terlaksana.",
      "Berhasil menjual 50+ jersey open pre-order IMEPA FE Unsri.",
      "Bertanggung jawab di divisi peralatan pada Economic Talent 2.0 — tiga kompetisi dalam tiga hari.",
    ],
  },
];

const VOLUNTEER = [
  {
    title: "World Cleanup Day NTB",
    desc: "Aksi bersih pantai bersama relawan lintas daerah di Nusa Tenggara Barat.",
  },
  {
    title: "Jelajah Bangka",
    desc: "Kegiatan eksplorasi dan pengenalan budaya lokal Bangka.",
  },
  {
    title: "Movie on the Street Videography",
    desc: "Produksi video jalanan bersama komunitas videografi Unsri.",
  },
];

const CONTACT = [
  {
    label: "JourneyTravelling.ID",
    value: "@journeytravelling.id",
    href: "https://www.instagram.com/journeytravelling.id/",
  },
  {
    label: "Raihan Store (live)",
    value: "@VALOBOY5",
    href: "https://www.tiktok.com/@VALOBOY5",
  },
  {
    label: "Litter Kiyowo",
    value: "@_litterkiyowo",
    href: "https://www.instagram.com/_litterkiyowo",
  },
];

/* ------------------------------------------------------------------
   SMALL PIECES
------------------------------------------------------------------- */

function SectionHeading({ index, title, kicker }) {
  return (
    <div className="section-heading  ">
      <span className="section-index">{index}</span>
      <div>
        <h2 className="text-black text-left">{title}</h2>
        {kicker && <p className="section-kicker">{kicker}</p>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------------------- */

export default function Portfolio() {
  const [active, setActive] = useState("profil");
  // eslint-disable-next-line no-unused-vars
  const [heroVisible, setHeroVisible] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [navOpen, setNavOpen] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    NAV.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setNavOpen(false);
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="rg-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        .rg-root {
          --ink: #17181A;
          --paper: #EDE9DF;
          --card: #FAF7F1;
          --orange: #FF5A1F;
          --clay: #8B3A22;
          --line: rgba(23,24,26,0.14);
          --muted: #5B564C;
          --serif: 'Fraunces', Georgia, serif;
          --sans: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif;

          background: var(--paper);
          color: var(--ink);
          font-family: var(--sans);
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
        }

        .rg-root * { box-sizing: border-box; }
        .rg-root a { color: inherit; }

        /* faint graph-paper texture, nodding to the subject matter without being literal */
        .rg-root {
          background-image:
            linear-gradient(var(--line) 1px, transparent 1px),
            linear-gradient(90deg, var(--line) 1px, transparent 1px);
          background-size: 64px 64px;
          background-position: -1px -1px;
        }

        .rg-shell {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 88px 1fr;
        }

        /* ---------------- side index nav ---------------- */
        .rg-nav {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 22px;
          padding: 24px 0;
        }
        .rg-nav-rail {
          position: absolute;
          top: 12%;
          bottom: 12%;
          left: 50%;
          width: 1px;
          background: var(--line);
          transform: translateX(-50%);
        }
        .rg-nav button {
          position: relative;
          z-index: 1;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: var(--paper);
          color: var(--muted);
          font-family: var(--sans);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
        }
        .rg-nav button:hover { transform: scale(1.08); }
        .rg-nav button.is-active {
          background: var(--orange);
          border-color: var(--orange);
          color: #fff;
        }
        .rg-nav-tooltip {
          position: absolute;
          left: 46px;
          white-space: nowrap;
          font-size: 12px;
          color: var(--muted);
          opacity: 0;
          transition: opacity 0.2s ease;
          pointer-events: none;
        }
        .rg-nav-item { position: relative; display: flex; align-items: center; }
        .rg-nav-item:hover .rg-nav-tooltip { opacity: 1; }

        /* mobile nav toggle */
        .rg-nav-toggle { display: none; }
        .rg-nav-label-inline { display: none; }

        /* ---------------- content ---------------- */
        .rg-main { padding: 0 28px 0 20px; max-width: 100%; overflow-x: hidden; }

        section { scroll-margin-top: 24px; }

        .rg-hero {
          min-height: 92vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 0 64px;
          border-bottom: 1px solid var(--line);
        }
        .rg-eyebrow {
          font-size: 13px;
          color: var(--clay);
          font-weight: 600;
          margin: 0 0 18px;
          letter-spacing: 0.01em;
        }
        .rg-hero h1 {
          font-family: var(--serif);
          font-weight: 600;
          font-size: clamp(48px, 8vw, 96px);
          line-height: 0.98;
          margin: 0 0 8px;
          letter-spacing: -0.01em;
        }
        .rg-hero h1 span { color: var(--orange); font-style: italic; }
        .rg-role {
          font-size: clamp(16px, 2vw, 20px);
          color: var(--muted);
          margin: 0 0 34px;
        }
        .rg-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 56px;
          align-items: center;
        }
        .rg-hero-bio p {
          font-size: 16.5px;
          max-width: 56ch;
          margin: 0 0 28px;
          color: var(--ink);
        }
        .rg-hero-photo-wrap { display: flex; justify-content: center; }
        .rg-hero-photo {
          width: 100%;
          height: auto;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-radius: 1rem;
          border: 1px solid var(--line);
        }
        .growth-mark { width: 100%; height: auto; overflow: visible; }
        .growth-line {
          fill: none;
          stroke: var(--orange);
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .growth-line.draw {
          stroke-dasharray: 420;
          stroke-dashoffset: 420;
          animation: draw-line 1.4s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes draw-line { to { stroke-dashoffset: 0; } }
        .growth-dot {
          fill: var(--clay);
          opacity: 0;
          animation: pop-dot 0.4s ease forwards;
        }
        @keyframes pop-dot { to { opacity: 1; } }
        .growth-caption {
          display: flex;
          justify-content: space-between;
          font-size: 12.5px;
          color: var(--muted);
          margin-top: 8px;
        }

        .rg-skills { margin-top: 8px; }
        .rg-skills-label { font-size: 13px; color: var(--muted); margin: 0 0 12px; }
        .rg-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .rg-chip {
          border: 1px solid var(--line);
          background: var(--card);
          padding: 7px 13px;
          border-radius: 100px;
          font-size: 13px;
          color: var(--ink);
        }

        /* ---------------- section heading ---------------- */
        .section-heading {
          display: flex;
          gap: 18px;
          align-items: baseline;
          margin: 0 0 40px;
        }
        .section-index {
          font-family: var(--serif);
          font-size: 15px;
          color: var(--orange);
          border: 1px solid var(--orange);
          width: 30px; height: 30px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .section-heading h2 {
          font-family: var(--serif);
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 600;
          margin: 0 0 4px;
        }
        .section-kicker { font-size: 14.5px; color: var(--muted); margin: 0; }

        .rg-section { padding: 90px 0; border-bottom: 1px solid var(--line); }
        .rg-section:last-of-type { border-bottom: none; }

        /* ---------------- education ---------------- */
        .edu-list { display: flex; flex-direction: column; }
        .edu-item {
          display: grid;
          grid-template-columns: 160px 1fr;
          gap: 24px;
          padding: 26px 0;
          border-top: 1px solid var(--line);
        }
        .edu-item:last-child { border-bottom: 1px solid var(--line); }
        .edu-period { font-size: 13.5px; color: var(--muted); padding-top: 4px; }
        .edu-school { font-family: var(--serif); font-size: 22px; font-weight: 600; margin: 0 0 4px; }
        .edu-program { font-size: 14.5px; color: var(--muted); margin: 0; }

        /* ---------------- cards (experience / org) ---------------- */
        .card-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .rg-card {
          background: var(--card);
          padding: 28px 26px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .rg-card-media {
          margin: -28px -26px 4px;
          overflow: hidden;
          border-bottom: 1px solid var(--line);
        }
        .rg-card-media img {
          display: block;
          width: 100%;
          height: 190px;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.4s ease;
        }
        .rg-card:hover .rg-card-media img { transform: scale(1.04); }
        .rg-card-head { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; }
        .rg-card-org { font-family: var(--serif); font-size: 21px; font-weight: 600; margin: 0 0 3px; }
        .rg-card-role { font-size: 13.5px; color: var(--clay); margin: 0; font-weight: 500; }
        .rg-card-period { font-size: 12.5px; color: var(--muted); white-space: nowrap; padding-top: 2px; }
        .rg-card ul { margin: 0; padding-left: 18px; font-size: 14.5px; color: var(--ink); }
        .rg-card li { margin-bottom: 8px; }
        .rg-card li:last-child { margin-bottom: 0; }
        .rg-card-stat {
          margin-top: auto;
          border-top: 1px solid var(--line);
          padding-top: 14px;
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .rg-card-stat-value { font-family: var(--serif); font-size: 26px; color: var(--orange); font-weight: 600; }
        .rg-card-stat-label { font-size: 12.5px; color: var(--muted); }

        /* ---------------- volunteer ---------------- */
        .vol-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .vol-card { border: 1px solid var(--line); background: var(--card); padding: 24px; }
        .vol-card h3 { font-family: var(--serif); font-size: 18px; margin: 0 0 8px; }
        .vol-card p { font-size: 13.5px; color: var(--muted); margin: 0; }

        /* ---------------- contact / footer ---------------- */
        .rg-contact { padding: 90px 0 60px; }
        .contact-lead {
          font-family: var(--serif);
          font-size: clamp(28px, 4vw, 40px);
          max-width: 18ch;
          margin: 0 0 40px;
          font-weight: 600;
        }
        .contact-list { display: flex; flex-direction: column; }
        .contact-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 0;
          border-top: 1px solid var(--line);
          text-decoration: none;
          transition: padding-left 0.2s ease;
        }
        .contact-row:last-child { border-bottom: 1px solid var(--line); }
        .contact-row:hover { padding-left: 8px; color: var(--orange); }
        .contact-row-label { font-size: 15px; font-weight: 500; }
        .contact-row-value { font-size: 14px; color: var(--muted); }
        .rg-footer {
          display: flex;
          justify-content: space-between;
          font-size: 12.5px;
          color: var(--muted);
          padding: 24px 0 40px;
        }

        /* ---------------- responsive ---------------- */
        @media (max-width: 860px) {
          .rg-shell { grid-template-columns: 1fr; }
          .rg-nav {
            position: sticky;
            top: 0;
            height: auto;
            flex-direction: row;
            justify-content: flex-start;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            background: var(--paper);
            border-bottom: 1px solid var(--line);
            padding: 10px 16px;
            gap: 8px;
            z-index: 5;
          }
          .rg-nav-rail { display: none; }
          .rg-nav-tooltip { display: none; }
          .rg-nav-item { flex-shrink: 0; }
          .rg-nav button {
            width: auto;
            height: 40px;
            min-width: 40px;
            border-radius: 999px;
            padding: 0 14px;
            gap: 8px;
          }
          .rg-nav-num {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            border: 1px solid var(--line);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            flex-shrink: 0;
          }
          .rg-nav button.is-active .rg-nav-num {
            border-color: #fff;
            color: #fff;
          }
          .rg-nav-label-inline {
            display: inline-block;
            font-size: 13px;
            white-space: nowrap;
          }

          .rg-main { padding: 0 18px; }
          .rg-hero { min-height: auto; padding: 32px 0 48px; }
          .rg-hero-grid { grid-template-columns: 1fr; gap: 32px; }
          .rg-hero-photo-wrap { order: -1; }

          .rg-section { padding: 56px 0; }
          .section-heading { gap: 12px; margin-bottom: 28px; }

          .card-grid { grid-template-columns: 1fr; gap: 16px; }
          .vol-grid { grid-template-columns: 1fr; gap: 14px; }
          .edu-item { grid-template-columns: 1fr; gap: 6px; padding: 20px 0; }

          .rg-card { padding: 22px 18px; }
          .rg-card-media { margin: -22px -18px 4px; }
          .rg-card-media img { height: 170px; }
          .rg-card-head { flex-wrap: wrap; }

          .rg-contact { padding: 56px 0 40px; }
          .contact-row { flex-direction: column; align-items: flex-start; gap: 4px; padding: 14px 0; }
          .rg-footer { flex-direction: column; gap: 4px; }
        }

        @media (max-width: 480px) {
          .rg-hero h1 { font-size: clamp(38px, 12vw, 56px); }
          .rg-hero-bio p { font-size: 15px; }
          .rg-chip { font-size: 12px; padding: 6px 11px; }
          .section-index { width: 26px; height: 26px; font-size: 13px; }
          .rg-card-org { font-size: 19px; }
          .rg-card ul { font-size: 14px; }
          .edu-school { font-size: 19px; }
          .contact-lead { font-size: clamp(24px, 7vw, 32px); }
        }
      `}</style>

      <div className="rg-shell">
        {/* SIDE NAV */}
        <nav className="rg-nav" aria-label="Navigasi bagian">
          <div className="rg-nav-rail" />
          {NAV.map((item, i) => (
            <div className="rg-nav-item" key={item.id}>
              <button
                className={active === item.id ? "is-active" : ""}
                onClick={() => scrollTo(item.id)}
                aria-label={item.label}
              >
                <span className="rg-nav-num">{i + 1}</span>
                <span className="rg-nav-label-inline">{item.label}</span>
              </button>
              <span className="rg-nav-tooltip">{item.label}</span>
            </div>
          ))}
        </nav>

        {/* MAIN CONTENT */}
        <main className="rg-main">
          {/* HERO / PROFIL */}
          <section
            id="profil"
            ref={(el) => (sectionRefs.current.profil = el)}
            className="rg-hero"
          >
            <div className="rg-hero-grid">
              <div>
                <p className="rg-eyebrow">Portofolio — Raihan Gebrian</p>
                <h1>
                  Raihan <span>Gebrian</span>
                </h1>
                <p className="rg-role ">
                  Mahasiswa Ekonomi Pembangunan, Universitas Sriwijaya
                </p>{" "}
                <div className="rg-hero-bio">
                  <p>
                    Mahasiswa S1 Ekonomi Pembangunan, Fakultas Ekonomi
                    Universitas Sriwijaya, dengan pemahaman mendalam pada
                    ekonomi makro, mikro, dan proses pembangunan ekonomi.
                    Terampil menggunakan berbagai perangkat statistik seperti
                    Excel, SPSS, dan STATA.
                  </p>
                  <p>
                    Memiliki pengalaman di media sosial marketing sebagai
                    desainer dan editor di berbagai organisasi kampus, ditopang
                    jiwa entrepreneurship yang terus diasah lewat usaha mandiri.
                  </p>
                  <div className="rg-skills">
                    <p className="rg-skills-label">Perangkat yang dikuasai</p>
                    <div className="rg-chips">
                      {SKILLS.map((s) => (
                        <span className="rg-chip" key={s}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rg-hero-photo-wrap">
                <img
                  src="/a.png"
                  alt="Foto Raihan Gebrian"
                  className="rg-hero-photo"
                />
              </div>
            </div>
          </section>

          {/* PENDIDIKAN */}
          <section
            id="pendidikan"
            ref={(el) => (sectionRefs.current.pendidikan = el)}
            className="rg-section"
          >
            <SectionHeading
              index="02"
              title="Pendidikan"
              kicker="Latar belakang akademik"
            />
            <div className="edu-list">
              {EDUCATION.map((e) => (
                <div className="edu-item" key={e.school}>
                  <div className="edu-period">{e.period}</div>
                  <div>
                    <h3 className="edu-school">{e.school}</h3>
                    <p className="edu-program">{e.program}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PENGALAMAN */}
          <section
            id="pengalaman"
            ref={(el) => (sectionRefs.current.pengalaman = el)}
            className="rg-section"
          >
            <SectionHeading
              index="03"
              title="Pengalaman"
              kicker="Kewirausahaan, pertukaran pelajar, dan usaha mandiri"
            />
            <div className="card-grid">
              {EXPERIENCE.map((e) => (
                <article
                  className="rg-card"
                  style={{ borderRadius: "0.75rem" }}
                  key={e.org}
                >
                  {e.image && (
                    <div
                      style={{ borderRadius: "0.75rem" }}
                      className="rg-card-media"
                    >
                      <img
                        src={e.image}
                        alt={e.imageAlt || e.org}
                        loading="lazy"
                        style={{ borderRadius: "0.75rem" }}
                      />
                    </div>
                  )}
                  <div className="rg-card-head">
                    <div>
                      <h3 className="rg-card-org">{e.org}</h3>
                      <p className="rg-card-role">{e.role}</p>
                    </div>
                    <span className="rg-card-period">{e.period}</span>
                  </div>
                  <ul>
                    {e.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  {e.stat && (
                    <div className="rg-card-stat">
                      <span className="rg-card-stat-label">{e.stat.label}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* ORGANISASI */}
          <section
            id="organisasi"
            ref={(el) => (sectionRefs.current.organisasi = el)}
            className="rg-section"
          >
            <SectionHeading
              index="04"
              title="Organisasi"
              kicker="Kepemimpinan dan tata kelola kemahasiswaan"
            />
            <div className="card-grid">
              {ORGANIZATION.map((e) => (
                <article
                  className="rg-card"
                  style={{ borderRadius: "0.75rem" }}
                  key={e.org}
                >
                  {e.image && (
                    <div
                      style={{ borderRadius: "0.75rem" }}
                      className="rg-card-media"
                    >
                      <img
                        src={e.image}
                        alt={e.imageAlt || e.org}
                        loading="lazy"
                        style={{ borderRadius: "0.75rem" }}
                      />
                    </div>
                  )}
                  <div className="rg-card-head">
                    <div>
                      <h3 className="rg-card-org">{e.org}</h3>
                      <p className="rg-card-role">{e.role}</p>
                    </div>
                    <span className="rg-card-period">{e.period}</span>
                  </div>
                  <ul>
                    {e.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  {e.stat && (
                    <div className="rg-card-stat">
                      <span className="rg-card-stat-label">{e.stat.label}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* VOLUNTEER */}
          <section
            id="volunteer"
            ref={(el) => (sectionRefs.current.volunteer = el)}
            className="rg-section"
          >
            <SectionHeading
              index="05"
              title="Volunteer"
              kicker="Kontribusi sosial dan lingkungan"
            />
            <div className="vol-grid">
              {VOLUNTEER.map((v) => (
                <div className="vol-card" key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* KONTAK */}
          <section
            id="kontak"
            ref={(el) => (sectionRefs.current.kontak = el)}
            className="rg-contact"
          >
            <SectionHeading index="06" title="Kontak" kicker="Mari terhubung" />
            <p className="contact-lead">
              Terbuka untuk kolaborasi, magang, dan proyek baru.
            </p>
            <div className="contact-list">
              {CONTACT.map((c) => (
                <a
                  className="contact-row"
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  key={c.label}
                >
                  <span className="contact-row-label">{c.label}</span>
                  <span className="contact-row-value">{c.value}</span>
                </a>
              ))}
            </div>
            <div className="rg-footer">
              <span>Raihan Gebrian · Universitas Sriwijaya</span>
              <span>Ekonomi Pembangunan, 2021 — 2026</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

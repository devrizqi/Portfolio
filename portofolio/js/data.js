/**
 * ============================================================================
 * PUSAT DATA PORTOFOLIO MUHAMMAD RIZQI
 * ============================================================================
 * PANDUAN UPDATE CEPAT:
 * - Semua teks, biodata, pengalaman, lomba, sertifikat, skill, dan proyek
 *   diatur di file ini. Kamu TIDAK perlu mengubah index.html atau styles.css!
 * - Setiap teks memiliki versi 'id' (Indonesia) dan 'en' (English).
 * - Untuk menambah Sertifikat baru:
 *   1. Taruh file gambar (.jpg/.png) atau .pdf ke folder: assets/certificates/
 *   2. Salin salah satu blok di bagian `certificates` lalu ubah `file`-nya.
 * - Untuk mengganti Foto Profil:
 *   Taruh foto di assets/images/ lalu ubah `profile.avatar`.
 * - Untuk mengganti File CV PDF:
 *   Taruh file PDF di assets/cv/ lalu ubah `profile.cvFile`.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  profile: {
    fullName: "Muhammad Rizqi",
    nickname: "Rizqi",
    location: "Depok, Jawa Barat",
    avatar: "assets/images/avatar-placeholder.svg", // Ganti dengan misal: "assets/images/profile.jpg"
    cvFile: "assets/cv/CV-Muhammad-Rizqi.pdf",     // Ganti dengan file CV PDF asli kamu
    email: "m.rizqi250813@gmail.com",
    githubUsername: "Muhammad Rizqi",
    githubUrl: "https://github.com/", // Ganti dengan URL profil GitHub kamu, misal: "https://github.com/username"
    role: {
      id: "Siswa SMPN 16 Depok • Humas OSIS • Web Developer & Public Speaker",
      en: "SMPN 16 Depok Student • OSIS Public Relations • Web Developer & Public Speaker"
    },
    headline: {
      id: "Pelajar muda dari Depok yang aktif di OSIS, berpengalaman sebagai MC, dan terus bertumbuh di dunia Web Development.",
      en: "A young student from Depok active in student council (OSIS), experienced as an MC, and continuously growing in Web Development."
    },
    motto: {
      id: "“Tak ada hal yang mustahil bagi jiwa yang bersungguh-sungguh menginginkannya.”",
      en: "“Nothing is impossible for a soul who earnestly desires it.”"
    },
    about: {
      id: [
        "Halo! Saya Muhammad Rizqi, biasa dipanggil Rizqi. Saat ini saya duduk di kelas 7 SMPN 16 Depok dan menjabat sebagai Humas di OSIS SMPN 16 Depok.",
        "Saya memiliki minat besar di bidang Public Speaking (khususnya menjadi MC untuk berbagai acara) dan Web Development. Di waktu luang, saya senang bermain game, bermain musik terutama gitar, dan bernyanyi. Cita-cita saya adalah menjadi seorang Pilot."
      ],
      en: [
        "Hello! I'm Muhammad Rizqi, usually called Rizqi. I am currently a 7th-grade student at SMPN 16 Depok and serve as Public Relations (Humas) in OSIS SMPN 16 Depok.",
        "I have a strong passion for Public Speaking (especially as an Event MC) and Web Development. In my free time, I enjoy playing games, playing music—especially guitar—and singing. My dream is to become a Pilot."
      ]
    },
    quickFacts: [
      {
        label: { id: "Domisili", en: "Location" },
        value: { id: "Depok, Jawa Barat", en: "Depok, West Java" }
      },
      {
        label: { id: "Pendidikan Saat Ini", en: "Current School" },
        value: { id: "SMPN 16 Depok (Kelas 7)", en: "SMPN 16 Depok (Grade 7)" }
      },
      {
        label: { id: "Cita-cita", en: "Dream Career" },
        value: { id: "Pilot", en: "Pilot" }
      },
      {
        label: { id: "Hobi", en: "Hobbies" },
        value: { id: "Gitar, Bernyanyi, Gaming", en: "Guitar, Singing, Gaming" }
      }
    ]
  },

  education: [
    {
      period: { id: "2026 — Sekarang", en: "2026 — Present" },
      school: "SMPN 16 Depok",
      level: { id: "Sekolah Menengah Pertama (Kelas 7)", en: "Junior High School (Grade 7)" },
      description: {
        id: "Aktif sebagai pengurus OSIS bidang Humas dan dipercaya menjadi MC pada acara sekolah lintas tingkat (Kelas 7–9).",
        en: "Active as OSIS Public Relations officer and trusted as MC for cross-grade school events (Grades 7–9)."
      }
    },
    {
      period: { id: "Lulusan SD", en: "Elementary Graduate" },
      school: "SDN Tapos 04",
      level: { id: "Sekolah Dasar", en: "Elementary School" },
      description: {
        id: "Aktif mengikuti kompetisi sekolah, termasuk meraih Juara 2 Lomba Adzan dan berpartisipasi dalam Lomba Maca Sajak saat kelas 5 SD.",
        en: "Actively participated in school competitions, including winning 2nd Place in the Adzan Competition and joining the Maca Sajak (poetry reading) Competition in 5th grade."
      }
    }
  ],

  experiences: [
    {
      type: { id: "Organisasi", en: "Organization" },
      period: { id: "18 Desember 2026 — Sekarang", en: "December 18, 2026 — Present" },
      title: { id: "Humas — OSIS SMPN 16 Depok", en: "Public Relations (Humas) — OSIS SMPN 16 Depok" },
      description: {
        id: "Bertanggung jawab menjembatani komunikasi internal maupun eksternal organisasi serta mendukung publikasi dan penyampaian informasi kegiatan sekolah.",
        en: "Responsible for bridging internal and external organization communication and supporting publication and information delivery for school activities."
      }
    },
    {
      type: { id: "Public Speaking", en: "Public Speaking" },
      period: { id: "SMPN 16 Depok", en: "SMPN 16 Depok" },
      title: { id: "Master of Ceremony (MC) Acara Sekolah", en: "Master of Ceremony (MC) for School Event" },
      description: {
        id: "Memandu acara di SMPN 16 Depok yang dihadiri oleh 3 tingkat siswa sekaligus (Kelas 7, Kelas 8, dan Kelas 9).",
        en: "Hosted a school event at SMPN 16 Depok attended by all 3 grade levels (Grades 7, 8, and 9)."
      }
    }
  ],

  achievements: [
    {
      year: { id: "Kelas 5 SD", en: "5th Grade" },
      badge: { id: "Juara 2", en: "2nd Place" },
      title: { id: "Lomba Adzan", en: "Adzan Competition" },
      place: "SDN Tapos 04",
      description: {
        id: "Meraih peringkat Juara 2 dalam Lomba Adzan tingkat sekolah saat duduk di bangku kelas 5 SD.",
        en: "Won 2nd Place in the school-level Adzan Competition during 5th grade."
      }
    },
    {
      year: { id: "Kelas 5 SD", en: "5th Grade" },
      badge: { id: "Peserta", en: "Participant" },
      title: { id: "Lomba Maca Sajak", en: "Maca Sajak (Poetry Reading) Competition" },
      place: "SDN Tapos 04",
      description: {
        id: "Berpartisipasi dalam Lomba Maca Sajak di kelas 5 SD untuk mengasah keberanian tampil dan intonasi berbicara di depan umum.",
        en: "Participated in the Maca Sajak competition in 5th grade to sharpen stage confidence and public speaking intonation."
      }
    }
  ],

  /**
   * DAFTAR SERTIFIKAT
   * Mendukung file gambar (.svg, .png, .jpg, .webp) maupun .pdf!
   * Cukup taruh file di folder `assets/certificates/` dan ubah `file` di bawah.
   */
  certificates: [
    {
      id: "ldks",
      title: { id: "Sertifikat LDKS", en: "LDKS Certificate" },
      subtitle: {
        id: "Latihan Dasar Kepemimpinan Siswa — SMPN 16 Depok",
        en: "Basic Student Leadership Training — SMPN 16 Depok"
      },
      year: "2026",
      issuer: "SMPN 16 Depok",
      file: "assets/certificates/ldks-placeholder.svg" // Ganti misal ke: "assets/certificates/sertifikat-ldks.pdf"
    },
    {
      id: "ldko",
      title: { id: "Sertifikat LDKO", en: "LDKO Certificate" },
      subtitle: {
        id: "Latihan Dasar Kepemimpinan OSIS — OSIS SMPN 16 Depok",
        en: "Basic OSIS Leadership Training — OSIS SMPN 16 Depok"
      },
      year: "2026",
      issuer: "OSIS SMPN 16 Depok",
      file: "assets/certificates/ldko-placeholder.svg" // Ganti misal ke: "assets/certificates/sertifikat-ldko.pdf"
    }
  ],

  skills: {
    technical: [
      { name: "HTML5", level: { id: "Sedang Dipelajari & Dipraktikkan", en: "Learning & Practicing" } },
      { name: "CSS3", level: { id: "Sedang Dipelajari & Dipraktikkan", en: "Learning & Practicing" } },
      { name: "JavaScript", level: { id: "Sedang Dipelajari & Dipraktikkan", en: "Learning & Practicing" } },
      { name: "Python", level: { id: "Sedang Dipelajari & Dipraktikkan", en: "Learning & Practicing" } },
      { name: "Git & GitHub", level: { id: "Version Control & Pages", en: "Version Control & Pages" } },
      { name: "Figma", level: { id: "UI/UX Wireframing", en: "UI/UX Wireframing" } },
      { name: "Canva", level: { id: "Desain Grafis & Publikasi", en: "Graphic Design & Media" } }
    ],
    soft: [
      { name: "Public Speaking & MC", detail: { id: "Berpengalaman memandu acara 3 tingkat siswa", en: "Experienced hosting 3-grade school events" } },
      { name: "Komunikasi & Humas", detail: { id: "Pengurus OSIS bidang Humas", en: "OSIS Public Relations officer" } },
      { name: "Kepemimpinan", detail: { id: "Lulusan pelatihan LDKS & LDKO", en: "Certified in LDKS & LDKO training" } }
    ]
  },

  projects: [
    {
      title: { id: "Website Portofolio Pribadi", en: "Personal Portfolio Website" },
      status: { id: "Aktif", en: "Live" },
      description: {
        id: "Website portofolio responsif dengan fitur bilingual (ID/EN), Dark/Light Mode, Certificate Viewer (PDF/Gambar), serta Pratinjau CV yang bisa langsung dicetak ke PDF.",
        en: "Responsive portfolio website featuring bilingual toggle (ID/EN), Dark/Light Mode, Certificate Viewer (PDF/Image), and printable CV Preview."
      },
      tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      demoUrl: "#",
      repoUrl: "https://github.com/"
    },
    {
      title: { id: "Slot Proyek Berikutnya", en: "Upcoming Project Slot" },
      status: { id: "Segera Hadir", en: "Coming Soon" },
      description: {
        id: "Ruang khusus untuk proyek Web Development atau Python berikutnya yang sedang dikembangkan. Mudah ditambahkan langsung dari file js/data.js.",
        en: "Dedicated slot for upcoming Web Development or Python projects currently in progress. Easily customizable from js/data.js."
      },
      tags: ["Python", "Web Dev", "Figma"],
      demoUrl: "",
      repoUrl: ""
    }
  ],

  ui: {
    id: {
      nav: {
        about: "Tentang",
        experience: "Pengalaman",
        certificates: "Sertifikat",
        skills: "Skill",
        projects: "Proyek",
        cv: "CV",
        contact: "Kontak"
      },
      hero: {
        greeting: "Halo, saya",
        downloadCv: "Unduh CV",
        previewCv: "Pratinjau CV",
        viewWork: "Lihat Portofolio"
      },
      sections: {
        aboutTitle: "Tentang Saya & Pendidikan",
        aboutSubtitle: "Mengenal latar belakang, minat, dan perjalanan sekolah saya.",
        eduTitle: "Riwayat Pendidikan",
        expTitle: "Pengalaman & Prestasi",
        expSubtitle: "Rekam jejak organisasi OSIS, public speaking, dan perlombaan.",
        orgHeading: "Organisasi & Public Speaking",
        achHeading: "Prestasi Lomba",
        certTitle: "Sertifikat",
        certSubtitle: "Klik sertifikat untuk melihat pratinjau gambar atau PDF langsung di browser.",
        viewCertBtn: "Lihat Sertifikat",
        skillsTitle: "Keahlian & Teknologi",
        skillsSubtitle: "Kombinasi keterampilan teknis pengembangan web dan komunikasi publik.",
        techHeading: "Web Development & Tools",
        softHeading: "Public Speaking & Organisasi",
        projectsTitle: "Proyek",
        projectsSubtitle: "Karya dan eksperimen yang pernah maupun sedang saya bangun.",
        cvTitle: "Curriculum Vitae (CV)",
        cvSubtitle: "Unduh CV dalam format PDF atau buka pratinjau interaktif untuk dicetak langsung.",
        cvDownloadBtn: "Download CV (PDF)",
        cvPreviewBtn: "Buka Pratinjau & Print PDF",
        contactTitle: "Mari Terhubung",
        contactSubtitle: "Terbuka untuk kolaborasi proyek web, undangan MC acara, atau diskusi seputar teknologi.",
        copyEmailBtn: "Salin Email",
        copiedToast: "Email berhasil disalin!",
        openTab: "Buka di Tab Baru",
        downloadFile: "Unduh File",
        printPdf: "Print / Save as PDF",
        close: "Tutup",
        demo: "Lihat Demo",
        repo: "Kode Sumber",
        footerNote: "Dibangun dengan HTML, CSS & Vanilla JS • Siap di-host di GitHub Pages."
      }
    },
    en: {
      nav: {
        about: "About",
        experience: "Experience",
        certificates: "Certificates",
        skills: "Skills",
        projects: "Projects",
        cv: "CV",
        contact: "Contact"
      },
      hero: {
        greeting: "Hi, I'm",
        downloadCv: "Download CV",
        previewCv: "Preview CV",
        viewWork: "View Portfolio"
      },
      sections: {
        aboutTitle: "About Me & Education",
        aboutSubtitle: "Getting to know my background, interests, and school journey.",
        eduTitle: "Education History",
        expTitle: "Experience & Achievements",
        expSubtitle: "Track record in student council (OSIS), public speaking, and competitions.",
        orgHeading: "Organization & Public Speaking",
        achHeading: "Competition Achievements",
        certTitle: "Certificates",
        certSubtitle: "Click any certificate to preview the image or PDF directly in your browser.",
        viewCertBtn: "View Certificate",
        skillsTitle: "Skills & Technologies",
        skillsSubtitle: "A blend of web development technical skills and public communication.",
        techHeading: "Web Development & Tools",
        softHeading: "Public Speaking & Leadership",
        projectsTitle: "Projects",
        projectsSubtitle: "Works and experiments I have built and am currently developing.",
        cvTitle: "Curriculum Vitae (CV)",
        cvSubtitle: "Download my CV as a PDF or open the interactive preview to print directly.",
        cvDownloadBtn: "Download CV (PDF)",
        cvPreviewBtn: "Open Preview & Print PDF",
        contactTitle: "Let's Connect",
        contactSubtitle: "Open for web project collaborations, event MC invitations, or tech discussions.",
        copyEmailBtn: "Copy Email",
        copiedToast: "Email copied to clipboard!",
        openTab: "Open in New Tab",
        downloadFile: "Download File",
        printPdf: "Print / Save as PDF",
        close: "Close",
        demo: "Live Demo",
        repo: "Source Code",
        footerNote: "Built with HTML, CSS & Vanilla JS • Ready for GitHub Pages."
      }
    }
  }
};

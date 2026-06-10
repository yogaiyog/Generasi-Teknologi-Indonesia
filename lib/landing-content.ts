import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarRange,
  Code2,
  GraduationCap,
  Handshake,
  Layers3,
  LayoutPanelTop,
  LucideIcon,
  MonitorSmartphone,
  School,
  ShieldCheck,
  Users,
} from "lucide-react";

export type IconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navItems = [
  { label: "Tentang", href: "#tentang" },
  { label: "Program", href: "#program" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

export const kbliItems: IconItem[] = [
  {
    title: "Pendidikan dan Pelatihan",
    description: "Pendidikan dan pelatihan untuk mendukung pengembangan talenta digital.",
    icon: GraduationCap,
  },
  {
    title: "Platform Coding dan Software",
    description: "Platform coding dan software untuk pengalaman belajar yang lebih terukur.",
    icon: Code2,
  },
  {
    title: "Event dan Kompetisi",
    description: "Event dan kompetisi teknologi yang dirancang untuk pembinaan dan eksposur.",
    icon: CalendarRange,
  },
  {
    title: "Konsultasi Sekolah dan Kurikulum",
    description: "Konsultasi sekolah dan kurikulum untuk penguatan program pembelajaran teknologi.",
    icon: School,
  },
];

export const programItems: IconItem[] = [
  {
    title: "Junior Tech Competition",
    description: "Kompetisi untuk mendorong keberanian, kreativitas, dan performa peserta didik di bidang teknologi.",
    icon: BadgeCheck,
  },
  {
    title: "Seminar Teknologi",
    description: "Forum edukatif yang mempertemukan sekolah, siswa, orang tua, dan pelaku industri.",
    icon: Users,
  },
  {
    title: "Workshop Coding",
    description: "Pelatihan praktik yang membantu peserta memahami konsep coding secara aplikatif.",
    icon: BookOpen,
  },
  {
    title: "Pelatihan Guru",
    description: "Program peningkatan kapasitas pengajar agar siap menyampaikan materi teknologi secara relevan.",
    icon: GraduationCap,
  },
  {
    title: "Konsultasi Sekolah",
    description: "Pendampingan untuk sekolah yang ingin mengembangkan program, kelas, atau aktivitas coding.",
    icon: Building2,
  },
  {
    title: "Platform Belajar Coding",
    description: "Sarana pembelajaran digital untuk mendukung proses belajar yang fleksibel dan terstruktur.",
    icon: LayoutPanelTop,
  },
  {
    title: "Sistem Ujian/Lomba Online",
    description: "Infrastruktur digital untuk pelaksanaan evaluasi, ujian, atau kompetisi secara efisien.",
    icon: MonitorSmartphone,
  },
];

export const audienceItems: IconItem[] = [
  {
    title: "Sekolah",
    description: "Mitra untuk program coding, workshop, kompetisi, dan penguatan kegiatan teknologi di lingkungan sekolah.",
    icon: School,
  },
  {
    title: "Institusi Kursus Coding",
    description: "Kolaborasi program, event, dan platform yang dapat memperluas jangkauan serta kualitas layanan edukasi.",
    icon: Code2,
  },
  {
    title: "Orang Tua Peserta",
    description: "Ruang informasi yang membantu keluarga menilai kredibilitas program, event, dan penyelenggara.",
    icon: ShieldCheck,
  },
  {
    title: "Sponsor",
    description: "Peluang mendukung program yang relevan dengan pendidikan, teknologi, dan pengembangan talenta muda.",
    icon: Handshake,
  },
  {
    title: "Investor & Strategic Partner",
    description: "Pengantar bagi pihak yang ingin memahami arah bisnis dan potensi kolaborasi jangka panjang.",
    icon: BriefcaseBusiness,
  },
];

export const portfolioItems: IconItem[] = [
  {
    title: "Program dan pelatihan",
    description: "Tempat untuk menampilkan pelaksanaan workshop, seminar, pelatihan guru, dan aktivitas pembelajaran lainnya.",
    icon: Layers3,
  },
  {
    title: "Kompetisi dan event",
    description: "Ruang untuk menunjukkan dokumentasi lomba, event teknologi, dan partisipasi peserta yang pernah berjalan.",
    icon: CalendarRange,
  },
  {
    title: "Mitra dan kolaborasi",
    description: "Slot untuk partner sekolah, sponsor, komunitas, atau institusi yang pernah terlibat dalam kegiatan.",
    icon: Handshake,
  },
];

export const faqItems = [
  {
    question: "Apakah Talenta Teknologi Indonesia hanya menyelenggarakan lomba?",
    answer:
      "Tidak. Perusahaan ini juga menyiapkan seminar teknologi, workshop coding, pelatihan guru, konsultasi sekolah, platform belajar coding, dan sistem ujian atau lomba online.",
  },
  {
    question: "Apakah program bisa disesuaikan dengan kebutuhan sekolah?",
    answer:
      "Ya. Arah program dapat disusun berdasarkan tujuan kegiatan, profil peserta, format pelaksanaan, dan kebutuhan institusi.",
  },
  {
    question: "Mengapa landing page ini penting untuk orang tua peserta?",
    answer:
      "Halaman ini dirancang untuk membantu orang tua memahami identitas perusahaan, ruang lingkup usaha, serta bentuk program yang ditawarkan sebelum mengikuti kegiatan.",
  },
  {
    question: "Apakah tersedia ruang untuk sponsor atau strategic partner?",
    answer:
      "Tersedia. Halaman ini memang disusun agar sponsor dan mitra strategis dapat melihat peluang kolaborasi yang relevan sejak awal.",
  },
];

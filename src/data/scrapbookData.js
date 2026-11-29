export const scrapbookData = {
  // [UBAH DI SINI] Informasi Utama & Header
  recipientName: "Nama Pacarmu",
  age: 22,
  birthDateLabel: "DEC 03 • AIR MAIL KEEPSAKE",
  sinceYear: "Kept since 2004",
  songTitle: "Our Favorite Song",

  // [UBAH DI SINI] 3 Tag Milestone di bawah Banner (HomeTab)
  milestones: [
    { icon: "🎂", label: "22 Years", bg: "bg-kraft/70 text-espresso" },
    { icon: "📸", label: "365+ Days Together", bg: "bg-powder-blue/60 text-espresso" },
    { icon: "💌", label: "Special Edition", bg: "bg-kraft/40 text-espresso" },
  ],

  // [UBAH DI SINI] Isi Surat Utama (HomeTab)
  letter: {
    greeting: "Dearest [Nama Pacarmu],",
    paragraphs: [
      "Selamat ulang tahun yang ke-22! Melihat semua perjalanan dan momen kecil yang sudah kita lewati sejauh ini, ada satu hal yang selalu bikin aku bersyukur: kehadiranmu selalu membawa ketenangan dan kehangatan di setiap harinya.",
      "Terima kasih sudah menjadi pribadi yang hebat, sabar, dan selalu mengusahakan yang terbaik. Semoga di usia yang baru ini, semua hal baik yang kamu semogakan satu per satu terwujud dengan cara yang paling indah."
    ],
    signOff: "With endless love & warmest wishes ♡",
    footerNote: "Archived specially for you • 2026",
  },

  // [UBAH DI SINI] 1 Foto Polaroid Sorotan di Bagian Bawah HomeTab
  featuredPolaroid: {
    imageUrl: "/images/memories/mem1.jpg",
    caption: "“Salah satu momen favoritku bareng kamu”",
    pageNumber: "P. 01",
  },

  // [UBAH DI SINI] Daftar Foto Album untuk MemoryTab
  memories: [
    {
      id: 1,
      imageUrl: "/images/memories/mem1.jpg",
      date: "14 FEB 2025",
      caption: "First coffee date yang grogi banget ☕",
      backStory: "Waktu itu kita ngobrol sampai kafe hampir tutup dan lupa waktu.",
      tilt: "-rotate-2",
      tapeColor: "bg-powder-blue/80",
    },
    {
      id: 2,
      imageUrl: "/images/memories/mem2.jpg",
      date: "20 JUN 2025",
      caption: "Jalan sore tanpa tujuan jelas 🌤️",
      backStory: "Cuma muter-muter nyari jajanan pinggir jalan, tapi rasanya seru banget.",
      tilt: "rotate-2",
      tapeColor: "bg-kraft/85",
    },
    {
      id: 3,
      imageUrl: "/images/memories/mem3.jpg",
      date: "12 OCT 2025",
      caption: "Foto dadakan sebelum hujan turun 🌧️",
      backStory: "Berteduh berdua sambil ketawa-ketawa karena kehujanan dikit.",
      tilt: "-rotate-1",
      tapeColor: "bg-dusty-blue/60",
    },
    {
      id: 4,
      imageUrl: "/images/memories/mem4.jpg",
      date: "03 DEC 2026",
      caption: "Here's to many more chapters! ✨",
      backStory: "Semoga album ini terus penuh sama foto-foto baru kita ke depannya.",
      tilt: "rotate-1",
      tapeColor: "bg-powder-blue/80",
    },
  ],

  // [UBAH DI SINI] Data Kartu Profil untuk LoveTab
  profile: {
    fullName: "Nama Lengkap Pacarmu",
    nickname: "The Birthday Star ✨",
    birthDate: "03 Desember 2004",
    photoUrl: "/images/profile.jpg", // Pastikan ada foto di public/images/profile.jpg
    bio: "Penyuka kopi susu, jalan sore, dan selalu berhasil bikin hari-hari terasa jauh lebih hangat.",
    favorites: [
      { label: "Favorite Drink", value: "Iced Coffee / Matcha" },
      { label: "Comfort Food", value: "Sushi & Makanan Pedas" },
      { label: "Love Language", value: "Quality Time & Food" },
    ],
  },

  // [UBAH DI SINI] Pilihan Menu pada Voucher Makan (LoveTab)
  mealOptions: [
    { id: "japanese", label: "Sushi / Ramen / Japanese Food 🍣" },
    { id: "kbbq", label: "All You Can Eat / Korean BBQ 🥩" },
    { id: "western", label: "Steak / Pasta / Western 🍝" },
    { id: "cafe", label: "Cafe Hopping & Dessert Manis 🍰" },
    { id: "streetfood", label: "Jajanan Favorit / Makan Malam Bebas Pilih 🍜" },
  ],
};
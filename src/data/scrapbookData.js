import ismurfImg from '../assets/ismurf.jpg';
import pensi2025Img from '../assets/pensi2025.jpg';
import pensi2026Img from '../assets/pensi2026.jpg';
import photoboothImg from '../assets/photobooth-1.jpg';
import sungaiImg from '../assets/sungai.jpg';
import pensi2024Img from '../assets/pensi2024.jpg';
import diksiImg from '../assets/diksi.jpg';
import lingsImg from '../assets/lings.jpg';

export const scrapbookData = {
  // Informasi Utama & Header
  recipientName: "Lingga Dwi Al Farizi",
  age: 22,
  birthDateLabel: "DEC 03 • Special Day",
  sinceYear: "hari special untuk orang special",

  // Tag Milestone di bawah Banner (HomeTab)
  milestones: [
    { icon: "🎂", label: "22 Years", bg: "bg-kraft/70 text-espresso" },
    { icon: "📸", label: "03 Desember 2026", bg: "bg-powder-blue/60 text-espresso" },
  ],

  letter: {
    greeting: "Untuk Lingga Dwi Al Farizi",
    paragraphs: [
      "Selamat ulang tahun, sayangku! Ulang tahunmu ini bukan cuma pertanda bertambahnya umur kamu sayang, tapi juga pertanda kalau kamu berhasil melewati 1 tahun lagi.",
      "Di perputaran ke-365 hari ini, kamu udah berhasil melalui banyak hal sayang. Mulai dari hari yang bikin kamu pingin ngulang hari itu terus, sampai hari yang bikin kamu sempat meragukan dirimu sendiri. Di antara semua itu, aku yakin sayang, itu yang bikin kamu sampai di titik ini. Kamu pasti pernah mikir, bisa nggak yaa aku ngelewati hari besok, sempat merasa kecil di dunia yang nuntut hal besar ini. Tapi kamu harus tau sayang, di antara besarnya harapan dunia ke kamu, aku berdoa semoga kamu juga selalu diberi keberkahan yang nggak kalah besar yaa sayangku.",
      "Di hari yang spesial ini, aku mau berterima kasih sama kamu. Terima kasih untuk setiap kali kamu memilih buat bertahan. Terima kasih untuk setiap kali kamu berusaha mencoba lagi. Terima kasih untuk setiap kali kamu sudah mati-matian ikhlas buat hal-hal yang di luar kendali kamu. Dan terima kasih juga, untuk selalu mengusahakan yang terbaik.",
      "Selamat ulang tahun, cintaku! Semoga setiap hal yang hilang dan belum tercapai, digantikan oleh hal-hal yang jauh lebih baik dan bahkan yang terbaik. Semoga setiap hal yang diam-diam kamu semogakan tiap malam, segera terwujud yaa sayang. Semoga di usia 22 tahun dan seterusnya, tiap harinya selalu dikasih kelancaran dan keberkahan yaa sayangku. Dan semoga juga semua yang kamu semogakan segera terwujud yaa sayang, ayoo kita usahakan sama-sama yaa, aku sama kamu sayang hehehe",
      "Coba kamu merem sebentar sayang, bayangin hal-hal yang berkesan buat kamu, momen-momen kamu ngeraguin dirimu sendiri sampai hal-hal yang udah kamu capai meskipun kamu nggak yakin ini bisa dilalui.",
      "Last but not least, jangan pernah ngerasa sendirian yaa sayang. Di antara hari baik dan hari yang bikin kamu sedih, di antara sayangku yang percaya sama dirinya, sayangku yang juga pernah ngerasa kecil sama dirinya sendiri, sayangku yang lagi capek, lagi marah, lagi bingung, lagi kecewa, lagi sedih, lagi badmood sama klub bolanya itu, sayangku yang lagi main catur, lagi gym, lagi iscom, lagi makan ndublek, lagi ngopi, lagi ngepod, lagi tidur, lagi hmmmmm, lagi tengil, lagi nakal, lagi jail hihh, lagi ngeselin ih, lagi ngambek, sampe sayangku yang lagi mimutt heheheh, kamu bakal selalu jadi sayangku hihiihih.",
      "Aku sayang sama kamu di setiap harimu sayang, bukan cuma di hari terbaikmu, tapi juga hari pas kamu merasa kecil sayang. Nggak cuma hari spesialmu, nggak cuma hari pas kamu imut, tapi setiap hari selama itu kamu. Selama itu kamu, kita mengusahakan semuanya bareng-bareng yaa sayang. Kamu nggak harus selalu kuat, tapi kita yang bakal selalu saling menguatkan yaa sayanggg!"
    ],
    signOff: "Dibuat dengan sayang, untuk orang tersayang ♡",
    footerNote: "Archived specially for you • 2026",
  },

  // 1 Foto Polaroid Sorotan di Bagian Bawah HomeTab
  featuredPolaroid: {
    imageUrl: photoboothImg,
    caption: "“Kalo gula itu manis, yang ini lebih manis”",
    pageNumber: "P. 01",
  },

  // Daftar Foto Album untuk MemoryTab (Tanpa date)
  memories: [
    {
      id: 1,
      imageUrl: photoboothImg,
      caption: "Photobooth Pertama",
      backStory: " ini pertama kali kita photobooth, bahkan sampai di detik ini, sayangku ke kamuu slaluu bertambah hih Hi",
      tilt: "-rotate-2",
      tapeColor: "bg-powder-blue/80",
    },
    {
      id: 2,
      imageUrl: pensi2024Img,
      caption: "Pensi 2024",
      backStory: " pensi pertama kitaa hihihi, waktu kita masih malu maluu, sekarang ga punyaa malu sampe kentut di depanmu",
      tilt: "rotate-2",
      tapeColor: "bg-kraft/85",
    },
    {
      id: 3,
      imageUrl: pensi2025Img,
      caption: "Pensi 2025",
      backStory: " pensii keduaa kitaa di tengah gonjang ganjing hidup kita berduaa, tapi bareng sama kamu bikin aku tetep punya tempat pulang",
      tilt: "-rotate-1",
      tapeColor: "bg-dusty-blue/60",
    },
    {
      id: 4,
      imageUrl: pensi2026Img,
      caption: "Pensi 2026",
      backStory: "ini pensi terakhir kita, terimakasihh yaa sayang sudah membersamai akuu dan bikin aku lebih berani menghadapi dunia soalnya ada kamu",
      tilt: "rotate-1",
      tapeColor: "bg-powder-blue/80",
    },
    {
      id: 5,
      imageUrl: ismurfImg,
      caption: "Ismurf",
      backStory: "pas lagi ismurf, ada back sound cie ciee dari jauhh hihihihi, katamu kamu jadi pak jokowi",
      tilt: "rotate-1",
      tapeColor: "bg-powder-blue/80",
    },

    {
      id: 6,
      imageUrl: sungaiImg,
      caption: "Menatap apa yaa inii",
      backStory: "kamu ga harus jadii kuat pas sama aku sayangg, kamu bisa selalu sender ke pundakku, kita saling menguatkan yaa sayangku",
      tilt: "rotate-1",
      tapeColor: "bg-powder-blue/80",
    },

    {
      id: 7,
      imageUrl: diksiImg,
      caption: "Diksi",
      backStory: "terimakasih sayang sudah ngajarin aku apa itu kata 'saling', saling bersandar, saling terbuka, saling mengerti meskipun aku kadangg masih banyak kurangnya hehhehe, tapi pasti selalu aku usahakan sayang, kita saling mengusahakan yaa 💖",
      tilt: "rotate-1",
      tapeColor: "bg-powder-blue/80",
    },
  ],

  // Data Kartu Profil untuk LoveTab
  profile: {
    fullName: "Lingga Dwi Al Farizi",
    nickname: "The Birthday Star ✨",
    birthDate: "03 Desember 2004",
    photoUrl: lingsImg,
    bio: "Mahasiswa sistem informasi ora sepele, London is Blue, cinta chelsea tapi juga cinta aku YAHAHAHAHHA",
    favorites: [
      { label: "Hobi", value: "Tengil, catur, gunung, chelsea" },
      { label: "Zodiak", value: "Sagitarius" },
      { label: "Love Language", value: "Tahta" },
    ],
  },

  // Pilihan Menu pada Voucher Makan (Hanya pilih salah satu)
  mealOptions: [
    { id: "butterhub", label: "Butter Hub - Main Course and Drink" },
    { id: "coopers", label: "Coopers - Main Course and Drink" },
    { id: "western", label: "Bakmi Kembali Dyaya - Main Course and Drink" },
    { id: "cafe", label: "Cafe Hopping & Dessert Manis 🍰" },
    { id: "streetfood", label: "Jajanan Favorit / Makan Malam Bebas Pilih 🍜" },
  ],

  // Pilihan Waktu Jalan (Bisa pilih salah satu atau lebih)
  timeOptions: [
    { id: "jumat", label: "Jumat sebelum kita ngonser" },
    { id: "sabtu", label: "Sabtu, 5 Desember sambil sekalian nugas" },
    { id: "reschedule", label: "Reschedule by chat" },
  ],
};
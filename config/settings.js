/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║        OCEAN NEW YEAR — SEMUA PENGATURAN DI SINI            ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "220226";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "rifki harsya";


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Merry Christmas, Please Don't Call",
    artist: "Bleachers",
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Senyummu selalu jadi bagian favorit dari hariku." },
  { file: "img2.jpeg", caption: "Terima kasih sudah membuat hatiku terasa penuh." },
  { file: "img3.jpeg", caption: "Setiap detik bersamamu selalu berarti." },
  { file: "img4.jpeg", caption: "Di antara banyak hal baik tahun ini, kamu yang paling indah." },
  { file: "img5.jpeg", caption: "Bersamamu, hari biasa pun terasa istimewa." },
  { file: "img6.jpeg", caption: "Kamu selalu jadi tempat ternyaman untuk pulang." },
  { file: "img7.jpeg", caption: "Kalau boleh mengulang satu momen, aku tetap pilih kita." },
  { file: "img8.jpeg", caption: "Orang favoritku, tahun ini dan seterusnya." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Halooo, sayang. Sebelum tahun ini berakhir, aku mau menyampaikan sesuatu buat kamu. Makasih ya sudah jadi bagian dari ceritaku tahun ini. Mungkin kamu adalah kado paling indah tahun ini, dan semoga sampai seterusnya. Makasih karena sampai hari ini kita masih sama-sama bertahan, dan makasih juga sudah mau menurunkan ego saat kita berantem. Maaf kalau aku masih banyak kurangnya. Aku janji, tahun depan aku akan berusaha jadi lebih baik 🥺👉👈",
  "Di tahun ini sampai tahun selanjutnya, aku cuma mau kamu tetap jadi orangnya. Buat tahun depan, aku cuma mau mendoakanmu dengan amin paling serius: semoga pacarku sukses, bisa mewujudkan apa yang dia impikan dari dulu, dan membanggakan keluarga serta orang tuanya. Bonusnya, semoga bisa nikahin aku 😿🤲 AAMINNN...",
  "Di tahun baru nanti aku nggak minta kamu jadi sempurna. Aku cuma berharap kamu selalu punya alasan untuk bahagia dan jangan terlalu keras sama diri sendiri. Kalau dunia bilang laki-laki nggak boleh nangis atau segala macam, kamu boleh lari ke aku, nangis sambil dipeluk. Aku cuma mau jadi tempat pulang yang paling aman buat kamu, sayang 🫂🥺",
  "Semoga setiap hari kita selalu punya banyak cara untuk saling mencintai. Maaf ya kalau kata-kataku alay, tapi katanya hubungan memang harus alay dan lebay, harus ada cewek yang dramatis biar nggak membosankan, kan? Kamu juga bakal lihat aku ngambek tiap hari, tapi nggak akan pernah lihat aku selingkuh 😿😽",
  "Makasih sudah jadi bagian terindah tahun ini. I love you more than you know. HAPPY NEW YEAR, SAYANGG 🫶🏻😽",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Cerita Kita",
    title: "Awal dari Semuanya",
    text:  "Satu cerita yang jadi awal dari banyak hal indah tentang kita.",
  },
  {
    depth: "8m",
    year:  "Hari-Hari Sederhana",
    title: "Hal Kecil yang Berarti",
    text:  "Momen sederhana bersamamu yang selalu punya tempat istimewa di hatiku.",
  },
  {
    depth: "16m",
    year:  "Tetap Bersama",
    title: "Lewati Semuanya Berdua",
    text:  "Kita pernah punya hari yang berat, tapi kita terus belajar dan bertahan bersama.",
  },
  {
    depth: "24m",
    year:  "Tahun yang Baru",
    title: "Memilih Kamu Lagi",
    text:  "Di tahun yang akan datang, aku tetap berharap kita saling memilih dan mencintai.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. HARAPAN TAHUN BARU
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun baru membawa banyak ketenangan dan kebahagiaan untukmu." },
  { icon: "shell",   text: "Semoga hari-harimu dipenuhi hal baik dan malam-malammu terasa damai." },
  { icon: "star",    text: "Semoga satu per satu impianmu terwujud, termasuk yang sudah kamu simpan sejak lama." },
  { icon: "compass", text: "Semoga langkahmu selalu dimudahkan dan kamu bisa membanggakan keluargamu." },
  { icon: "anchor",  text: "Kalau lelah, istirahat ya. Kamu nggak harus selalu kuat sendirian." },
  { icon: "heart",   text: "Semoga di tahun ini dan seterusnya, kita terus saling memilih. Aamiin." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6281234567890";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hey, I just opened the bottle. Thank you for making my day! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);

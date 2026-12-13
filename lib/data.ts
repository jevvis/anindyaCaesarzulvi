// Isi dari CV, sertifikat, foto, dan jawaban konfirmasi klien (13 Des 2026).
export type L = { id: string; en: string }
const l = (id: string, en: string): L => ({ id, en })
const sama = (s: string): L => ({ id: s, en: s })

export const profile = {
  first: 'Anindya',
  nick: 'Caesar',
  last: 'Zulvi',
  name: 'Anindya Caesar Zulvi',
  role: l('Seni Kuliner & Hospitality', 'Culinary Arts & Hospitality'),
  email: 'anindyazulvi@gmail.com',
  phone: '0812-6362-9174',
  wa: 'https://wa.me/6281263629174',
  linkedin: 'https://www.linkedin.com/in/anindya-caesar-zulvi-2160b7456',
  city: 'Medan',
  cv: '/CV_Anindya_Caesar_Zulvi.pdf',
  year: '2026',
}

export const ui = {
  ticker3: l('Ayo masak bareng', "Let's cook together"),
  invite: l('Mau ngobrol soal dapur, hotel, atau event? Sapa saya lewat salah satu ini.', 'Want to talk kitchens, hotels, or events? Reach me through any of these.'),
  up: l('Kembali ke atas', 'Back to top'),
  folio: l('portofolio', 'portfolio'),
  home: l('Beranda', 'Home'),
  about: l('Tentang', 'About'),
  edu: l('Pendidikan', 'Education'),
  intern: l('Magang', 'Internships'),
  work: l('Kerja', 'Work'),
  skills: l('Keahlian', 'Skills'),
  campus: l('Kampus', 'Campus'),
  certs: l('Sertifikat', 'Certificates'),
  contact: l('Kontak', 'Contact'),
  see: l('Lihat pengalaman', 'See my experience'),
  cv: l('Unduh CV', 'Download CV'),
  pdf: l('Simpan portofolio sebagai PDF', 'Save portfolio as PDF'),
  nickname: l('Panggil saya', 'Call me'),
  aboutTitle: l('Tentang Saya', 'About Me'),
  details: l('Data diri', 'Personal details'),
  eduTitle: l('Pendidikan & Wisuda', 'Education & Graduation'),
  graduated: l('Lulus 2026', 'Class of 2026'),
  toc: l('Daftar Isi', 'Table of Contents'),
  internTitle: l('Pengalaman Magang', 'Internship Experience'),
  workTitle: l('Pengalaman Kerja di Luar Kampus', 'Work Experience Outside Campus'),
  skillTitle: l('Keahlian', 'Skills'),
  soft: l('Soft Skill', 'Soft Skills'),
  digital: sama('Digital Skills'),
  hard: l('Hard Skill', 'Hard Skills'),
  kitchen: l('Catatan Dapur Hong Kong', 'Hong Kong Kitchen Diary'),
  campusTitle: l('Kegiatan di Kampus', 'Campus Activities'),
  award: l('Prestasi', 'Achievement'),
  certTitle: l('Sertifikat', 'Certificates'),
  connect: l('Mari terhubung!', "Let's connect!"),
  bot: l('Tanya tentang Caesar', 'Ask about Caesar'),
  botHi: l('Halo! Pilih pertanyaan di bawah.', 'Hi! Pick a question below.'),
  botNote: l('Jawaban siap pakai, bukan AI.', 'Canned answers, not an AI.'),
}

export const bio = l(
  'Lulusan Seni Kuliner yang tertarik pada dunia hospitality dan pelayanan, dengan pengalaman di hotel profesional, termasuk The St. Regis Hong Kong. Bagi saya, hospitality berarti memahami kebutuhan, membangun hubungan, dan menciptakan pengalaman yang berkesan bagi setiap tamu.',
  'A culinary arts graduate drawn to hospitality and guest service, with professional hotel experience including The St. Regis Hong Kong. To me, hospitality means understanding needs, building relationships, and creating a memorable experience for every guest.',
)
export const facts = [l('D3 Seni Kuliner · IPK 3,98', 'Culinary Arts Diploma · GPA 3.98'), sama('The St. Regis Hong Kong'), l('Juara 1 F&B Exhibition 2025', '1st Place, F&B Exhibition 2025')]
export const ticker = l('Halo, saya Caesar', "Hello, I'm Caesar")
export const ticker2 = l('Seni Kuliner · Hospitality · Food & Beverage', 'Culinary Arts · Hospitality · Food & Beverage')

export const education = {
  statement: l(
    'Saya tamat dari Politeknik Pariwisata Medan, Program Studi Seni Kuliner (D3), pada tahun 2026 dengan IPK 3,98.',
    'I graduated from Politeknik Pariwisata Medan, Culinary Arts Study Program (Diploma III), in 2026 with a GPA of 3.98.',
  ),
  list: [
    { at: 'Politeknik Pariwisata Medan', what: l('D3 Seni Kuliner', 'Diploma in Culinary Arts'), when: '2023 – 2026' },
    { at: 'SMK Negeri 10 Medan', what: l('Tata Boga', 'Culinary (Tata Boga)'), when: '' },
  ],
}

export const toc: { id: string; t: L }[] = [
  { id: 'magang', t: ui.internTitle },
  { id: 'kerja', t: l('Kerja di Luar Kampus', 'Outside Campus') },
  { id: 'kampus', t: ui.campusTitle },
  { id: 'prestasi', t: ui.award },
  { id: 'sertifikat', t: ui.certTitle },
]

export const interns = [
  {
    company: 'The St. Regis Hong Kong',
    badge: l('Internasional · Hong Kong', 'International · Hong Kong'),
    role: sama('Culinary Intern, Western Kitchen'),
    when: l('13 Januari – 22 Juni 2025', '13 January – 22 June 2025'),
    points: [
      l('Membantu operasional dapur harian: persiapan bahan, mise en place, dan produksi masakan Western.', 'Assisted daily kitchen operations: food preparation, mise en place, and Western cuisine production.'),
      l('Menyiapkan, menakar, dan menangani bahan sesuai resep serta standar dapur.', 'Prepared, portioned, and handled ingredients to recipes and kitchen standards.'),
      l('Mendampingi chef saat memasak dan plating dengan kualitas yang konsisten.', 'Supported chefs in cooking and plating while keeping quality consistent.'),
      l('Menerapkan teknik memasak dan mengoperasikan peralatan dapur profesional.', 'Applied culinary techniques and operated professional kitchen equipment.'),
      l('Menjaga keamanan pangan, higienitas, dan sanitasi sesuai prinsip HACCP.', 'Maintained food safety, hygiene, and sanitation in line with HACCP principles.'),
      l('Memastikan penyimpanan, suhu, dan pencegahan kontaminasi silang.', 'Ensured proper storage, temperature control, and prevention of cross-contamination.'),
      l('Bekerja dalam tim multikultural di lingkungan hotel mewah yang serba cepat.', 'Worked in a multicultural team in a fast-paced luxury hotel environment.'),
    ],
    photo: 'hk-depan',
  },
  {
    company: 'Hermes Palace Hotel Medan',
    badge: l('Hotel di Medan', 'Hotel in Medan'),
    role: l('On the Job Training, F&B Product', 'On-the-Job Training, F&B Product'),
    when: l('Januari – Mei 2026', 'January – May 2026'),
    points: [l('Menyelesaikan on the job training di departemen F&B Product.', 'Completed on-the-job training in the F&B Product department.')],
    photo: 'sert-hermes',
  },
  {
    company: 'Hotel Raz Indonesia, Medan',
    badge: l('Hotel di Medan', 'Hotel in Medan'),
    role: l('Praktik Kerja Industri, Tata Boga', 'Industry Practicum, Culinary'),
    when: l('Februari – Mei 2022', 'February – May 2022'),
    points: [l('Praktik kerja industri selama 4 bulan saat di SMK Negeri 10 Medan, dengan hasil "Baik".', 'Four-month industry practicum while at SMK Negeri 10 Medan, graded "Good".')],
    photo: 'sert-raz',
  },
]

export const jobs = [
  {
    company: 'Hardapana Coffeeshop',
    role: sama('Commis / Kitchen Staff'),
    when: l('September 2022 – Desember 2023', 'September 2022 – December 2023'),
    photo: '',
    points: [
      l('Membantu operasional dapur, dari persiapan bahan sampai pengolahan dan penyajian hidangan.', 'Supported kitchen operations from ingredient preparation to cooking and serving.'),
      l('Melakukan food preparation dan menjaga kualitas serta konsistensi produk.', 'Handled food preparation and kept product quality consistent.'),
      l('Menjaga kebersihan area kerja serta standar sanitasi dan keamanan pangan.', 'Kept the work area clean and followed sanitation and food safety standards.'),
      l('Berkoordinasi dengan tim dapur agar pesanan selesai tepat waktu.', 'Coordinated with the kitchen team to deliver orders on time.'),
      l('Mengelola pemakaian bahan baku secara efisien.', 'Managed ingredient usage efficiently.'),
    ],
  },
  {
    company: 'Harmony Wedding and Event Service',
    role: sama('Event & Wedding Organizer'),
    when: l('Januari 2024 – sekarang', 'January 2024 – present'),
    photo: 'wo',
    points: [
      l('Ikut merencanakan dan menjalankan pernikahan serta acara lain, dari persiapan sampai selesai.', 'Helps plan and run weddings and other events from preparation to close.'),
      l('Mengoordinasikan susunan acara serta komunikasi klien, vendor, panitia, dan tim operasional.', 'Coordinates rundowns and communication between clients, vendors, committees, and operations.'),
      l('Memastikan acara berjalan sesuai jadwal dan konsep.', 'Keeps events on schedule and on concept.'),
      l('Menangani kebutuhan dan permintaan klien maupun tamu dengan pelayanan yang baik.', 'Handles client and guest requests with good service.'),
    ],
  },
]

export const soft = ['Public Speaking', 'Leadership & Team Management', 'Communication Skills', 'Problem-Solving & Critical Thinking']
export const digital = [['Microsoft Word', ''], ['Microsoft Excel', ''], ['Microsoft PowerPoint', ''], ['Canva', '/ikon/canva.svg']]
export const hard = ['Knife Skills & Food Preparation', 'Western Cooking Techniques', 'Mise en Place & Kitchen Operations', 'Food Safety, HACCP & Sanitation', 'Food Plating & Presentation']

export const kitchenNote = l('Persiapan, plating, dan hidangan selama magang di Hong Kong.', 'Prep, plating, and dishes from the Hong Kong internship.')
export const kitchen = ['hk-2', 'hk-1', 'hk-3', 'hk-6', 'hk-4', 'hk-5', 'hk-7', 'hk-tim']

export const campus = [
  {
    img: 'media',
    year: '2024',
    role: l('Ketua Media Kreatif', 'Creative Media Lead'),
    org: l('Himpunan Mahasiswa Seni Kuliner', 'Culinary Arts Student Association'),
  },
  {
    img: 'vaganza',
    year: '2025',
    role: l('Ketua Acara', 'Event Chair'),
    org: sama('Kitchen Vaganza'),
  },
]

export const winner = {
  title: l('Juara 1 F&B Exhibition 2025', '1st Place, F&B Exhibition 2025'),
  role: l('Peran: Konseptor', 'Role: Conceptor'),
  text: l(
    'Tema Molecular Gastronomy – Indonesian Heritage Cuisine: hidangan tradisional Nusantara ditafsir ulang menjadi canapé modern tanpa menghilangkan cita rasa aslinya.',
    'Theme Molecular Gastronomy – Indonesian Heritage Cuisine: traditional Indonesian dishes reinterpreted as modern canapés without losing their authentic flavour.',
  ),
  photos: ['juara', 'tim-lomba', 'kanape-1', 'kanape-2', 'kanape-3', 'kanape-5', 'kanape-4'],
}

export const certs = [
  { img: 'sert-bnsp', t: l('Cook KKNI Level III', 'Cook, KKNI Level III'), by: 'BNSP', when: l('Terbit 2023 · perpanjangan sedang diproses', 'Issued 2023 · renewal in progress') },
  { img: 'sert-stregis', t: sama('Internship'), by: 'The St. Regis Hong Kong', when: sama('2025') },
  { img: 'sert-hermes', t: l('On the Job Training F&B Product', 'F&B Product On-the-Job Training'), by: 'Hermes Palace Hotel Medan', when: sama('2026') },
  { img: 'sert-raz', t: l('Praktik Kerja Industri', 'Industry Practicum'), by: 'Hotel Raz Indonesia', when: sama('2022') },
]

export const questions = [
  { q: l('Magang di mana saja?', 'Where did you intern?'), a: l('The St. Regis Hong Kong (2025), Hermes Palace Hotel Medan (2026), dan Hotel Raz Indonesia (2022).', 'The St. Regis Hong Kong (2025), Hermes Palace Hotel Medan (2026), and Hotel Raz Indonesia (2022).') },
  { q: l('Apa keahlian dapurnya?', 'What are the kitchen skills?'), a: l('Knife skills, Western cooking, mise en place, HACCP dan sanitasi, serta plating.', 'Knife skills, Western cooking, mise en place, HACCP and sanitation, and plating.') },
  { q: l('Bagaimana menghubunginya?', 'How can I get in touch?'), a: l('WhatsApp 0812-6362-9174 atau email anindyazulvi@gmail.com.', 'WhatsApp 0812-6362-9174 or email anindyazulvi@gmail.com.') },
]

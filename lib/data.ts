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
  language: l('Bahasa', 'Languages'),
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
  'Lulusan D3 Seni Kuliner Politeknik Pariwisata Medan (IPK 3,98/4,00) dengan pengalaman magang di dapur hotel mewah, termasuk program internasional enam bulan di The St. Regis Hong Kong. Tersertifikasi Cook Level 3 dari BNSP, memahami HACCP, keamanan pangan, dan operasional dapur. Terampil dalam masakan Western dan Indonesia, teknik memasak, serta plating profesional. Ingin membangun karier di operasional dapur hotel dan berkontribusi pada tim kuliner profesional.',
  'Diploma III in Culinary Arts graduate from Politeknik Pariwisata Medan (GPA 3.98/4.00), with internship experience in luxury hotel kitchens, including a six-month international program at The St. Regis Hong Kong. Certified Cook Level 3 by BNSP, with knowledge of HACCP, food safety, and kitchen operations. Skilled in Western and Indonesian cuisine, cooking techniques, and professional plating. Eager to build a career in hotel kitchen operations and contribute to professional culinary teams.',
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
      l('Bertugas di Western Kitchen hotel mewah bintang lima berstandar internasional.', 'Joined the Western Kitchen of a five-star luxury hotel operating to international standards.'),
      l('Mengerjakan persiapan dan pengolahan makanan: teknik potong presisi, metode memasak modern, dan plating profesional.', 'Executed food preparation and cooking, including precision cutting, modern cooking methods, and professional plating.'),
      l('Menyiapkan bahan dan area kerja sebelum jam layanan agar hidangan tersaji tepat waktu dan konsisten.', 'Prepared ingredients and workstations ahead of service to support timely, consistent dish delivery.'),
      l('Menerapkan prinsip HACCP, keamanan pangan, dan sanitasi secara ketat.', 'Followed HACCP principles, food safety, and sanitation requirements strictly.'),
      l('Berkolaborasi dengan tim dapur multinasional untuk menjaga alur kerja, waktu layanan, dan kualitas hidangan.', 'Collaborated with a multinational kitchen team to maintain workflow, service timing, and consistent dish quality.'),
    ],
    photo: 'hk-depan',
  },
  {
    company: 'Hermes Palace Hotel Medan',
    badge: l('Hotel di Medan', 'Hotel in Medan'),
    role: sama('Kitchen Intern'),
    when: l('Januari – Mei 2026', 'January – May 2026'),
    points: [
      l('Membantu operasional dapur hotel sehari-hari, dari persiapan bahan sampai memasak dan plating, dengan bimbingan tim dapur.', 'Assisted daily hotel kitchen operations, from food preparation to cooking and plating, guided by the kitchen team.'),
      l('Menerapkan teknik dasar memasak, teknik memotong, dan penanganan bahan sesuai standar dapur.', 'Applied basic cooking techniques, cutting methods, and ingredient handling per kitchen standards.'),
      l('Menjaga kebersihan area kerja dan sanitasi peralatan demi keamanan pangan.', 'Maintained clean workstations and sanitized equipment to uphold food safety.'),
      l('Menyajikan hidangan dengan rapi sesuai standar penyajian dan arahan tim.', 'Presented finished dishes neatly according to presentation standards and team instructions.'),
      l('Bekerja bersama rekan dapur agar operasional lancar dan pesanan selesai tepat waktu.', 'Worked alongside colleagues to keep operations smooth and orders completed on time.'),
    ],
    photo: 'sert-hermes',
  },
  {
    company: 'Hotel Raz Indonesia, Medan',
    badge: l('Hotel di Medan', 'Hotel in Medan'),
    role: l('Praktik Kerja Industri, Tata Boga', 'Industry Practicum, Culinary'),
    when: l('Februari – Mei 2022', 'February – May 2022'),
    points: [l('Praktik kerja industri selama 4 bulan saat di SMK Negeri 10 Medan, dengan hasil "Baik".', 'Four-month industry practicum while at SMK Negeri 10 Medan, graded "Good".'),
      l('Berlatih pengolahan makanan dasar, persiapan bahan, dan sanitasi dapur di dapur profesional.', 'Practiced basic food processing, ingredient preparation, and kitchen sanitation in a professional kitchen.'),
    ],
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
      l('Menangani tugas dapur harian, dari persiapan bahan sampai memasak dan menyajikan menu sesuai standar mutu.', 'Handled daily kitchen support, from raw material preparation to cooking and serving to quality standards.'),
      l('Menjaga kebersihan dan kerapian area kerja serta prosedur sanitasi dan keamanan pangan.', 'Upheld workstation cleanliness while following sanitation and food safety procedures.'),
      l('Berkoordinasi dengan tim dapur dan tim depan agar pesanan diproses tepat waktu.', 'Liaised with the kitchen and front-of-house teams so orders were processed on time.'),
      l('Mendukung tim di jam sibuk dengan menjaga stok dan kerapian station.', 'Supported the team through busy hours by keeping stations stocked and organized.'),
      l('Mengelola pemakaian bahan baku secara efektif dan mengurangi limbah makanan.', 'Managed raw material usage to support efficiency and minimize food waste.'),
    ],
  },
  {
    company: 'Harmony Wedding and Event Service',
    role: sama('Event & Wedding Organizer'),
    when: l('Januari 2024 – sekarang', 'January 2024 – present'),
    photo: 'wo',
    points: [
      l('Ikut merencanakan dan menjalankan pernikahan serta acara lain, dari persiapan sampai selesai.', 'Took part in planning and running weddings and other events, from preparation to conclusion.'),
      l('Mengoordinasikan kebutuhan acara, rundown, serta komunikasi klien, vendor, panitia, dan tim lapangan.', 'Coordinated event needs, rundowns, and communication among clients, vendors, committee, and field team.'),
      l('Menjaga acara sesuai jadwal dan konsep dengan pelayanan yang profesional dan penuh perhatian.', 'Kept each program on schedule and on concept through professional, attentive service.'),
      l('Cepat beradaptasi dengan perubahan di lapangan dan berinisiatif menyelesaikan kendala.', 'Adapted quickly to on-site changes and took initiative to resolve issues.'),
    ],
  },
]

export const soft = ['Public Speaking', 'Leadership & Team Management', 'Communication Skills', 'Problem-Solving & Critical Thinking', 'Attention to Detail']
export const digital = [['Microsoft Word', ''], ['Microsoft Excel', ''], ['Microsoft PowerPoint', ''], ['Canva', '/ikon/canva.svg']]
export const hard = ['Knife Skills & Food Preparation', 'Western Cooking Techniques', 'Indonesian Cuisine', 'Molecular Gastronomy', 'Mise en Place & Kitchen Operations', 'Food Safety, HACCP & Sanitation', 'Food Plating & Presentation', 'Raw Material Management', 'Food Waste Reduction', 'Event & Hospitality Operations', 'Customer Service']
export const languages = [l('Indonesia, penutur asli', 'Indonesian, native'), l('Inggris, menengah', 'English, intermediate')]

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

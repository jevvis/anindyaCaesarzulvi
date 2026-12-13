// Isi dari CV, sertifikat, dan foto klien. Teks bertanda "buatan pembuat situs" dicatat di docs/.
export type L = { id: string; en: string }
const l = (id: string, en: string): L => ({ id, en })

export const profile = {
  name: 'Anindya Caesar Zulvi',
  nick: 'ANIN',
  email: 'anindyazulvi@gmail.com',
  phone: '0812-6362-9174',
  wa: 'https://wa.me/6281263629174',
  linkedin: 'https://www.linkedin.com/in/anindya-caesar-zulvi-2160b7456',
  city: 'Medan',
  cv: '/CV_Anindya_Caesar_Zulvi.pdf',
  year: '2026',
}

export const ui = {
  kicker: l('Portofolio Hospitality', 'Hospitality Portfolio'),
  about: l('Tentang', 'About'),
  intern: l('Magang', 'Internship'),
  event: l('Event', 'Event'),
  culinary: l('Kuliner', 'Culinary'),
  certs: l('Sertifikat', 'Certificates'),
  contact: l('Kontak', 'Contact'),
  cv: l('Unduh CV', 'Download CV'),
  pdf: l('Simpan portofolio sebagai PDF', 'Save portfolio as PDF'),
  hello: l('Halo, saya', "Hi, I'm"),
  experience: l('Pengalaman kerja', 'Work experience'),
  education: l('Pendidikan', 'Education'),
  skill: l('Keahlian', 'Skills'),
}

export const ticker = [l('Seni Kuliner', 'Culinary Arts'), l('Hospitality', 'Hospitality'), l('Food & Beverage', 'Food & Beverage'), l('Event & Wedding', 'Events & Weddings'), l('Medan – Hong Kong', 'Medan – Hong Kong')]

export const bio = l(
  'Lulusan Seni Kuliner yang tertarik pada dunia hospitality dan pelayanan, dengan pengalaman di hotel profesional, termasuk The St. Regis Hong Kong. Bagi saya, hospitality berarti memahami kebutuhan, membangun hubungan, dan menciptakan pengalaman yang berkesan bagi setiap tamu.',
  'A culinary arts graduate drawn to hospitality and guest service, with hands-on hotel experience including The St. Regis Hong Kong. To me, hospitality means understanding needs, building relationships, and creating a memorable experience for every guest.',
)

export const jobs = [
  { when: l('Jan 2024 – kini', 'Jan 2024 – now'), role: l('Event & Wedding Organizer', 'Event & Wedding Organizer'), at: 'Harmony Wedding and Event Service' },
  { when: l('Sep 2022 – Des 2023', 'Sep 2022 – Dec 2023'), role: l('Commis / Kitchen Staff', 'Commis / Kitchen Staff'), at: 'Hardapana Coffeeshop' },
]
export const education = [
  { what: l('D3 Seni Kuliner, IPK 3,98', 'Diploma in Culinary Arts, GPA 3.98'), at: 'Politeknik Pariwisata Medan', when: '2023 – 2026' },
  { what: l('Tata Boga', 'Culinary (Tata Boga)'), at: 'SMK Negeri 10 Medan', when: '' },
]
export const skills = [l('Public Speaking', 'Public Speaking'), l('Microsoft Word', 'Microsoft Word'), l('Microsoft Excel', 'Microsoft Excel')]

export const hk = {
  place: 'The St. Regis Hong Kong',
  when: l('13 Januari – 22 Juni 2025', '13 January – 22 June 2025'),
  text: l(
    'Praktik kerja lapangan bidang Tata Boga di hotel internasional. Bekerja di dapur profesional bersama tim lintas negara, dengan standar penyajian, kebersihan, dan ketepatan waktu hotel bintang lima.',
    'Culinary field internship at an international hotel, working in a professional kitchen with a multicultural team under five-star standards of plating, hygiene, and timing.',
  ),
}

export const stages = [
  { img: 'hk-depan', place: 'The St. Regis Hong Kong', when: l('Jan – Jun 2025', 'Jan – Jun 2025'), text: l('Magang internasional, Tata Boga.', 'International culinary internship.') },
  { img: 'masak', place: 'Hermes Palace Hotel Medan', when: l('Jan – Mei 2026', 'Jan – May 2026'), text: l('On the job training, departemen F&B Product.', 'On-the-job training, F&B Product department.') },
  { img: 'koki-kartu', place: 'Hotel Raz Indonesia', when: l('Feb – Mei 2022', 'Feb – May 2022'), text: l('Praktik kerja industri, hasil baik.', 'Industry practicum, graded "Good".') },
]

export const wo = l(
  'Di Harmony Wedding and Event Service saya ikut merencanakan dan menjalankan acara pernikahan: mengoordinasikan susunan acara serta komunikasi klien, vendor, panitia, dan tim operasional, memastikan jadwal dan konsep berjalan, dan menangani permintaan tamu.',
  'At Harmony Wedding and Event Service I help plan and run weddings: coordinating the rundown and communication between clients, vendors, committees, and operations, keeping schedule and concept on track, and handling guest requests.',
)
export const orgs = [
  { img: 'vaganza', t: l('Ketua acara Kitchen Vaganza', 'Kitchen Vaganza, event chair') },
  { img: 'media', t: l('Ketua Media Kreatif Himpunan Seni Kuliner', 'Creative media lead, Culinary Arts student association') },
  { img: 'wo', t: l('Event & Wedding Organizer', 'Event & Wedding Organizer') },
]
export const story = l(
  'Di luar dapur, saya memimpin acara Kitchen Vaganza dan tim media kreatif himpunan mahasiswa Seni Kuliner.',
  'Outside the kitchen I chaired the Kitchen Vaganza event and led the creative media team of the Culinary Arts student association.',
)

export const winner = {
  title: l('Juara 1 F&B Exhibition 2025', '1st Place, F&B Exhibition 2025'),
  text: l(
    'Tema Molecular Gastronomy – Indonesian Heritage Cuisine: hidangan tradisional Nusantara ditafsir ulang menjadi canapé modern tanpa menghilangkan cita rasa aslinya.',
    'Theme Molecular Gastronomy – Indonesian Heritage Cuisine: traditional Indonesian dishes reinterpreted as modern canapés without losing their authentic flavour.',
  ),
}
export const canape = l('Deconstructed Indonesian cuisine dalam bentuk canapé, karya tim untuk kompetisi.', 'Deconstructed Indonesian cuisine as canapés, a team creation for the competition.')
export const diary = l('Catatan dapur selama di Hong Kong.', 'Kitchen diary from Hong Kong.')

export const certs = [
  { img: 'sert-bnsp', t: l('Cook KKNI Level III', 'Cook, KKNI Level III'), by: 'BNSP', when: '2023 – 2026' },
  { img: 'sert-stregis', t: l('Internship', 'Internship'), by: 'The St. Regis Hong Kong', when: '2025' },
  { img: 'sert-hermes', t: l('On the job training F&B Product', 'F&B Product on-the-job training'), by: 'Hermes Palace Hotel Medan', when: '2026' },
  { img: 'sert-raz', t: l('Praktik kerja industri', 'Industry practicum'), by: 'Hotel Raz Indonesia', when: '2022' },
]

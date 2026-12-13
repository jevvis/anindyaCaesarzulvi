'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import * as d from '@/lib/data'

type Lang = 'id' | 'en'
type T = (v: d.L) => string

const img = (n: string) => `/galeri/${n}.jpg`
const tunda = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
const NAV: [string, d.L][] = [['beranda', d.ui.home], ['tentang', d.ui.about], ['pendidikan', d.ui.edu], ['magang', d.ui.intern], ['kerja', d.ui.work], ['keahlian', d.ui.skills], ['kampus', d.ui.campus], ['prestasi', d.ui.award], ['sertifikat', d.ui.certs], ['kontak', d.ui.contact]]

const Bunga = ({ className }: { className: string }) => (
  <svg className={`bunga ${className}`} viewBox="0 0 100 100" aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx="50" cy="24" rx="15" ry="23" transform={`rotate(${r} 50 50)`} />)}
    <circle cx="50" cy="50" r="9" />
  </svg>
)
const Kilau = ({ className }: { className: string }) => (
  <svg className={`kilau ${className}`} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0c2 13 7 18 20 20-13 2-18 7-20 20-2-13-7-18-20-20C13 18 18 13 20 0z" /></svg>
)

function Judul({ kecil, children }: { kecil: string; children: ReactNode }) {
  return (
    <header className="judul muncul">
      <p>{kecil}</p>
      <h2>{children}</h2>
    </header>
  )
}

function Bagian({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`bagian ${className}`}>
      <div className="isi">{children}</div>
    </section>
  )
}

/** nama lengkap dengan nama panggilan disorot */
const Nama = () => (
  <>{d.profile.first} <mark>{d.profile.nick}</mark> {d.profile.last}</>
)

function Halaman({ t }: { t: T; cetak: () => void }) {
  return (
    <>
      <Bagian id="beranda" className="beranda">
        <Bunga className="b1" />
        <Kilau className="k1" />
        <span className="tempel t2" aria-hidden="true">let me cook</span>
        <div className="sampul">
          <span className="tempel t1" aria-hidden="true">MDN ✈ HKG</span>
          <p className="jurusan muncul">{t(d.profile.role)}</p>
          <h1 className="muncul" style={tunda(80)}><span>{d.profile.year}</span>{t(d.ui.folio)}</h1>
          <p className="nama muncul" style={tunda(160)}><Nama /></p>
          <p className="motto muncul" style={tunda(220)}>{t(d.ui.nickname)} <b>{d.profile.nick}</b></p>
          <p className="tombol muncul" style={tunda(280)}>
            <a className="utama" href="#magang">{t(d.ui.see)} →</a>
            <a href={d.profile.cv} download>{t(d.ui.cv)} ↓</a>
          </p>
          <ul className="fakta">{d.facts.map((f, i) => <li key={f.en} className="muncul" style={tunda(360 + i * 110)}>{t(f)}</li>)}</ul>
        </div>
        <figure className="orang muncul" style={tunda(160)}>
          <img src="/profil.png" alt={d.profile.name} />
        </figure>
      </Bagian>

      <Bagian id="tentang" className="tentang">
        <Bunga className="b2" />
        <Judul kecil="About">{t(d.ui.aboutTitle)}</Judul>
        <div className="dua">
          <figure className="bingkai muncul"><img src="/koki.png" alt={d.profile.name} /></figure>
          <div>
            <h3 className="besar muncul"><Nama /></h3>
            <p className="bio muncul">{t(d.bio)}</p>
            <h4 className="garis muncul">{t(d.ui.details)}</h4>
            <dl className="rinci muncul">
              <div><dt>{t(d.ui.nickname)}</dt><dd><mark>{d.profile.nick}</mark></dd></div>
              <div><dt>{t(d.ui.edu)}</dt><dd>Politeknik Pariwisata Medan</dd></div>
              <div><dt>WhatsApp</dt><dd>{d.profile.phone}</dd></div>
              <div><dt>Email</dt><dd>{d.profile.email}</dd></div>
            </dl>
          </div>
        </div>
      </Bagian>

      <div className="jalan" aria-hidden="true">
        <p>{`${t(d.ticker)} · `.repeat(8)}</p>
        <p>{`${t(d.ticker2)} · `.repeat(4)}</p>
      </div>

      <Bagian id="pendidikan">
        <Judul kecil="Education">{t(d.ui.eduTitle)}</Judul>
        <div className="dua wisuda">
          <figure className="polaroid muncul">
            <img src={img('wisuda')} alt={t(d.education.statement)} />
            <figcaption>{t(d.ui.graduated)}</figcaption>
          </figure>
          <div>
            <p className="pernyataan muncul">{t(d.education.statement)}</p>
            <p className="angka muncul"><span><b>3,98</b> {t(d.ui.edu) === 'Education' ? 'GPA' : 'IPK'}</span><span><b>2026</b> {t(d.ui.graduated)}</span></p>
            <ul className="riwayat-sekolah">
              {d.education.list.map((e) => (
                <li key={e.at} className="muncul"><b>{e.at}</b><span>{t(e.what)}{e.when && ` · ${e.when}`}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </Bagian>

      <Bagian id="daftar" className="daftar">
        <Bunga className="b3" />
        <Judul kecil="Portfolio">{t(d.ui.toc)}</Judul>
        <ul className="folder">
          {d.toc.map((f, i) => (
            <li key={f.id} className="muncul" style={tunda(i * 110)}>
              <a href={`#${f.id}`}><i aria-hidden="true" /><b>{t(f.t)}</b></a>
            </li>
          ))}
        </ul>
      </Bagian>

      <Bagian id="magang" className="pengalaman">
        <Judul kecil="Internships">{t(d.ui.internTitle)}</Judul>
        <ol className="linimasa">
          {d.interns.map((j, i) => (
            <li key={j.company}>
              <i className="titik" aria-hidden="true" />
              <article className="kartu sorotan muncul">
                <p className="lencana">{i + 1} · {t(j.badge)}</p>
                <p className="instansi">{j.company}</p>
                <h3>{t(j.role)}</h3>
                <p className="waktu">{t(j.when)}</p>
                <ul className="poin">{j.points.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>
              </article>
              <figure className={`foto-magang muncul ${j.photo.startsWith('sert') ? 'sert' : ''}`}><img src={img(j.photo)} alt={j.company} /></figure>
            </li>
          ))}
        </ol>
      </Bagian>

      <Bagian id="dapur" className="dapur">
        <Judul kecil="The St. Regis Hong Kong">{t(d.ui.kitchen)}</Judul>
        <p className="catatan muncul">{t(d.kitchenNote)}</p>
        <div className="galeri-dapur">{d.kitchen.map((n, i) => <img key={n} className="muncul" style={tunda((i % 4) * 90)} src={img(n)} alt="" />)}</div>
      </Bagian>

      <Bagian id="kerja" className="kerja">
        <Judul kecil="Work">{t(d.ui.workTitle)}</Judul>
        <div className="baris-kerja">
          {d.jobs.map((j, i) => (
            <article key={j.company} className={`kartu sorotan muncul ${j.photo ? 'berfoto' : ''}`} style={tunda(i * 130)}>
              {j.photo && <img src={img(j.photo)} alt={j.company} />}
              <div>
                <p className="instansi">{j.company}</p>
                <h3>{t(j.role)}</h3>
                <p className="waktu">{t(j.when)}</p>
                <ul className="poin">{j.points.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </Bagian>

      <Bagian id="keahlian" className="keahlian">
        <Judul kecil="Skills">{t(d.ui.skillTitle)}</Judul>
        <div className="dua-kartu">
          <article className="kartu muncul">
            <h3>{t(d.ui.soft)}</h3>
            <ul className="daftar-skill">{d.soft.map((s) => <li key={s}>{s}</li>)}</ul>
            <h4>{t(d.ui.digital)}</h4>
            <ul className="chip">{d.digital.map(([n, ikon]) => <li key={n}>{ikon && <img src={ikon} alt="" />}{n}</li>)}</ul>
            <h4>{t(d.ui.language)}</h4>
            <ul className="chip">{d.languages.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          </article>
          <article className="kartu muncul" style={tunda(130)}>
            <h3>{t(d.ui.hard)}</h3>
            <ul className="daftar-skill">{d.hard.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        </div>
      </Bagian>

      <Bagian id="kampus" className="organisasi">
        <Bunga className="b4" />
        <Judul kecil="Campus">{t(d.ui.campusTitle)}</Judul>
        <div className="dua-kartu">
          {d.campus.map((c, i) => (
            <article key={c.img} className="kartu muncul kampus" style={tunda(i * 130)}>
              <img className="atas" src={img(c.img)} alt={t(c.role)} />
              <p className="lencana">{c.year}</p>
              <h3>{t(c.role)}</h3>
              <p className="waktu">{t(c.org)}</p>
            </article>
          ))}
        </div>
      </Bagian>

      <Bagian id="prestasi" className="prestasi">
        <Judul kecil="Achievement">{t(d.winner.title)}</Judul>
        <div className="konfeti muncul" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--i': i % 9, '--p': `${((i * 53) % 90) - 45}px` } as CSSProperties} />)}
        </div>
        <div className="dua juara">
          <div className="muncul">
            <p className="lencana">{t(d.winner.role)}</p>
            <p className="pernyataan">{t(d.winner.text)}</p>
          </div>
          <div className="galeri-juara">{d.winner.photos.map((n, i) => <img key={n} className="muncul" style={tunda((i % 3) * 90)} src={img(n)} alt="" />)}</div>
        </div>
      </Bagian>

      <Bagian id="sertifikat" className="sertifikat">
        <Judul kecil="Certificates">{t(d.ui.certTitle)}</Judul>
        <ul>
          {d.certs.map((c, i) => (
            <li key={c.img} className="muncul" style={tunda(i * 100)}>
              <a href={img(c.img)} target="_blank" rel="noreferrer"><img src={img(c.img)} alt={`${t(c.t)} – ${c.by}`} /></a>
              <p><b>{t(c.t)}</b><br />{c.by}<br /><small>{t(c.when)}</small></p>
            </li>
          ))}
        </ul>
      </Bagian>

      <div className="jalan jalan-akhir" aria-hidden="true">
        <p>{`${t(d.ui.ticker3)} ★ `.repeat(10)}</p>
      </div>

      <Bagian id="kontak" className="kontak">
        <div className="ajak">
          <div className="muncul">
            <h2>{t(d.ui.connect)}</h2>
            <p className="ajak-teks">{t(d.ui.invite)}</p>
            <ul className="kartu-kontak">
              <li><a href={d.profile.wa} target="_blank" rel="noreferrer"><img src="/ikon/whatsapp.svg" alt="" /><span><small>WhatsApp</small>{d.profile.phone}</span></a></li>
              <li><a href={`mailto:${d.profile.email}`}><img src="/ikon/gmail.svg" alt="" /><span><small>Email</small>{d.profile.email}</span></a></li>
              <li><a href={d.profile.linkedin} target="_blank" rel="noreferrer"><i aria-hidden="true">↗</i><span><small>LinkedIn</small>{d.profile.name}</span></a></li>
              <li><a className="unduh" href={d.profile.cv} download><i aria-hidden="true">↓</i><span><small>CV · PDF</small>{t(d.ui.cv)}</span></a></li>
            </ul>
          </div>
          <figure className="panggung muncul" style={tunda(150)}>
            <svg className="cincin" viewBox="0 0 200 200" aria-hidden="true">
              <path id="lingkar-kontak" d="M100 100m-86 0a86 86 0 1 1 172 0a86 86 0 1 1-172 0" fill="none" />
              <text><textPath href="#lingkar-kontak" textLength="538">CAESAR ✦ CULINARY ARTS ✦ HOSPITALITY ✦ FOOD &amp; BEVERAGE ✦ </textPath></text>
            </svg>
            <i className="bulatan" aria-hidden="true" />
            <img src="/profil.png" alt={d.profile.name} />
            <span className="tempel s-a" aria-hidden="true">IPK 3,98</span>
            <span className="tempel s-b" aria-hidden="true">Medan ✈ Hong Kong</span>
          </figure>
        </div>
      </Bagian>
    </>
  )
}

/** tombol asisten: tanya-jawab siap pakai, tidak memanggil AI atau server */
function Asisten({ t }: { t: T }) {
  const [buka, setBuka] = useState(false)
  const [obrol, setObrol] = useState<number[]>([])
  return (
    <div className="asisten">
      {buka && (
        <div className="panel">
          <p className="kepala"><b>{t(d.ui.bot)}</b><small>{t(d.ui.botNote)}</small></p>
          <div className="log" aria-live="polite">
            <p className="bot">{t(d.ui.botHi)}</p>
            {obrol.map((i, n) => (
              <div key={n}>
                <p className="saya">{t(d.questions[i].q)}</p>
                <p className="bot">{t(d.questions[i].a)}</p>
              </div>
            ))}
          </div>
          <div className="pilihan">{d.questions.map((q, i) => <button type="button" key={q.q.en} onClick={() => setObrol((o) => [...o.slice(-3), i])}>{t(q.q)}</button>)}</div>
        </div>
      )}
      <button type="button" className="bulat" aria-expanded={buka} aria-label={t(d.ui.bot)} onClick={() => setBuka(!buka)}>
        {buka ? '×' : <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" /></svg>}
      </button>
    </div>
  )
}

/** pembuka: nama jatuh huruf demi huruf, pisau chef melintas, layar terbelah dua */
function Pembuka({ t, tutup }: { t: T; tutup: () => void }) {
  const isi = (
    <div className="p-isi">
      <p className="p-nama">
        {d.profile.nick.toUpperCase().split('').map((h, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{h}</span>)}
      </p>
      <p className="p-peran">{t(d.profile.role)}</p>
    </div>
  )
  return (
    <div className="pembuka" onClick={tutup} aria-hidden="true">
      <div className="belah atas">{isi}</div>
      <div className="belah bawah">{isi}</div>
      <i className="sayatan" />
      <svg className="pisau" viewBox="0 0 300 70">
        <path d="M4 38 C60 10 150 8 196 14 L196 46 C130 52 60 50 4 38Z" fill="#fff" stroke="#16324a" strokeWidth="5" strokeLinejoin="round" />
        <path d="M24 37 C80 28 140 25 188 26" fill="none" stroke="#9fd0f2" strokeWidth="4" strokeLinecap="round" />
        <rect x="196" y="12" width="96" height="34" rx="14" fill="#16324a" />
        <circle cx="222" cy="29" r="5" fill="#fff" />
        <circle cx="262" cy="29" r="5" fill="#fff" />
      </svg>
    </div>
  )
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('id')
  const [muat, setMuat] = useState(true)
  const [aktif, setAktif] = useState('beranda')
  const [menu, setMenu] = useState(false)
  const t: T = (v) => v[lang]

  useEffect(() => {
    if (localStorage.getItem('lang') === 'en') setLang('en')
  }, [])

  // gerak: unsur muncul dari buram saat terlihat, garis linimasa terisi, menu menandai bagian aktif
  useEffect(() => {
    const html = document.documentElement
    // intro dan animasi selalu tampil (permintaan pemilik); intro dilewati hanya bila membuka langsung ke tengah halaman
    const paksa = new URLSearchParams(location.search).has('intro')
    if (!paksa && (window.scrollY > 40 || location.hash)) setMuat(false)
    let io: IntersectionObserver | null = null
    {
      html.classList.add('gerak')
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('tampak'); io!.unobserve(e.target) } }), { threshold: 0.12 })
      document.querySelectorAll('.muncul').forEach((el) => io!.observe(el))
    }
    let bingkai = 0
    const hitung = () => {
      bingkai = 0
      let kini = 'beranda'
      for (const [id] of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) kini = id
      }
      setAktif(kini)
      const g = document.querySelector<HTMLElement>('.linimasa')
      if (g) {
        const r = g.getBoundingClientRect()
        g.style.setProperty('--isi', String(Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height)).toFixed(3)))
      }
    }
    const gulir = () => { if (!bingkai) bingkai = requestAnimationFrame(hitung) }
    window.addEventListener('scroll', gulir, { passive: true })
    hitung()
    return () => { io?.disconnect(); cancelAnimationFrame(bingkai); window.removeEventListener('scroll', gulir); html.classList.remove('gerak') }
  }, [])

  useEffect(() => {
    if (!muat) return
    const w = setTimeout(() => setMuat(false), 2900)
    return () => clearTimeout(w)
  }, [muat])

  const gantiBahasa = () => { const n = lang === 'id' ? 'en' : 'id'; setLang(n); localStorage.setItem('lang', n); document.documentElement.lang = n }
  const cetak = () => {
    const judul = document.title
    document.title = `Portofolio-${d.profile.name.replace(/\s+/g, '-')}-${lang.toUpperCase()}`
    window.addEventListener('afterprint', () => { document.title = judul }, { once: true })
    window.print()
  }

  return (
    <>
      {muat && <Pembuka t={t} tutup={() => setMuat(false)} />}
      <header className="menu">
        <a href="#beranda" className="merek">{d.profile.nick}.</a>
        <nav className={menu ? 'buka' : ''}>
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} className={aktif === id ? 'aktif' : ''} onClick={() => setMenu(false)}>{t(l)}</a>)}
        </nav>
        <button type="button" onClick={gantiBahasa} aria-label="Ganti bahasa / Switch language">{lang === 'id' ? 'EN' : 'ID'}</button>
        <button type="button" className="pdf" onClick={cetak} title={t(d.ui.pdf)}>PDF</button>
        <a className="cv" href={d.profile.cv} download>CV ↓</a>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>≡</button>
      </header>
      <main className={muat ? 'tahan' : ''}>
        <Halaman t={t} cetak={cetak} />
        <footer className="tutup">
          <p className="tutup-nama">{d.profile.nick}.</p>
          <p>{d.profile.name} · {t(d.profile.role)} · {d.profile.year}</p>
          <a href="#beranda">{t(d.ui.up)} ↑</a>
        </footer>
      </main>
      <Asisten t={t} />
    </>
  )
}

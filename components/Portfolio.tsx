'use client'

/* eslint-disable @next/next/no-img-element */
import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import * as d from '@/lib/data'

type Lang = 'id' | 'en'
type T = (v: d.L) => string

const img = (n: string) => `/galeri/${n}.jpg`
const tunda = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** huruf muncul satu per satu; indeks di `at` dibuat "pecah" (separuh atas dan bawah digeser, seperti piksel) */
function Huruf({ text, at = [], mulai = 0 }: { text: string; at?: number[]; mulai?: number }) {
  let i = -1
  return (
    <span aria-hidden="true">
      {text.split(' ').map((kata, w) => {
        if (w) i++ // spasi ikut dihitung
        return (
          <Fragment key={w}>
            {w > 0 && ' '}
            <span className="kata">
              {kata.split('').map((c) => {
                i++
                return <span key={i} className={at.includes(i) ? 'h pecah' : 'h'} data-c={c} style={{ '--i': mulai + i } as CSSProperties}>{c}</span>
              })}
            </span>
          </Fragment>
        )
      })}
    </span>
  )
}

const Kursor = ({ className = '' }: { className?: string }) => (
  <svg className={`kursor ${className}`} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    <path d="M1 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v1h1v2H5v-2H4v1H3v1H1z" fill="#fff" />
  </svg>
)

/** satu bagian situs; di PDF menjadi satu halaman 16:9 */
function Hal({ id, t, children, className = '', sudut = true, kepala = true }: { id: string; t: T; children: ReactNode; className?: string; sudut?: boolean; kepala?: boolean }) {
  return (
    <section id={id} className={`hal ${className}`}>
      {sudut && (<><i className="titik kanan-atas" /><i className="titik kiri-bawah" /></>)}
      {kepala && (<div className="kepala"><span>{t(d.ui.kicker)}</span><b>{d.profile.year}</b></div>)}
      <div className="isi">{children}</div>
    </section>
  )
}

function Bidang({ id, t, no, children }: { id: string; t: T; no: string; children: ReactNode }) {
  return (
    <Hal id={id} t={t} className="bidang">
      {children}
      <i className="sorot" aria-hidden="true" />
      <div className="kaki"><b>Work Table</b><b>No. {no}</b></div>
    </Hal>
  )
}


/* ───── unsur skena ───── */
function Pita({ t, balik }: { t: T; balik?: boolean }) {
  const satu = d.ticker.map((x) => <span key={x.en}>{t(x)} <b>★</b></span>)
  return (
    <div className={`pita-jalan ${balik ? 'balik' : ''}`} aria-hidden="true">
      <div>{satu}{satu}{satu}{satu}</div>
    </div>
  )
}
const Stiker = ({ children, className = '' }: { children: ReactNode; className?: string }) => <span className={`stiker ${className}`}>{children}</span>
const Coret = ({ jenis, className = '' }: { jenis: 'bintang' | 'panah' | 'gelung' | 'garis'; className?: string }) => (
  <svg className={`coret ${jenis} ${className}`} viewBox="0 0 120 80" aria-hidden="true">
    <path pathLength={1} d={{
      bintang: 'M60 6 68 32 96 36 72 50 80 76 60 58 38 74 46 48 24 34 52 32Z',
      panah: 'M8 64C30 10 70 4 100 34M100 34 78 32M100 34 96 12',
      gelung: 'M8 50C20 10 70 10 62 44C56 66 34 46 54 30C76 14 108 30 112 58',
      garis: 'M6 46C34 30 52 62 78 44C90 36 104 42 114 34',
    }[jenis]} />
  </svg>
)
const Polaroid = ({ src, label, rot, d: ms = 0, className = '' }: { src: string; label: string; rot: number; d?: number; className?: string }) => (
  <figure className={`polaroid muncul ${className}`} style={{ ...tunda(ms), '--r': `${rot}deg` } as CSSProperties}>
    <img src={img(src)} alt={label} />
    <figcaption>{label}</figcaption>
  </figure>
)

function Beranda({ t, id, kata, anak }: { t: T; id: string; kata: ReactNode; anak?: ReactNode }) {
  return (
    <Hal id={id} t={t} className="beranda">
      <Coret jenis="bintang" className="c1" />
      <Coret jenis="gelung" className="c2" />
      <Stiker className="s1">Gen Z<br />in the kitchen</Stiker>
      <Stiker className="s2">Medan ✈ Hong Kong</Stiker>
      <div className="seleksi muncul">
        {[1, 2, 3, 4, 5, 6].map((i) => <i key={i} />)}
        {kata}
        <Kursor />
      </div>
      {anak}
      <p className="tanda">
        <span>{d.profile.city}</span>
        <span>{d.profile.name}</span>
        <span>{d.profile.email}</span>
      </p>
    </Hal>
  )
}

function Kontak({ t }: { t: T }) {
  return (
    <p className="kontak-baris">
      <a href={d.profile.wa} target="_blank" rel="noreferrer"><img src="/ikon/whatsapp.svg" alt="WhatsApp" />{d.profile.phone}</a>
      <a href={`mailto:${d.profile.email}`}><img src="/ikon/gmail.svg" alt="Email" />{d.profile.email}</a>
      <a href={d.profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      <a className="unduh" href={d.profile.cv} download>{t(d.ui.cv)} ↓</a>
    </p>
  )
}

function Halaman({ t }: { t: T }) {
  return (
    <>
      <Beranda t={t} id="beranda" kata={<h1 aria-label="Portfolio"><Huruf text="Portfolio" at={[4, 5, 7]} /></h1>} />

      <Hal id="tentang" t={t} className="tentang">
        <figure>
          <Coret jenis="bintang" className="c3" />
          <img className="muncul" src="/profil.png" alt={d.profile.name} />
          <figcaption>{t(d.ui.hello)}<br /><b>{d.profile.name}</b></figcaption>
        </figure>
        <div className="muncul" style={tunda(120)}>
          <h2 className="besar" aria-label="About me"><Huruf text="About me" at={[6, 7]} /></h2>
          <p className="paragraf">{t(d.bio)}</p>
          <div className="dua">
            <div>
              <h3>{t(d.ui.experience)}</h3>
              <ul>{d.jobs.map((j) => (<li key={j.at}><b>{t(j.when)}</b><span>{t(j.role)}<br /><small>{j.at}</small></span></li>))}</ul>
            </div>
            <div>
              <h3>{t(d.ui.education)}</h3>
              {d.education.map((e) => <p key={e.at}>{t(e.what)}<br /><small>{e.at}{e.when && ` · ${e.when}`}</small></p>)}
              <h3>{t(d.ui.skill)}</h3>
              <p className="chip">{d.skills.map((s) => <span key={s.en}>{t(s)}</span>)}</p>
            </div>
          </div>
          <Kontak t={t} />
        </div>
      </Hal>

      <Pita t={t} />

      <Hal id="meja" t={t} className="meja">
        <h2 className="raksasa muncul" aria-label="Work Table"><Huruf text="Work Table" /></h2>
        <img className="orang muncul" style={tunda(150)} src="/koki.png" alt="" />
        <nav>
          <a href="#magang">Hotel<br />01. internship</a>
          <a href="#event">Event<br />02. organizer</a>
          <a href="#kuliner">Culinary<br />03. art</a>
        </nav>
      </Hal>

      <Bidang id="magang" t={t} no="01"><h2 className="pita muncul" aria-label="Hospitality"><Huruf text="Hospitality" at={[0, 5, 10]} /></h2></Bidang>

      <Hal id="hongkong" t={t} className="hasil">
        <div className="muncul">
          <h2 className="besar" aria-label="Hong Kong diary"><Huruf text="Hong Kong" /><br /><Huruf text="Diary" mulai={9} /></h2>
          <p className="paragraf"><b>{d.hk.place}</b> · {t(d.hk.when)}</p>
          <p className="paragraf">{t(d.hk.text)}</p>
          <span className="pil">INTERNSHIP</span>
          <Coret jenis="panah" className="c4" />
        </div>
        <div className="tumpuk">
          <Polaroid src="hk-depan" label="St. Regis, 2025" rot={-6} className="depan" />
          <Polaroid src="hk-2" label="plating" rot={8} d={160} className="kecil" />
        </div>
      </Hal>

      <Hal id="kolase" t={t} className="kolase" sudut={false} kepala={false}>
        <div className="miring" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => ['hk-1', 'kanape-1', 'hk-3', 'masak', 'kanape-3', 'hk-4', 'kanape-2', 'hk-2', 'kanape-6', 'hk-5', 'kanape-4'][(i * 4) % 11]).map((n, i) => <img key={i} src={img(n)} alt="" />)}
        </div>
        <p className="kredit"><Stiker>kitchen mode: ON</Stiker></p>
      </Hal>

      <Hal id="dapur" t={t} sudut={false} kepala={false}>
        <div className="judul-baris"><h2 className="sedang muncul" aria-label="Kitchen Diary"><Huruf text="Kitchen" /><br /><Huruf text="Diary" mulai={7} /></h2><p>{t(d.diary)}</p></div>
        <Kisi nama={['hk-1', 'hk-2', 'hk-3', 'hk-4', 'hk-5', 'hk-tim', 'kanape-5', 'masak']} tinggi="hk-depan" />
      </Hal>

      <Hal id="hotel" t={t} className="hotel">
        <ol className="kartu">
          {d.stages.map((s, i) => (
            <li key={s.place} className="muncul" style={tunda(i * 130)}>
              <img src={img(s.img)} alt={s.place} />
              <h3>No. {i + 1}</h3>
              <p><b>{s.place}</b><br /><em>{t(s.when)}</em><br />{t(s.text)}</p>
            </li>
          ))}
        </ol>
      </Hal>

      <Pita t={t} balik />

      <Bidang id="event" t={t} no="02"><h2 className="pita muncul" aria-label="Event Organizer"><Huruf text="Event" /><br /><Huruf text="Organizer" at={[0, 5, 8]} mulai={5} /></h2></Bidang>

      <Hal id="wedding" t={t} className="sinema">
        <div className="tumpuk">
          <Polaroid src="wo" label="wedding organizer" rot={-7} className="depan" />
          <Polaroid src="media" label="media kreatif" rot={7} d={160} className="kecil" />
        </div>
        <div className="muncul" style={tunda(140)}>
          <h2 className="besar" aria-label="Wedding and Events"><Huruf text="Wedding" /><br /><Huruf text="& Events" mulai={7} /></h2>
          <p className="paragraf">{t(d.wo)}</p>
          <Coret jenis="garis" />
        </div>
      </Hal>

      <Hal id="organisasi" t={t} className="riwayat" kepala={false}>
        <div className="tiga cuplikan">
          {d.orgs.map((o, i) => (<figure key={o.img} className="muncul" style={tunda(i * 110)}><img src={img(o.img)} alt={t(o.t)} /><figcaption>{t(o.t)}</figcaption></figure>))}
        </div>
        <div className="bawah">
          <div className="muncul"><h2 className="sedang" aria-label="History"><Huruf text="History" /></h2><p className="paragraf">{t(d.story)}</p></div>
          <p className="nama muncul" style={tunda(150)} aria-label={d.profile.nick}><Huruf text={d.profile.nick} at={[0, 3]} /></p>
        </div>
      </Hal>

      <Bidang id="kuliner" t={t} no="03"><h2 className="pita muncul" aria-label="Culinary Art"><Huruf text="Culinary" /><br /><Huruf text="Art" at={[0, 2]} mulai={8} /></h2></Bidang>

      <Hal id="juara" t={t} className="majalah">
        <div className="buku muncul">
          <img src={img('mangan')} alt="Mangan Experience" />
          <div className="sampul"><img src={img('juara')} alt={t(d.winner.title)} /></div>
          <Stiker className="s3">#1 winner</Stiker>
        </div>
        <h2 className="sedang muncul" aria-label={t(d.winner.title)}><Huruf text={t(d.winner.title)} /></h2>
        <p className="paragraf">{t(d.winner.text)}</p>
      </Hal>

      <Hal id="kanape" t={t} sudut={false} kepala={false}>
        <div className="judul-baris"><h2 className="sedang muncul" aria-label="The Canape"><Huruf text="The" /><br /><Huruf text="Canapé" mulai={3} /></h2><p>{t(d.canape)}</p></div>
        <Kisi nama={['kanape-1', 'kanape-2', 'kanape-3', 'kanape-4', 'kanape-5', 'kanape-6', 'tim-lomba', 'juara']} tinggi="kanape-tinggi" />
      </Hal>

      <Hal id="sertifikat" t={t} className="sertifikat">
        <h2 className="sedang muncul" aria-label={t(d.ui.certs)}><Huruf text={t(d.ui.certs)} /></h2>
        <ul>
          {d.certs.map((c, i) => (
            <li key={c.img} className="muncul" style={tunda(i * 110)}>
              <a href={img(c.img)} target="_blank" rel="noreferrer"><img src={img(c.img)} alt={`${t(c.t)} – ${c.by}`} /></a>
              <p><b>{t(c.t)}</b><br />{c.by} · {c.when}</p>
            </li>
          ))}
        </ul>
      </Hal>

      <Pita t={t} />

      <Beranda t={t} id="penutup" kata={<h2 aria-label="Thank you"><Huruf text="Thankyou" at={[5, 6, 7]} /></h2>} anak={<Kontak t={t} />} />
    </>
  )
}

function Kisi({ nama, tinggi }: { nama: string[]; tinggi: string }) {
  return (
    <div className="kisi">
      {nama.map((n, i) => <img key={n} className="muncul" style={tunda((i % 4) * 90)} src={img(n)} alt="" />)}
      <img className="muncul tinggi" style={tunda(360)} src={img(tinggi)} alt="" />
    </div>
  )
}

// dialog cetak browser -> "Simpan sebagai PDF"; ukuran halaman diatur @page di globals.css
function cetak(lang: Lang) {
  const judul = document.title
  document.title = `Portofolio-${d.profile.name.replace(/\s+/g, '-')}-${lang.toUpperCase()}`
  window.addEventListener('afterprint', () => { document.title = judul }, { once: true })
  window.print()
}

/** pembuka: satu maskot koki muncul, mengedip, lalu layar tersobek ke atas */
function Pembuka({ tutup }: { tutup: () => void }) {
  return (
    <div className="hai" onClick={tutup} aria-hidden="true">
      <div className="i-layar">
        <svg className="i-muka" viewBox="0 0 120 120">
          <path className="topi" d="M36 52V40c-14-1-18-22-3-25 4-1 8 0 10 2 3-14 31-14 34 0 2-2 6-3 10-2 15 3 11 24-3 25v12z" />
          <circle cx="60" cy="74" r="40" />
          <path d="M40 62l12 12M52 62L40 74M38 86q22 22 46 0" />
          <path className="lidah" d="M58 97q2 16 14 12 8-4 5-17" />
          <ellipse className="mata" cx="79" cy="68" rx="5" ry="8" />
          <path className="kedip" d="M70 68q9-9 18 0" />
        </svg>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('id')
  const [intro, setIntro] = useState(true)
  const t: T = (v) => v[lang]

  useEffect(() => {
    if (localStorage.getItem('lang') === 'en') setLang('en')
  }, [])

  // gerak: unsur .muncul meluncur masuk saat terlihat, kolase bergeser mengikuti guliran
  useEffect(() => {
    const html = document.documentElement
    const paksa = new URLSearchParams(location.search).has('intro') // pratinjau di komputer yang mematikan animasi
    const diam = !paksa && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (diam || (!paksa && (window.scrollY > 40 || location.hash))) setIntro(false)
    if (diam) return
    html.classList.add('gerak')
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const kls = e.target.classList.contains('hal') ? 'aktif' : 'tampak'
      if (e.intersectionRatio >= 0.12 || (e.isIntersecting && e.intersectionRect.height > 120)) e.target.classList.add(kls)
      else if (!e.isIntersecting) e.target.classList.remove(kls) // keluar layar: siap diputar lagi
    }), { threshold: [0, 0.12, 0.3] })
    const bagian = Array.from(document.querySelectorAll<HTMLElement>('.hal'))
    document.querySelectorAll('.hal, .muncul').forEach((el) => io.observe(el))
    let bingkai = 0
    const hitung = () => {
      bingkai = 0
      const h = window.innerHeight
      for (const s of bagian) {
        const r = s.getBoundingClientRect()
        if (r.bottom < 0 || r.top > h) continue
        const q = (r.top + r.height / 2 - h / 2) / h // 0 saat bagian di tengah layar
        s.style.setProperty('--p', String(Math.max(-1, Math.min(1, q)).toFixed(3)))
      }
    }
    const geser = () => { if (!bingkai) bingkai = requestAnimationFrame(hitung) }
    window.addEventListener('scroll', geser, { passive: true })
    window.addEventListener('resize', geser)
    hitung()
    return () => { io.disconnect(); cancelAnimationFrame(bingkai); window.removeEventListener('scroll', geser); window.removeEventListener('resize', geser); html.classList.remove('gerak') }
  }, [])

  useEffect(() => {
    if (!intro) return
    const selesai = () => setIntro(false)
    const tombol = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter') selesai() }
    const w = setTimeout(selesai, 2400)
    window.addEventListener('keydown', tombol)
    return () => { clearTimeout(w); window.removeEventListener('keydown', tombol) }
  }, [intro])

  const ganti = () => {
    const n = lang === 'id' ? 'en' : 'id'
    setLang(n)
    localStorage.setItem('lang', n)
    document.documentElement.lang = n
  }
  const links: [string, d.L][] = [['tentang', d.ui.about], ['magang', d.ui.intern], ['event', d.ui.event], ['kuliner', d.ui.culinary], ['sertifikat', d.ui.certs], ['penutup', d.ui.contact]]

  return (
    <>
      {intro && <Pembuka tutup={() => setIntro(false)} />}
      <header className="menu">
        <a href="#beranda" className="merek">{d.profile.nick}</a>
        <nav>{links.map(([id, l]) => <a key={id} href={`#${id}`}>{t(l)}</a>)}</nav>
        <button onClick={ganti} aria-label="Ganti bahasa / Switch language">{lang === 'id' ? 'EN' : 'ID'}</button>
        <button className="pdf" onClick={() => cetak(lang)} title={t(d.ui.pdf)} aria-label={t(d.ui.pdf)}>PDF</button>
        <a className="cv" href={d.profile.cv} download>CV ↓</a>
      </header>
      {/* key={lang}: judul diputar ulang saat bahasa diganti */}
      <main className={intro ? 'tahan' : ''}>
        <Halaman t={t} />
        <footer>{d.profile.name} · {d.profile.year}</footer>
      </main>
    </>
  )
}

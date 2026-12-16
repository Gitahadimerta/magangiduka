import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../assets/css/style.css'
import { articles } from './artikel.js'
import rapatKordinasi from '../assets/img/rapatkordinasi.jpeg'
import power from '../assets/img/power.jpeg'
import dekranasda from '../assets/img/dekranasda.jpeg'
import apelBulanan from '../assets/img/apelbulanan.jpeg'
import meringkas from '../assets/img/meringkas.jpeg'

const categories = ['Semua', 'Profil Instansi', 'Kegiatan Magang', 'Produk Hukum', 'JDIH', 'Desain dan Publikasi', 'Dokumentasi', 'Refleksi Magang']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState('Semua')
  const [month, setMonth] = useState('')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const keyword = query.toLowerCase()
    return articles.filter((article) =>
      (category === 'Semua' || article.c === category) &&
      (!month || article.m === month) &&
      (article.t + article.e).toLowerCase().includes(keyword)
    )
  }, [category, month, query])

  const months = [...new Set(articles.map((article) => article.m))]
  const closeMenu = () => setMenuOpen(false)

  const selectMonth = (selectedMonth) => {
    setMonth(selectedMonth)
    document.getElementById('kegiatan')?.scrollIntoView()
  }

  return (
    <>
      <header><div className="bar">
        <a className="brand" href="#beranda" onClick={closeMenu}>MAGANG IDUKA<small>BAGIAN HUKUM SETDA BULELENG 2026</small></a>
        <button id="mb" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>☰ Menu</button>
        <nav id="nv" className={menuOpen ? 'open' : ''} onClick={closeMenu}>
          <a href="#beranda">Beranda</a><a href="#magang">Profil Magang</a><a href="#hukum">Profil Bagian Hukum</a><a href="#struktur">Struktur</a><a href="#kegiatan">Kegiatan</a><a href="#produk">Produk Hukum</a><a href="#jdih">JDIH</a><a href="#dokumentasi">Dokumentasi</a><a href="#arsip">Arsip</a><a href="#tentang">Tentang</a>
        </nav>
      </div></header>

      <main>
        <div className="hero" id="beranda"><div className="in">
          <span className="badge">MAGANG IDUKA 2026</span>
          <h1>Magang IDUKA<br />Bagian Hukum Sekretariat Daerah Kabupaten Buleleng</h1>
          <p>Selamat datang. Website ini adalah media dokumentasi kegiatan Magang Industri, Dunia Usaha, dan Dunia Kerja (IDUKA) mahasiswa Program Studi Ilmu Hukum Universitas Pendidikan Ganesha Tahun 2026. Ikuti lingkungan kerja, rangkaian kegiatan, dan hasil pembelajaran kami dalam pengelolaan produk hukum dan dokumentasi informasi hukum.</p>
          <a className="btn" href="#kegiatan">Baca Kegiatan</a><a className="btn o" href="#hukum">Kenali Bagian Hukum</a>
        </div></div>

        <section><div className="w">
          <h2>Sorotan</h2>
          <div className="grid">
            <div className="card"><h3>Perundang-undangan</h3><p>Penelaahan, pengkajian, dan penyusunan ringkasan produk hukum daerah, termasuk identifikasi dasar hukum, konsiderans, serta substansi peraturan perundang-undangan.</p></div>
            <div className="card"><h3>Dokumentasi dan Informasi Hukum</h3><p>Pengelolaan dan penyebarluasan informasi hukum melalui JDIH, termasuk dokumentasi produk hukum, penyusunan materi publikasi, serta pembuatan konten edukasi hukum dalam bentuk PowerPoint dan animasi.</p></div>
            <div className="card"><h3>Bantuan Hukum</h3><p>Pelaksanaan koordinasi dan fasilitasi permasalahan hukum yang berkaitan dengan penyelenggaraan pemerintahan daerah, termasuk pengenalan proses pemberian bantuan hukum dan penanganan permasalahan hukum pemerintah daerah.</p></div>
          </div>
          <div className="note"><b>Catatan penutup:</b> Ketiga bidang tersebut merupakan ruang lingkup tugas Bagian Hukum Sekretariat Daerah Kabupaten Buleleng yang diperkenalkan dalam kegiatan magang. Keterlibatan mahasiswa disesuaikan dengan arahan pembimbing dan kebutuhan kegiatan pada masing-masing bidang.</div>
        </div></section>

        <section className="alt" id="magang"><div className="w">
          <h2>Profil Magang</h2>
          <p className="lead">Program Magang IDUKA memberi kesempatan kepada mahasiswa memperoleh pengalaman kerja langsung pada instansi yang sesuai bidang keilmuannya. Magang difokuskan pada pengenalan lingkungan kerja pemerintahan, pembelajaran pengelolaan produk hukum daerah, dokumentasi informasi hukum, serta pekerjaan pendukung sesuai arahan pembimbing lapangan.</p>
          <div className="card"><div className="kv">
            <b>Perguruan Tinggi</b><span>Universitas Pendidikan Ganesha</span>
            <b>Program Studi</b><span>Ilmu Hukum</span>
            <b>Instansi</b><span>Bagian Hukum Sekretariat Daerah Kabupaten Buleleng, Provinsi Bali</span>
            <b>Periode</b><span>26 Agustus - Desember 2026</span>
            <b>Dosen Pembimbing</b><span>Ni Komang Irma Adi Sukmaningsih, M.H</span>
            <b>Mentor Instansi</b><span>I Putu Suastika, S.H</span>
          </div></div>
        </div></section>

        <section id="hukum"><div className="w">
          <h2>Profil Bagian Hukum</h2>
          <p className="lead">Bagian Hukum Sekretariat Daerah Kabupaten Buleleng berperan mendukung penyelenggaraan pemerintahan daerah melalui pelaksanaan urusan di bidang hukum, mencakup tertib administrasi, pengelolaan produk hukum, dan penyediaan informasi hukum.</p>
          <div className="grid">
            <div className="card"><h3>Sekretariat Daerah</h3><p>Unsur staf yang membantu Bupati menyusun kebijakan daerah, mengoordinasikan administrasi pelaksanaan tugas perangkat daerah, dan memberi pelayanan administrasi. Diatur dalam Perbup Buleleng No. 2 Tahun 2023 sebagaimana diubah dengan Perbup No. 42 Tahun 2025.</p></div>
            <div className="card"><h3>Kedudukan</h3><p>Berada di bawah Asisten Pemerintahan dan Kesejahteraan Rakyat.</p></div>
            <div className="card"><h3>Tugas &amp; Fungsi</h3><p>Penyiapan bahan perumusan kebijakan dan koordinasi urusan hukum: produk hukum daerah, bantuan hukum, serta dokumentasi dan informasi hukum.</p></div>
          </div>
        </div></section>

        <section className="alt" id="struktur"><div className="w">
          <h2>Struktur Organisasi</h2>
          <p className="lead">Struktur Bagian Hukum Sekretariat Daerah Kabupaten Buleleng. Nama yang belum terbaca atau belum dicantumkan diberi keterangan.</p>
          <div className="org-chart">
            <div className="org-context">
              <div>Bupati Buleleng</div><i></i><div>Sekretaris Daerah</div><i></i><div>Asisten Pemerintahan dan Kesejahteraan Rakyat</div><i></i>
              <div className="org-main"><strong>Kepala Bagian Hukum</strong><span>Made Bayu Waringin, S.H., M.H.</span></div>
            </div>
            <div className="org-units">
              <div className="org-unit"><h3>Kepala Subbagian Perundang-Undangan</h3><p className="org-name">I Dewa Ayu Karimah, S.H., M.H.</p><div className="org-report"><strong>Membawahi</strong><span>Kelompok Jabatan Fungsional Ahli Pertama</span></div></div>
              <div className="org-unit"><h3>Kepala Subbagian Dokumentasi dan Informasi</h3><p className="org-name">A.a Istri Agung Sita Pratiwin</p><div className="org-report"><strong>Membawahi</strong><span>Kelompok Jabatan Pelaksana</span></div></div>
              <div className="org-unit"><h3>Kepala Subbagian Bantuan Hukum</h3><p className="org-name">Ni Made Lidia Lestari Karunia Dewi, S.H., M.H.</p><div className="org-report"><strong>Membawahi</strong><span>Kelompok Jabatan Pelaksana</span></div></div>
              <div className="org-unit"><h3>Kelompok Jabatan Fungsional Ahli Muda</h3><div className="org-report"><strong>Perancang Peraturan Perundang-undangan Ahli Muda</strong><span>Yogawara Bunu Graha Putra, S.H., M.H.</span></div><div className="org-report"><strong>Penyuluh Hukum Ahli Muda</strong><span>I Putu Suastika, S.H.</span></div></div>
            </div>
          </div>
        </div></section>

        <section id="kegiatan"><div className="w">
          <h2>Rangkaian Kegiatan Magang</h2><p className="lead">Seluruh kegiatan didokumentasikan sebagai artikel kronologis, dari awal hingga akhir pelaksanaan magang.</p>
          <div className="tools"><input id="q" type="search" placeholder="Cari artikel…" aria-label="Cari artikel" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
          <div className="chips" id="chips">{categories.map((item) => <button key={item} className={'chip' + (item === category ? ' on' : '')} onClick={() => setCategory(item)}>{item}</button>)}</div>
          <div className="grid" id="list">
            {filtered.length ? filtered.map((article) => (
              <article className="card art" key={article.t}><div className="meta"><span className="tag">{article.c}</span>{article.m}</div><h3>{article.t}</h3><p>{article.e}</p><details><summary>Pembahasan</summary><ul>{article.p.map((point) => <li key={point}>{point}</li>)}</ul></details></article>
            )) : <div className="empty">Tidak ada artikel yang cocok.</div>}
          </div>
        </div></section>

        <section className="alt" id="produk"><div className="w">
          <h2>Produk Hukum Daerah</h2><p className="lead">Produk hukum yang umumnya menjadi bagian dari tugas pemerintah daerah meliputi:</p>
          <div className="grid">
            <div className="card"><h3>Peraturan Daerah (Perda)</h3><p>Peraturan yang dibentuk bersama oleh DPRD dan Bupati.</p></div>
            <div className="card"><h3>Peraturan Bupati (Perbup)</h3><p>Peraturan yang ditetapkan oleh Bupati untuk melaksanakan ketentuan peraturan perundang-undangan atau penyelenggaraan pemerintahan daerah.</p></div>
            <div className="card"><h3>Keputusan Bupati (SK Bupati)</h3><p>Penetapan yang bersifat konkret, individual, dan final sesuai kewenangannya.</p></div>
            <div className="card"><h3>Instruksi Bupati</h3><p>Arahan Bupati kepada perangkat daerah atau pihak terkait dalam pelaksanaan tugas pemerintahan.</p></div>
            <div className="card"><h3>Keputusan Sekretaris Daerah</h3><p>Penetapan dalam lingkup kewenangan Sekretaris Daerah.</p></div>
          </div>
        </div></section>

        <section id="jdih"><div className="w">
          <h2>JDIH &amp; Edukasi Hukum</h2><p className="lead">Jaringan Dokumentasi dan Informasi Hukum (JDIH) berfungsi menyediakan informasi hukum yang mudah dicari dan diakses. Halaman ini memuat pengenalan JDIH, penelusuran produk hukum, desain informasi, dan konten edukasi berbentuk animasi.</p>
          <div className="grid"><div className="card"><h3>Penelusuran Produk Hukum</h3><p>Mencari dan memverifikasi peraturan dari sumber resmi.</p></div><div className="card"><h3>Desain Informasi</h3><p>Mengubah isi peraturan menjadi visual yang mudah dipahami.</p></div><div className="card"><h3>Animasi Edukasi</h3><p>Naskah, konsep visual, hingga animasi siap publikasi sesuai arahan pembimbing.</p></div></div>
          <p style={{ marginTop: '18px' }}>Sumber resmi: <a href="https://jdih.bulelengkab.go.id" target="_blank" rel="noopener noreferrer">Portal JDIH Kabupaten Buleleng</a> (periksa alamat terbaru sebelum publikasi).</p>
        </div></section>

        <section className="alt" id="dokumentasi"><div className="w">
          <h2>Dokumentasi</h2><p className="lead">Dokumentasi kegiatan Magang IDUKA di Bagian Hukum Sekretariat Daerah Kabupaten Buleleng.</p>
          <div className="gal">
            <figure className="doc-item"><img src={rapatKordinasi} alt="Mengikuti rapat koordinasi bantuan hukum" /><figcaption>Mengikuti rapat koordinasi bantuan hukum</figcaption></figure>
            <figure className="doc-item"><img src={power} alt="Membuat powerprint untuk dokumentasi di website resmi JDIH Buleleng" /><figcaption>Membuat powerprint untuk didokumentasikan di website resmi JDIH Buleleng</figcaption></figure>
            <figure className="doc-item"><img src={dekranasda} alt="Mengikuti kegiatan Dekranasda di Gedung Kesenian bersama pegawai Bagian Hukum Setda Buleleng" /><figcaption>Mengikuti kegiatan Dekranasda di Gedung Kesenian bersama pegawai Bagian Hukum Setda Buleleng</figcaption></figure>
            <figure className="doc-item"><img src={apelBulanan} alt="Mengikuti apel bulanan" /><figcaption>Mengikuti apel bulanan</figcaption></figure>
            <figure className="doc-item"><img src={meringkas} alt="Meringkas dan menganalisis dokumen hukum" /><figcaption>Meringkas dan menganalisis dokumen hukum</figcaption></figure>
          </div>
        </div></section>

        <section id="arsip"><div className="w">
          <h2>Arsip Kegiatan</h2><p className="lead">Pilih bulan untuk menampilkan artikel pada periode tersebut.</p>
          <div className="arc" id="arc">
            {month && <a onClick={() => selectMonth('')}><span>Tampilkan semua</span><span>×</span></a>}
            {months.map((item) => <a key={item} onClick={() => selectMonth(item)}><span>{item}{item === month ? ' ✓' : ''}</span><span>{articles.filter((article) => article.m === item).length} artikel</span></a>)}
          </div>
        </div></section>

        <section className="alt" id="tentang"><div className="w">
          <h2>Tentang Website</h2><p className="lead">Magang IDUKA adalah website dokumentasi pengalaman, hasil pekerjaan, dan pembelajaran mahasiswa selama Magang IDUKA di Bagian Hukum Sekretariat Daerah Kabupaten Buleleng. Seluruh konten disusun berdasarkan kegiatan yang dilaksanakan dan informasi yang dapat dipublikasikan.</p>
          <div className="note"><b>Penting:</b> situs ini adalah media dokumentasi kegiatan magang mahasiswa dan bukan portal resmi pemerintah daerah. Tanggal kegiatan, foto, bagan organisasi, nomenklatur terbaru, dan substansi Perbup No. 18 Tahun 2026 harus dicocokkan dengan dokumen asli dan persetujuan publikasi.</div>
        </div></section>
      </main>

      <footer><div className="w"><h4>Magang IDUKA 2026</h4><p>Bagian Hukum Sekretariat Daerah Kabupaten Buleleng · Program Studi Ilmu Hukum, Universitas Pendidikan Ganesha.</p><p>Situs ini merupakan media dokumentasi kegiatan magang mahasiswa dan bukan portal resmi Pemerintah Kabupaten Buleleng. Dokumen internal dan data pribadi tidak dipublikasikan.</p></div></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)

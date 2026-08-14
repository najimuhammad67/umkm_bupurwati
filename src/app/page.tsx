import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const products = [
    { name: "Rengginang", price: "Rp40.000 / kg", image: "/images/rengginang.jpeg" },
    { name: "Keripik Singkong", price: "Rp17.500 / kg", image: "/images/keripiksingkongwarnawarni.jpeg" },
    { name: "Jenang", price: "Rp70.000 / kg", image: "/images/jenang.jpeg" },
    { name: "Kue Lapis", price: "Rp60.000 / loyang", image: "/images/kuelapis.jpeg" },
  ];

  const testimonials = [
    { name: "Ibu Rahma", location: "Semarang", text: "Keripik singkongnya renyah banget dan bumbunya pas. Sering pesan untuk camilan di rumah dan oleh-oleh." },
    { name: "Bapak Budi", location: "Jakarta", text: "Renginannya juara! Rasa tradisionalnya kerasa banget, mengingatkan kampung halaman. Pengiriman juga aman sampai Jakarta." },
    { name: "Siti Aminah", location: "Kendal", text: "Selalu pesan jenang dan kue lapis untuk acara keluarga. Manisnya pas, teksturnya lembut, mantap!" },
  ];

  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container nav-content">
          <div className="nav-logo">Bu Purwati<span>.</span></div>
          <div className="nav-links">
            <Link href="/">Beranda</Link>
            <Link href="#produk">Katalog</Link>
            <Link href="#cerita">Tentang</Link>
            <Link href="#kontak">Kontak</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content animate-fade-in">
          <p className="hero-tagline">Camilan Tradisional Asli Blumah, Sejak 2010</p>
          <h1 className="hero-title">Cita Rasa Warisan<br/>Nusantara</h1>
          <p className="hero-desc">Dibuat dengan bahan pilihan dan resep turun-temurun untuk menghadirkan kelezatan autentik di setiap gigitan.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link href="#produk" className="btn btn-primary">Lihat Katalog</Link>
            <Link href="#cerita" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Kisah Kami</Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produk" className="section">
        <div className="container">
          <h2 className="section-title">Koleksi Terfavorit</h2>
          <div className="products-grid">
            {products.map((product, idx) => (
              <div className="product-card" key={idx}>
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} className="product-image" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                  <a 
                    href={`https://wa.me/6285219806278?text=Halo,%20saya%20ingin%20pesan%20${product.name}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-outline"
                  >
                    Pesan via WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/produk" className="btn btn-primary">Lihat Semua Produk</Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="cerita" className="section" style={{ backgroundColor: '#f6f3eb' }}>
        <div className="container story-grid">
          <div className="story-image-wrapper">
            <img 
              src="/images/proses-pembuatan-rengginang.jpeg" 
              alt="Proses Pembuatan Rengginang" 
              style={{ width: '100%', display: 'block' }}
            />
          </div>
            <div className="story-text">
            <h3>Sebuah Perjalanan Rasa dari Desa Blumah</h3>
            <p>Sejak tahun 2010, kami merintis usaha ini dari dapur sederhana di Blumah RT 8 RW 3, Kec. Plantungan, Kab. Kendal. Dengan komitmen menjaga resep warisan leluhur, setiap produk dibuat melalui proses yang panjang dan teliti.</p>
            <p>Tantangan bahan baku yang fluktuatif justru mengajarkan kami arti ketangguhan. Kami percaya bahwa setiap camilan yang kami buat bukan sekadar makanan, melainkan cerita perjuangan dan kebanggaan lokal yang siap disajikan untuk dunia.</p>
            <Link href="/tentang-kami" className="btn btn-outline" style={{ marginTop: '24px' }}>Baca Selengkapnya</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimoni" className="section">
        <div className="container">
          <h2 className="section-title">Apa Kata Mereka</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimoni, idx) => (
              <div className="testimonial-card" key={idx}>
                <div style={{ color: 'var(--primary)', fontSize: '2rem', marginBottom: '16px', lineHeight: '1' }}>&quot;</div>
                <p className="testimonial-text">{testimoni.text}</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>{testimoni.name}</h4>
                    <p>{testimoni.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>Bu Purwati.</h4>
              <p>Menghadirkan kehangatan dan kelezatan camilan tradisional Indonesia sejak 2010.</p>
            </div>
            <div className="footer-col">
              <h4>Hubungi Kami</h4>
              <p>WhatsApp: +62 852-1980-6278</p>
              <p>Lokasi: Blumah RT 8 RW 3, Kec. Plantungan, Kab. Kendal <br/>
                <a href="https://maps.google.com/?q=Blumah+RT+8+RW+3,+Plantungan,+Kendal" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.85rem', textDecoration: 'underline', marginTop: '4px', display: 'inline-block' }}>
                  Lihat di Google Maps
                </a>
              </p>
              <p>Buka: Setiap Hari (08.00 - 17.00)</p>
            </div>
            <div className="footer-col">
              <h4>Pengiriman</h4>
              <p>Melayani pengiriman ke seluruh Indonesia dan luar negeri dengan ekspedisi terpercaya.</p>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} UMKM Bu Purwati. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

import Link from "next/link";
import { SiteHeader } from "@/components/landing/site-header";

export default function HomePage() {
  return (
    <main className="page">
      <div className="container">
        <SiteHeader />
        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">Landing seti</span>
            <h1 style={{ margin: 0, fontSize: "clamp(3rem, 8vw, 5.5rem)", lineHeight: 0.95, letterSpacing: "-0.06em" }}>
              UX 101 ve UX 201 için iki ayrı landing page
            </h1>
            <p>
              Bu ana sayfa sadece demoyu hızlı açmak için var. Asıl deneyim iki programın kendine ait
              sayfalarında; tipografi, kart yoğunluğu ve CTA davranışı iki seviye arasında bilinçli olarak
              ayrıldı.
            </p>
          </div>

          <div className="home-grid">
            <article className="home-card">
              <span className="card__eyebrow">Başlangıç seviyesi</span>
              <h3>UX 101</h3>
              <p>
                Ekranı okuma, navigasyonu yorumlama ve gözlemden ilk karar fikrine geçiş için tasarlandı.
              </p>
              <div className="hero__actions">
                <Link className="button button--primary" href="/ux-101">
                  UX 101&apos;i aç
                </Link>
              </div>
            </article>

            <article className="home-card">
              <span className="card__eyebrow">İleri seviye</span>
              <h3>UX 201</h3>
              <p>
                Karar gerekçelendirme, test sentezi ve paydaş bazlı iletişim üzerine kurulu ileri seviye
                akış. Ayrıca demo uygunluk filtresi içerir.
              </p>
              <div className="hero__actions">
                <Link className="button button--primary" href="/ux-201">
                  UX 201&apos;i aç
                </Link>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}

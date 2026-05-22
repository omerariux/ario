import { ProgramPageContent } from "@/components/landing/types";

export const ux101Content: ProgramPageContent = {
  slug: "ux-101",
  level: "UX 101",
  title: "UX'i öğrenmek değil, UX'i görmek.",
  subtitle:
    "Bir ekrana baktığında ne gördüğünü bilmek ile o ekranın kullanıcıya ne söylediğini okuyabilmek arasındaki farkı kapatan temel program.",
  primaryCta: {
    label: "Kayıt ol",
    href: "#cta",
  },
  secondaryCta: {
    label: "Programı incele",
    href: "#program-kimlik",
  },
  heroMetrics: [
    { label: "Süre", value: "4 oturum x 3 saat" },
    { label: "Format", value: "Canlı, online" },
    { label: "Grup", value: "Maksimum 12 kişi" },
    { label: "Case", value: "Moneta fintech vakası" },
  ],
  heroQuote: {
    quote:
      "Bir ekranın neden iyi ya da zayıf hissettirdiğini ilk kez sistematik şekilde okuyabildiğinde, tasarımla kurduğun ilişki tamamen değişiyor.",
    author: "Program notu",
  },
  identity: [
    { label: "Süre", value: "4 oturum x 3 saat = 12 saat" },
    { label: "Format", value: "Canlı, online (Zoom)" },
    { label: "Gruplar", value: "Maksimum 12 kişi" },
    { label: "Case", value: "Moneta, gerçekçi bir fintech uygulaması" },
    { label: "Sertifika", value: "L2 girişine uygun katılım belgesi" },
  ],
  fitFor: [
    "UX'e ilgi duyuyorsun ama nereden başlayacağını bilmiyorsun.",
    "Kullanıcı deneyimi kavramını hissediyor ama açık ve net anlatamıyorsun.",
    "Bir ekrana bakıp neyin sorun olduğunu sezebiliyor ama gerekçelendiremiyorsun.",
    "Tasarım kararlarına daha bilinçli şekilde dahil olmak istiyorsun.",
  ],
  notFor: [
    "Halihazırda aktif UX araştırması yapıyor veya tasarım kararları veriyorsan.",
    "Sadece Figma, Framer gibi araçları öğrenmek istiyorsan.",
    "Ana motivasyonun yalnızca sertifika toplamaksa.",
  ],
  learnings: [
    {
      title: "Ekranı Okumak",
      body: "Bir arayüzdeki öğeleri sadece saymak değil, kullanıcının nereye baktığını, nerede duraksadığını ve hangi sinyali aldığını sistematik olarak okumayı öğrenirsin.",
    },
    {
      title: "Navigasyonu Okumak",
      body: "Tek ekrandan uygulamanın iskeletine çıkarsın; sekmeler, yollar ve adlandırmalar üzerinden kullanıcının nasıl yönlendirildiğini görürsün.",
    },
    {
      title: "Etkileşim Patternlerini Okumak",
      body: "Modal, bottom sheet ya da full-screen flow gibi patternleri ismiyle değil, kullanıcıya ne söylediği ve nasıl hissettirdiğiyle analiz edersin.",
    },
    {
      title: "Gözlemden Karar Fikrine",
      body: "Topladığın gözlemleri kısa, somut ve gerekçeli bir karar fikrine dönüştürür; bunu AI ile test ederek düşünme zincirini güçlendirirsin.",
    },
  ],
  outcomes: [
    'Bir ekrana bakıp "kullanıcı burada neden duraksıyor" sorusuna gözlemle cevap verebilirsin.',
    "Navigasyon yapısındaki belirsizlikleri net gözlem cümleleriyle tarif edebilirsin.",
    "Bir etkileşim patternini adı yerine kullanıcıya verdiği sinyalle açıklayabilirsin.",
    "Gözlemden çıkıp basit ama savunulabilir bir karar fikri üretebilirsin.",
  ],
  outcomeSummary: [
    {
      stat: "12 saat",
      label: "Temel UX dili",
      body: "Tasarım kararlarına dahil olmak için gereken gözlem ve yorum kaslarını ortak bir dille toplar.",
    },
    {
      stat: "45-60 dk",
      label: "Hazırlık desteği",
      body: "UX'e daha önce hiç maruz kalmadıysan kayıt sonrası async hazırlık materyali otomatik ulaşır.",
    },
    {
      stat: "12 kişi",
      label: "Yakın takip",
      body: "Küçük grup yapısı, ekranı birlikte okuma ve tartışma kalitesini belirgin biçimde artırır.",
    },
  ],
  testimonials: [
    {
      quote: "Gerçek testimonial entegrasyonu bağlandığında bu alanda katılımcı alıntıları yer alacak.",
      author: "Placeholder 01",
    },
    {
      quote: "İlk sürümde hedef, sosyal kanıtın layout ve taranabilirlik davranışını görmek.",
      author: "Placeholder 02",
    },
    {
      quote: "Kart yapısı mobilde de rahat taransın diye kısa ve net bloklar halinde tasarlandı.",
      author: "Placeholder 03",
    },
  ],
  cta: {
    title: "UX 101 ile dili kur, karar masasına daha hazırlıklı gir.",
    body: "Kayıt akışını ilk sürümde basit tuttuk; tarih ve fiyat alanları placeholder, ama CTA ve bilgi yoğunluğu gerçek lansman mantığına göre tasarlandı.",
    schedule: "[doldurulacak]",
    price: "[doldurulacak]",
    location: "Online, Zoom",
    note: "Kontenjan sınırlıdır. Her grup maksimum 12 kişi ile ilerler.",
    buttonLabel: "Kayıt ol",
    buttonHref: "#cta",
  },
};

export const ux201Content: ProgramPageContent = {
  slug: "ux-201",
  level: "UX 201",
  title: "UX kararı vermek değil, UX kararını savunmak.",
  subtitle:
    "Sezgiyle başlayan tasarım kararlarını toplantıda, ekip içinde ve farklı paydaşlara karşı temellendirmeyi öğreten ileri seviye program.",
  primaryCta: {
    label: "Uygunluğunu kontrol et",
    href: "#uygunluk-filtresi",
  },
  secondaryCta: {
    label: "Programı incele",
    href: "#program-kimlik",
  },
  heroMetrics: [
    { label: "Süre", value: "6 oturum x 3 saat" },
    { label: "Format", value: "Canlı, online" },
    { label: "Ön koşul", value: "UX 101 veya eşdeğer deneyim" },
    { label: "Odak", value: "Karar, gerekçe, iletişim" },
  ],
  heroQuote: {
    quote:
      "Bu programın farkı, kararın kendisine değil o kararı neden seçtiğine ve bunu nasıl savunduğuna odaklanması.",
    author: "Program notu",
  },
  identity: [
    { label: "Süre", value: "6 oturum x 3 saat = 18 saat" },
    { label: "Format", value: "Canlı, online (Zoom)" },
    { label: "Gruplar", value: "Maksimum 12 kişi" },
    { label: "Ön koşul", value: "UX 101 veya eşdeğer deneyim" },
    { label: "Case", value: "Moneta, aynı ürüne farklı mercek" },
  ],
  fitFor: [
    "UX 101'i tamamladın ve daha derin karar pratiğine geçmek istiyorsun.",
    "Tasarım kararı veriyor ama nedenini kurarken zorlandığını hissediyorsun.",
    "PM, geliştirici ya da yöneticiye anlattığında bir şeylerin kaybolduğunu görüyorsun.",
    "Usability test bulgusunu karara çevirme kasını geliştirmek istiyorsun.",
  ],
  notFor: [
    "UX'e yeni başlıyorsan ve temel okuma dili daha yeni oluşuyorsa.",
    "Sadece araç veya ekran üretim pratiği arıyorsan.",
    "Aktif UX pratiğin hiç yoksa ve örnekleri ancak teoride takip ediyorsan.",
  ],
  learnings: [
    {
      title: "Davranışsal Tasarım",
      body: "Cognitive load, friction ve bias gibi kavramları doğrudan spesifik UI kararlarına bağlar; bunun kasıtlı bir tercih mi tesadüfi bir sonuç mu olduğunu ayırt edersin.",
    },
    {
      title: "Bilgi Mimarisi Kararları",
      body: "Bir özelliğin neden belirli bir sekme altında olduğunu mental model üzerinden okur, yapısal tercihi gerekçeyle savunursun.",
    },
    {
      title: "Pattern Seçimi",
      body: "Modal, bottom sheet veya tam ekran akış arasında görev ağırlığı, kesinti ve geri alınabilirlik gibi kriterlerle karar verirsin.",
    },
    {
      title: "Kısıtlar Altında Karar",
      body: "Süre, kaynak ve teknik limitler varken neyi seçip neyi ertelemen gerektiğini daha net bir mantıkla kurarsın.",
    },
    {
      title: "Test Sentezi",
      body: "Usability testlerinden gelen bulguları gözlem ve yorum olarak ayırır, aynı bulgudan birden fazla yorum çıkabileceğini fark edersin.",
    },
    {
      title: "Gerekçe ve Etki",
      body: "Aynı tasarım kararını PM'e, geliştiriciye ve yöneticiye farklı dillerle yazıp anlatmayı öğrenirsin.",
    },
  ],
  outcomes: [
    'Bir tasarım kararını "neden böyle seçtim" sorusuna veri destekli cevapla savunabilirsin.',
    "Aynı bulgudan farklı yorumlar çıkabileceğini görür, kendi yorumunu test edebilirsin.",
    "Bir kararı PM, geliştirici ve yönetici diliyle üç farklı versiyonda ifade edebilirsin.",
    "AI'ı karar verici olarak değil, kendi düşünceni sınamak için kullanan daha olgun bir pratik geliştirirsin.",
  ],
  outcomeSummary: [
    {
      stat: "18 saat",
      label: "Karar dili",
      body: "Salt sezgiyi ekip içinde ayakta kalabilen, paydaş odaklı bir karar diline dönüştürür.",
    },
    {
      stat: "3 akış",
      label: "Giriş filtresi",
      body: "UX 201 sayfasındaki uygunluk filtresi direkt kayıt, eğitmen onayı veya UX 101 yönlendirmesi üretir.",
    },
    {
      stat: "12 kişi",
      label: "Derin tartışma",
      body: "Küçük grup yapısı, karar savunma ve alternatif yorum egzersizlerini daha yoğun hale getirir.",
    },
  ],
  testimonials: [
    {
      quote: "Bu alanda ileri seviye programa dair gerçek katılımcı geri bildirimleri ve öncesi-sonrası yorumları konumlanacak.",
      author: "Placeholder 01",
    },
    {
      quote: "İlk sürümde odak, güven duygusu veren testimonial hiyerarşisini ve CTA yakınlığını test etmek.",
      author: "Placeholder 02",
    },
    {
      quote: "UX 201 için sosyal kanıt kartları, filtre akışını destekleyecek şekilde daha karar odaklı konumlandı.",
      author: "Placeholder 03",
    },
  ],
  cta: {
    title: "UX 201'e geç, kararlarını daha net savun.",
    body: "Aşağıdaki CTA, uygunluk filtresinden sonra da görünür kalacak şekilde tasarlandı; böylece kullanıcı ikinci kez yol aramak zorunda kalmaz.",
    schedule: "[doldurulacak]",
    price: "[doldurulacak]",
    location: "Online, Zoom",
    note: "Kontenjan sınırlıdır. Bu program da maksimum 12 kişilik gruplarla ilerler.",
    buttonLabel: "Uygunluk filtresine dön",
    buttonHref: "#uygunluk-filtresi",
  },
};

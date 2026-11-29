import type { Localized } from "./types";

export type Project = {
  slug: string;
  title: string;
  /** What it is, in one line (the "first glance" sentence). */
  tagline: Localized;
  /** Who it is made for. */
  audience: Localized;
  /** What it does: 3-5 short, verified points. */
  features: Localized[];
  /** Honest limits worth knowing before using it. */
  caveat?: Localized;
  tech: string[];
  /** "released" = finished and usable; "in-development" = still being built (own section). */
  status: "released" | "in-development";
  /** Short status text shown as a badge, e.g. "Live" or "Phase 3 in progress". */
  statusLabel: Localized;
  /** Private repositories are never linked; only an approved description is shown. */
  visibility: "public" | "private";
  repoUrl?: string;
  /** Live website, only for projects that are publicly online. */
  liveUrl?: string;
  /** Screenshot in public/projects/. */
  image?: { src: string; alt: Localized };
  /** Owner approval gate: unapproved projects are not rendered. */
  approved: boolean;
};

// Content comes from each repository's README/notes and was checked against its code.
// No source code, keys or business data. Athlevo repositories are excluded on purpose (team project).
export const projects: Project[] = [
  {
    slug: "konts-website",
    title: "KONT'S website",
    tagline: {
      en: "A website for a jewelry store in Kuşadası, where customers browse rings, diamonds and gold jewelry.",
      tr: "Kuşadası'ndaki bir kuyumcu mağazası için, müşterilerin alyans, pırlanta ve altın takıya göz attığı web sitesi.",
    },
    audience: {
      en: "Customers of the store who want to see the collections and find the shop.",
      tr: "Koleksiyonları görmek ve mağazayı bulmak isteyen müşteriler.",
    },
    features: [
      { en: "Collection pages with product photos", tr: "Ürün fotoğraflı koleksiyon sayfaları" },
      { en: "Store directions, contact page and a WhatsApp button", tr: "Mağaza yol tarifi, iletişim sayfası ve WhatsApp düğmesi" },
      { en: "About, FAQ and trust pages", tr: "Hakkında, SSS ve güven sayfaları" },
      { en: "Smooth page animations", tr: "Akıcı sayfa animasyonları" },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "released",
    statusLabel: { en: "Live", tr: "Yayında" },
    visibility: "private",
    liveUrl: "https://konts-website.vercel.app",
    image: {
      src: "/projects/konts-website.jpg",
      alt: { en: "Home page of the KONT'S website", tr: "KONT'S sitesinin ana sayfası" },
    },
    approved: true,
  },
  {
    slug: "cabbarhale-website",
    title: "Hale Cabbar coaching site",
    tagline: {
      en: "A website for an online fitness coach who works one-to-one with women.",
      tr: "Kadınlarla birebir çalışan bir online fitness koçu için web sitesi.",
    },
    audience: {
      en: "Women looking for personal online fitness coaching.",
      tr: "Kişiye özel online fitness koçluğu arayan kadınlar.",
    },
    features: [
      { en: "Five coaching packages, each with its own page", tr: "Her biri kendi sayfasına sahip beş koçluk paketi" },
      { en: "Recipe e-book page and success stories", tr: "Tarif e-kitabı sayfası ve başarı hikâyeleri" },
      { en: "Free guide sign-up form and a contact page", tr: "Ücretsiz rehber formu ve iletişim sayfası" },
      { en: "Cookie consent and the required legal pages", tr: "Çerez onayı ve gerekli yasal sayfalar" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "released",
    statusLabel: { en: "Live", tr: "Yayında" },
    visibility: "private",
    liveUrl: "https://cabbarhale-website.vercel.app",
    image: {
      src: "/projects/cabbarhale-website.jpg",
      alt: { en: "Home page of the Hale Cabbar coaching site", tr: "Hale Cabbar koçluk sitesinin ana sayfası" },
    },
    approved: true,
  },
  {
    slug: "secure-my-mac",
    title: "secure-my-mac",
    tagline: {
      en: "A Mac app that sounds an alarm if someone lifts your MacBook while you step away.",
      tr: "Kısa süre uzaklaştığında biri MacBook'unu kaldırırsa alarm çalan bir Mac uygulaması.",
    },
    audience: {
      en: "People who leave a MacBook alone for a short time in a public place, for example in a café.",
      tr: "MacBook'unu halka açık yerde kısa süre yalnız bırakan kişiler, örneğin bir kafede.",
    },
    features: [
      { en: "Detects the laptop being lifted with the real motion sensor", tr: "Bilgisayarın kaldırılmasını gerçek hareket sensörüyle algılar" },
      { en: "A PIN turns the protection off", tr: "Korumayı bir PIN kapatır" },
      { en: "Loud alarm, with the volume locked while it rings", tr: "Çalarken sesi kilitli, yüksek sesli alarm" },
      { en: "iMessage alert, and you can silence it by replying from your iPhone", tr: "iMessage ile haber verir, iPhone'dan yanıt vererek susturabilirsin" },
      { en: "Turkish and English interface", tr: "Türkçe ve İngilizce arayüz" },
    ],
    caveat: {
      en: "It does not physically prevent theft. It relies on an undocumented Apple interface, so it may not work on every Mac. Tested on a MacBook Pro M2 Pro.",
      tr: "Hırsızlığı fiziksel olarak önlemez. Belgelenmemiş bir Apple arayüzüne dayanır, bu yüzden her Mac'te çalışmayabilir. MacBook Pro M2 Pro üzerinde denendi.",
    },
    tech: ["Swift", "SwiftUI", "macOS"],
    status: "released",
    statusLabel: { en: "Working, tested on one Mac", tr: "Çalışıyor, bir Mac'te denendi" },
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/secure-my-mac",
    approved: true,
  },
  {
    slug: "dodge-the-blocks",
    title: "dodge-the-blocks",
    tagline: {
      en: "A browser game: slide a square to catch rewards and dodge everything else while the game keeps getting faster.",
      tr: "Bir tarayıcı oyunu: ödülleri yakalamak ve diğer her şeyden kaçmak için bir kareyi kaydırırsın, oyun giderek hızlanır.",
    },
    audience: {
      en: "Made for the course NMED 3203, Interactive Media Applications. Anyone can play it.",
      tr: "NMED 3203 Etkileşimli Medya Uygulamaları dersi için yapıldı. Herkes oynayabilir.",
    },
    features: [
      { en: "Rewards such as an extra life, a shield and slowed time", tr: "Ekstra can, kalkan ve yavaşlatılmış zaman gibi ödüller" },
      { en: "Bad items such as reversed controls and double speed", tr: "Ters kontrol ve çift hız gibi kötü eşyalar" },
      { en: "Everything falls faster every 10 seconds", tr: "Her 10 saniyede her şey daha hızlı düşer" },
      { en: "Normal and Fast modes, keyboard and touch controls", tr: "Normal ve Hızlı modlar, klavye ve dokunmatik kontroller" },
    ],
    tech: ["JavaScript", "HTML canvas", "CSS"],
    status: "released",
    statusLabel: { en: "Playable locally, not online yet", tr: "Yerelde oynanıyor, henüz çevrimiçi değil" },
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/dodge-the-blocks",
    approved: true,
  },
  {
    slug: "randevum-app",
    title: "Randevum",
    tagline: {
      en: "A web app where a business creates its own online booking page, so customers can book a time slot.",
      tr: "Bir işletmenin kendi online randevu sayfasını oluşturduğu, müşterilerin saat seçip randevu aldığı web uygulaması.",
    },
    audience: {
      en: "Small businesses such as barbers, beauty salons and sports fields.",
      tr: "Berber, güzellik salonu ve halı saha gibi küçük işletmeler.",
    },
    features: [
      { en: "Business sign-up, login and first-time setup (done)", tr: "İşletme kaydı, girişi ve ilk kurulum (tamam)" },
      { en: "Services, weekly working hours and days off (done)", tr: "Hizmetler, haftalık çalışma saatleri ve kapalı günler (tamam)" },
      { en: "Availability engine that prevents double bookings (in progress)", tr: "Çift randevuyu engelleyen müsaitlik motoru (sürüyor)" },
      { en: "Public booking page for customers (not started)", tr: "Müşteriler için herkese açık randevu sayfası (başlanmadı)" },
    ],
    caveat: {
      en: "There is no public demo yet.",
      tr: "Henüz herkese açık bir demo yok.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vitest"],
    status: "in-development",
    statusLabel: { en: "Phase 3 in progress", tr: "3. faz sürüyor" },
    visibility: "private",
    approved: true,
  },
  {
    slug: "konts-ikas-theme",
    title: "KONT'S ikas theme",
    tagline: {
      en: "A custom online-store theme for KONT'S on the ikas e-commerce platform.",
      tr: "KONT'S için ikas e-ticaret platformunda özel bir online mağaza teması.",
    },
    audience: {
      en: "Customers shopping in the KONT'S online store.",
      tr: "KONT'S online mağazasından alışveriş yapan müşteriler.",
    },
    features: [
      { en: "Home page with a scroll-driven video hero and featured products", tr: "Kaydırmayla ilerleyen video girişi ve öne çıkan ürünlerle ana sayfa" },
      { en: "Product pages with variants, cart and an \"ask on WhatsApp\" button", tr: "Varyantlı ürün sayfaları, sepet ve \"WhatsApp'tan sor\" düğmesi" },
      { en: "Login, sign-up, order and address pages", tr: "Giriş, kayıt, sipariş ve adres sayfaları" },
      { en: "Blog, contact and policy pages", tr: "Blog, iletişim ve politika sayfaları" },
    ],
    caveat: {
      en: "It runs on a development store and has not been installed on the real store yet.",
      tr: "Geliştirme mağazasında çalışıyor, henüz gerçek mağazaya kurulmadı.",
    },
    tech: ["Preact", "TypeScript", "ikas Code Components"],
    status: "in-development",
    statusLabel: { en: "On a development store", tr: "Geliştirme mağazasında" },
    visibility: "private",
    approved: true,
  },
  {
    slug: "prism-ai",
    title: "PRISM AI",
    tagline: {
      en: "A studio that looks at a product photo and helps create marketing content for it.",
      tr: "Ürün fotoğrafına bakıp onun için pazarlama içeriği üretmeye yardım eden bir stüdyo.",
    },
    audience: {
      en: "Anyone selling physical products who needs product details and marketing material.",
      tr: "Fiziksel ürün satan ve ürün bilgisine ile pazarlama materyaline ihtiyaç duyan herkes.",
    },
    features: [
      { en: "Upload a product photo and get it analyzed by Gemini (works)", tr: "Ürün fotoğrafı yükle, Gemini analiz etsin (çalışıyor)" },
      { en: "Fields are editable and you mark them as verified; unclear ones are left empty, not guessed", tr: "Alanlar düzenlenebilir ve doğrulandı diye işaretlenir; belirsiz olanlar tahmin edilmez, boş kalır" },
      { en: "Cost controls: image resizing, caching and a rate limit", tr: "Maliyet önlemleri: görsel küçültme, önbellek ve hız sınırı" },
      { en: "Campaign generation with fal.ai (not connected yet)", tr: "fal.ai ile kampanya üretimi (henüz bağlı değil)" },
    ],
    caveat: {
      en: "The campaign sections are still samples.",
      tr: "Kampanya bölümleri hâlâ örnek.",
    },
    tech: ["Next.js", "TypeScript", "Gemini API", "Zod"],
    status: "in-development",
    statusLabel: { en: "Stage 2: product analysis", tr: "2. aşama: ürün analizi" },
    visibility: "private",
    approved: true,
  },
];

const approved = projects.filter((p) => p.approved);
export const releasedProjects = approved.filter((p) => p.status === "released");
export const inDevelopmentProjects = approved.filter((p) => p.status === "in-development");

import type { Localized } from "./types";

export type Project = {
  slug: string;
  title: string;
  summary: Localized;
  tech: string[];
  /** "released" = finished and usable; "in-development" = still being built (shown in its own section). */
  status: "released" | "in-development";
  /** Short note on how far an in-development project is. */
  progress?: Localized;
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

// Descriptions come from each repository's README/notes. No source code, keys or business data.
// Athlevo repositories are excluded on purpose (team project).
export const projects: Project[] = [
  {
    slug: "konts-website",
    title: "KONT'S website",
    summary: {
      en: "A promotional website for KONT'S, a jewelry store in Kuşadası. It presents the collections, blog posts and how to find the store.",
      tr: "Kuşadası'ndaki KONT'S kuyumcusu için tanıtım sitesi. Koleksiyonları, blog yazılarını ve mağazaya ulaşım bilgisini sunar.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "released",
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
    summary: {
      en: "An online fitness coaching website for Hale Cabbar, a coach for women. It has coaching packages, a recipe e-book, success stories, a free guide form and the required legal pages.",
      tr: "Kadınlara yönelik online fitness koçu Hale Cabbar için koçluk sitesi. Koçluk paketleri, tarif e-kitabı, başarı hikâyeleri, ücretsiz rehber formu ve yasal sayfalar içerir.",
    },
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "released",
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
    summary: {
      en: "A local tamper alarm for a MacBook left alone for a short time in a public place. It sounds an alarm when the laptop is lifted and can notify you by iMessage. It does not physically prevent theft.",
      tr: "Halka açık yerde kısa süre yalnız bırakılan MacBook için yerel bir kurcalama alarmı. Bilgisayar kaldırılınca alarm çalar ve iMessage ile haber verebilir. Hırsızlığı fiziksel olarak önlemez.",
    },
    tech: ["Swift", "macOS"],
    status: "released",
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/secure-my-mac",
    approved: true,
  },
  {
    slug: "dodge-the-blocks",
    title: "dodge-the-blocks",
    summary: {
      en: "A browser game made for the course NMED 3203, Interactive Media Applications. Slide a square to catch rewards and dodge the rest while everything falls faster the longer you survive.",
      tr: "NMED 3203 Etkileşimli Medya Uygulamaları dersi için yapılmış bir tarayıcı oyunu. Ödülleri yakalamak ve diğerlerinden kaçmak için bir kareyi kaydırırsın; hayatta kaldıkça her şey hızlanır.",
    },
    tech: ["JavaScript", "HTML canvas", "CSS"],
    status: "released",
    visibility: "public",
    repoUrl: "https://github.com/kaanDemiroglu/dodge-the-blocks",
    approved: true,
  },
  {
    slug: "konts-ikas-theme",
    title: "KONT'S ikas theme",
    summary: {
      en: "A custom storefront theme for KONT'S on the ikas e-commerce platform. Product, cart, account and blog pages are built.",
      tr: "KONT'S için ikas e-ticaret platformunda özel mağaza teması. Ürün, sepet, hesap ve blog sayfaları hazır.",
    },
    tech: ["Preact", "TypeScript", "ikas Code Components"],
    status: "in-development",
    progress: {
      en: "Running on a development store, not live yet",
      tr: "Geliştirme mağazasında çalışıyor, henüz canlıda değil",
    },
    visibility: "private",
    approved: true,
  },
  {
    slug: "randevum-app",
    title: "Randevum",
    summary: {
      en: "A web app where businesses such as barbers, beauty salons and sports fields create their own online booking pages. Sign-up, setup and working hours are done.",
      tr: "Berber, güzellik salonu ve halı saha gibi işletmelerin kendi online randevu sayfalarını oluşturduğu web uygulaması. Kayıt, kurulum ve çalışma saatleri tamam.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vitest"],
    status: "in-development",
    progress: {
      en: "Phase 3 in progress: the availability engine",
      tr: "3. faz sürüyor: müsaitlik motoru",
    },
    visibility: "private",
    approved: true,
  },
  {
    slug: "prism-ai",
    title: "PRISM AI",
    summary: {
      en: "A marketing and content studio for physical products, built around Gemini and fal.ai. Product photo analysis with Gemini works.",
      tr: "Fiziksel ürünler için Gemini ve fal.ai destekli pazarlama ve içerik stüdyosu. Gemini ile ürün fotoğrafı analizi çalışıyor.",
    },
    tech: ["Next.js", "TypeScript", "Gemini API"],
    status: "in-development",
    progress: {
      en: "Stage 2: campaign generation and fal.ai are not connected yet",
      tr: "2. aşama: kampanya üretimi ve fal.ai henüz bağlı değil",
    },
    visibility: "private",
    approved: true,
  },
];

const approved = projects.filter((p) => p.approved);
export const releasedProjects = approved.filter((p) => p.status === "released");
export const inDevelopmentProjects = approved.filter((p) => p.status === "in-development");

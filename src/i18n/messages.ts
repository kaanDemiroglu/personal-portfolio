import type { Locale } from "@/data/types";

const en = {
  meta: {
    title: "Kaan Demiroğlu | Software Engineering Student",
    description:
      "Portfolio of Kaan Demiroğlu, a third-year Software Engineering student at Yaşar University in İzmir. Web, e-commerce, mobile and AI agent-based development.",
  },
  nav: {
    label: "Main navigation",
    skip: "Skip to content",
    switchLabel: "Türkçe",
    themeLabel: "Switch between light and dark theme",
    themeDark: "Dark",
    themeLight: "Light",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    inDevelopment: "In development",
    education: "Education",
    experience: "Experience",
    cv: "CV",
    contact: "Contact",
  },
  hero: {
    role: "Software Engineering student",
    noteLabel: "Currently working on",
    note: "iOS and Android apps, and PRISM AI.",
  },
  about: {
    heading: "About",
    p1: "I'm a third-year Software Engineering student at Yaşar University in İzmir, Türkiye. I work on web development, e-commerce, iOS and Android apps, and AI agent-based development.",
    p2: "I make the architecture and technology decisions in my projects myself and define the requirements. I write Java, C, C++ and MySQL by hand. For TypeScript, JavaScript, React, Next.js, Tailwind CSS, Swift and Kotlin I use AI agents such as Claude Code, Codex and Gemini: I prompt, review and test, and I say so openly. This site is built that way too.",
    p3: "My English is at B2 level.",
  },
  skills: {
    heading: "Skills",
    handLabel: "Written by hand",
    aiLabel: "Built with AI-assisted development",
    aiNote: "Projects in these stacks were built with AI assistance. The dashed outline marks them.",
    focusLabel: "Areas I work in",
  },
  projects: {
    heading: "Projects",
    intro: "Finished projects. Private repositories show a description only; their source code is not shared.",
    whatItDoes: "What it does",
    forWhom: "Made for",
    goodToKnow: "Good to know",
    builtWith: "Built with",
    viewRepo: "View repository",
    viewSite: "Visit website",
    privateNote: "Private repository, source code is not shared",
  },
  inDevelopment: {
    heading: "In development",
    intro: "Projects I am still building. They are not finished and may change.",
  },
  education: { heading: "Education" },
  experience: { heading: "Experience" },
  cv: {
    heading: "CV",
    text: "A one-page summary of my education, projects and skills. It also links back to this site.",
    view: "View CV (PDF)",
    download: "Download",
  },
  contact: {
    heading: "Contact",
    intro: "Email is the fastest way to reach me.",
    elsewhere: "Find me online",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: { rights: "Kaan Demiroğlu" },
};

const tr: typeof en = {
  meta: {
    title: "Kaan Demiroğlu | Yazılım Mühendisliği Öğrencisi",
    description:
      "Yaşar Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisi Kaan Demiroğlu'nun portföyü. Web, e-ticaret, mobil ve yapay zeka ajanlarıyla geliştirme.",
  },
  nav: {
    label: "Ana gezinme",
    skip: "İçeriğe geç",
    switchLabel: "English",
    themeLabel: "Açık ve koyu tema arasında geçiş yap",
    themeDark: "Koyu",
    themeLight: "Açık",
    about: "Hakkımda",
    skills: "Beceriler",
    projects: "Projeler",
    inDevelopment: "Geliştirmede",
    education: "Eğitim",
    experience: "Deneyim",
    cv: "CV",
    contact: "İletişim",
  },
  hero: {
    role: "Yazılım Mühendisliği öğrencisi",
    noteLabel: "Şu an üzerinde çalıştığım",
    note: "iOS ve Android uygulamaları ile PRISM AI.",
  },
  about: {
    heading: "Hakkımda",
    p1: "İzmir'de Yaşar Üniversitesi Yazılım Mühendisliği 3. sınıf öğrencisiyim. Web geliştirme, e-ticaret, iOS ve Android uygulamaları ve yapay zeka ajanlarıyla geliştirme üzerinde çalışıyorum.",
    p2: "Projelerimde mimari ve teknoloji kararlarını kendim alıyor, gereksinimleri tanımlıyorum. Java, C, C++ ve MySQL kodunu kendim yazıyorum. TypeScript, JavaScript, React, Next.js, Tailwind CSS, Swift ve Kotlin için Claude Code, Codex ve Gemini gibi yapay zeka ajanları kullanıyorum: prompt yazıyor, inceliyor, test ediyorum ve bunu açıkça söylüyorum. Bu site de böyle yapıldı.",
    p3: "İngilizce seviyem B2.",
  },
  skills: {
    heading: "Beceriler",
    handLabel: "Kendim yazdıklarım",
    aiLabel: "Yapay zeka destekli geliştirmeyle yaptıklarım",
    aiNote: "Bu teknolojilerdeki projeleri yapay zeka desteğiyle geliştirdim. Kesik çizgili çerçeve bunları gösterir.",
    focusLabel: "Çalıştığım alanlar",
  },
  projects: {
    heading: "Projeler",
    intro: "Tamamlanmış projeler. Özel depolarda yalnızca açıklama gösterilir, kaynak kod paylaşılmaz.",
    whatItDoes: "Neler yapıyor",
    forWhom: "Kimler için",
    goodToKnow: "Bilmekte fayda var",
    builtWith: "Kullanılan teknolojiler",
    viewRepo: "Depoyu görüntüle",
    viewSite: "Siteyi ziyaret et",
    privateNote: "Özel depo, kaynak kod paylaşılmıyor",
  },
  inDevelopment: {
    heading: "Geliştirme aşamasında",
    intro: "Üzerinde hâlâ çalıştığım projeler. Henüz bitmedi ve değişebilir.",
  },
  education: { heading: "Eğitim" },
  experience: { heading: "Deneyim" },
  cv: {
    heading: "CV",
    text: "Eğitimim, projelerim ve becerilerimin tek sayfalık özeti. İçinde bu siteye bağlantı da var.",
    view: "Özgeçmişi görüntüle (PDF)",
    download: "İndir",
  },
  contact: {
    heading: "İletişim",
    intro: "Bana ulaşmanın en hızlı yolu e-posta.",
    elsewhere: "Beni internette bul",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: { rights: "Kaan Demiroğlu" },
};

const messages: Record<Locale, typeof en> = { en, tr };

export function t(locale: Locale) {
  return messages[locale];
}

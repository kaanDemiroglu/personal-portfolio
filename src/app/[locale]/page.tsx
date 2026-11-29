import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/hero/Hero";
import { ProjectCarousel } from "@/components/hero/ProjectCarousel";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CvSection } from "@/components/sections/CvSection";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { InDevelopment } from "@/components/sections/InDevelopment";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";
import { releasedProjects } from "@/data/projects";
import { isLocale } from "@/i18n";
import { t } from "@/i18n/messages";
import { navSections, siteUrl } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: `${siteUrl}/${locale}`,
    jobTitle: t(locale).hero.role,
    address: { "@type": "PostalAddress", addressLocality: "İzmir", addressCountry: "TR" },
    affiliation: { "@type": "CollegeOrUniversity", name: "Yaşar University" },
    sameAs: [profile.links.github, profile.links.linkedin].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Header locale={locale} sections={navSections(locale)} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Hero locale={locale} />
        <About locale={locale} />
        <Skills locale={locale} />
        <ProjectCarousel projects={releasedProjects} locale={locale} />
        <InDevelopment locale={locale} />
        <Education locale={locale} />
        <Experience locale={locale} />
        <CvSection locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

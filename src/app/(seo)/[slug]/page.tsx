import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { JsonLd } from '@/components/JsonLd';
import { SEO_LANDING_PAGES, getSeoLandingPage } from '@/data/seoLandingPages';
import { buildBreadcrumbJsonLd, buildPageMetadata, canonicalUrl, SITE_NAME } from '@/lib/seo';

export function generateStaticParams() {
  return SEO_LANDING_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoLandingPage(slug);

  if (!page) {
    return buildPageMetadata({
      title: `SEO Topic | ${SITE_NAME}`,
      description: 'Kolabs.Design topic page.',
      path: `/${slug}`,
      indexable: false,
    });
  }

  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    keywords: page.keywords,
    type: 'article',
  });
}

export default async function SeoLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getSeoLandingPage(slug);

  if (!page) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.title,
    description: page.description,
    mainEntityOfPage: canonicalUrl(`/${page.slug}`),
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: canonicalUrl('/'),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: canonicalUrl('/logo-kolabs.png'),
      },
    },
    keywords: page.keywords,
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.shortTitle, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd} />

      <header className="mb-12 border-b border-ink/15 pb-8">
        <p className="text-xs font-sans font-bold uppercase tracking-[0.25em] text-orange mb-4">{page.eyebrow}</p>
        <h1 className="text-4xl md:text-6xl font-serif text-charcoal leading-[1.04] tracking-tight text-balance mb-5">
          {page.title}
        </h1>
        <p className="text-lg md:text-xl text-charcoal/65 max-w-3xl leading-relaxed text-pretty">{page.intro}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl md:text-3xl font-serif text-ink mb-4">{section.heading}</h2>
              <div className="space-y-4 text-base md:text-lg text-charcoal/72 leading-relaxed">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <section className="bg-white border border-ink/15 p-5">
              <h2 className="text-sm font-sans font-bold uppercase tracking-[0.2em] text-charcoal/60 mb-4">Target topics</h2>
              <div className="flex flex-wrap gap-2">
                {page.keywords.slice(0, 8).map((keyword) => (
                  <span key={keyword} className="text-[11px] font-sans uppercase tracking-wider text-charcoal/60 bg-soft-gray px-2 py-1 border border-ink/5">
                    {keyword}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-white border border-ink/15 p-5">
              <h2 className="text-sm font-sans font-bold uppercase tracking-[0.2em] text-charcoal/60 mb-4">Related Kolabs work</h2>
              <ul className="space-y-3 text-sm text-charcoal/70">
                {page.relatedWork.map((item) => (
                  <li key={item} className="border-b border-ink/10 pb-2 last:border-b-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/work" className="inline-flex items-center mt-5 text-xs font-sans font-bold uppercase tracking-widest text-primary hover:text-primary/70">
                Explore work <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </section>

            <section className="bg-charcoal text-white p-5">
              <h2 className="text-xl font-serif mb-3">Work with Kolabs</h2>
              <p className="text-sm text-white/70 leading-relaxed mb-5">{page.cta}</p>
              <Link href="/collab" className="inline-flex items-center text-xs font-sans font-bold uppercase tracking-widest text-orange hover:text-orange/80">
                Request a Zoom <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </section>
          </div>
        </aside>
      </div>
    </article>
  );
}

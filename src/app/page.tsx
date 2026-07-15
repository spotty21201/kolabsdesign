import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { AssetCard } from '@/components/AssetCard';
import { JsonLd } from '@/components/JsonLd';
import { SEO_LANDING_PAGES } from '@/data/seoLandingPages';
import { getAssets } from '@/lib/api';
import { buildOrganizationJsonLd, buildPageMetadata, buildWebsiteJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kolabs.Design | Land Development Intelligence, AI Master Planning & Real Estate AI',
  description:
    'Kolabs.Design builds decision intelligence tools for land development, AI master planning, real estate feasibility, infrastructure strategy, and capital deployment in Indonesia.',
  path: '/',
  keywords: [
    'Doddy Samiaji',
    'land development intelligence',
    'AI master planning',
    'AI design',
    'real estate AI',
    'real estate decision intelligence',
    'land development feasibility',
    'real estate feasibility Indonesia',
    'master planning simulator',
  ],
});

export default async function NowPage() {
  const assets = await getAssets();
  const featuredAssets = assets.filter((a) => a.featured).slice(0, 3);
  const latestAssets = [...assets]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebsiteJsonLd()} />

      <section className="mb-16 pt-4 md:pt-8 relative">
        <div
          className="absolute top-0 right-0 w-full md:w-3/4 lg:w-2/3 h-full -z-10 opacity-30 pointer-events-none mix-blend-multiply"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 70%)',
            maskImage: 'linear-gradient(to right, transparent 0%, black 70%)',
          }}
        >
          <Image src="/jakarta-skyline.png" alt="Jakarta Skyline" fill className="object-cover object-right grayscale" priority />
        </div>

        <div className="relative z-10">
          <span className="block font-serif font-bold text-xlg md:text-xl text-orange mb-0">
            2026 Indonesia: Straits of Hormuz War. MBG. Rupiah Weakens. Decisions matter.
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-charcoal leading-[1.0] tracking-tight text-balance mb-4">
            Land development intelligence for real estate, AI master planning, and capital deployment
          </h1>
          <p className="text-lg md:text-xl text-charcoal/60 max-w-3xl text-pretty mb-7 leading-relaxed">
            Founded by Doddy Samiaji, Kolabs.Design builds real estate AI tools, feasibility cases, and research at the intersection of AI design, master planning, development strategy, and generative AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Link
              href="/work"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-sans rounded-none bg-primary text-white hover:bg-primary/90 transition-colors uppercase tracking-widest font-bold"
            >
              Explore Work
            </Link>
            <Link
              href="/collab"
              className="inline-flex items-center justify-center px-6 py-3 border border-primary text-sm font-sans rounded-none text-primary bg-white hover:bg-soft-gray transition-colors uppercase tracking-widest font-bold"
            >
              Request a Zoom
            </Link>
          </div>

          <div className="py-6 pl-6 sm:pl-8 border-y border-ink/20 bg-white/80 backdrop-blur-sm">
            <p className="text-xs font-sans font-bold uppercase tracking-[0.25em] text-charcoal/70 mb-5">What you get in 30 days</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-ink/20">
              <div className="pr-0 sm:pr-8 pb-6 sm:pb-0">
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">Clarity</h3>
                <p className="text-sm font-sans text-charcoal/75 leading-relaxed">Decision map + assumption stress test</p>
              </div>
              <div className="px-0 sm:px-8 py-6 sm:py-0">
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">Options</h3>
                <p className="text-sm font-sans text-charcoal/75 leading-relaxed">Scenarios, trade-offs, and go/no-go paths</p>
              </div>
              <div className="pl-0 sm:pl-8 pt-6 sm:pt-0">
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">Confidence</h3>
                <p className="text-sm font-sans text-charcoal/75 leading-relaxed">Decision-ready outputs for boards and stakeholders</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-14">
        <div className="flex items-baseline justify-between mb-5 border-b border-ink/20 pb-3">
          <h2 className="text-3xl font-serif text-ink">Strategic Topics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEO_LANDING_PAGES.map((page) => (
            <Link key={page.slug} href={`/${page.slug}`} className="group bg-white border border-ink/15 p-5 hover:border-orange/70 transition-colors">
              <p className="text-[10px] font-sans font-bold uppercase tracking-[0.22em] text-orange mb-3">{page.eyebrow}</p>
              <h3 className="font-serif text-2xl text-charcoal mb-3 group-hover:text-primary transition-colors">{page.shortTitle}</h3>
              <p className="text-sm text-charcoal/60 leading-relaxed line-clamp-4">{page.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <div className="flex items-baseline justify-between mb-5 border-b border-ink/20 pb-3">
          <h2 className="text-3xl font-serif text-ink">Featured Releases</h2>
          <Link href="/work" className="text-sm font-sans font-medium text-primary hover:text-primary/80 flex items-center">
            View all <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-5 border-b border-ink/20 pb-3">
          <h2 className="text-3xl font-serif text-ink">Latest Updates</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';

const seoLinks = [
  { label: 'Doddy Samiaji', href: '/doddy-samiaji' },
  { label: 'Land Development Intelligence', href: '/land-development-intelligence' },
  { label: 'AI Master Planning', href: '/ai-master-planning' },
  { label: 'Real Estate AI', href: '/real-estate-ai' },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-ink/15 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4">
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <img
            src="/logo-kolabs.png"
            alt="Kolabs.Design logo"
            className="h-auto w-24 object-contain opacity-35 [filter:brightness(0)_saturate(100%)]"
          />
          <div className="flex flex-col items-center gap-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-charcoal/40">
              The AIM + HDA + Kolabs Collective
            </p>
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
              {seoLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-charcoal transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-xs text-charcoal/50">
              &copy; {new Date().getFullYear()} Kolabs.Design. Decision Intelligence Think Tank.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

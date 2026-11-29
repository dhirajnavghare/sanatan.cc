'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/app/lib/i18n/LanguageContext';

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const isHi = language === 'hi';
  const [activeHash, setActiveHash] = useState<string>('');

  useEffect(() => {
    const syncHash = () => {
      if (typeof window !== 'undefined') {
        setActiveHash(window.location.hash || '');
      }
    };

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', devanagari: 'मुखपृष्ठ', href: '/' },
    { name: 'Features', devanagari: 'विशेषताएं', href: '/#features' },
    { name: 'Screenshots', devanagari: 'स्क्रीनशॉट', href: '/#screenshots' },
    { name: 'About', devanagari: 'परिचय', href: '/about' },
    { name: 'Privacy', devanagari: 'गोपनीयता', href: '/privacy' },
    { name: 'Terms', devanagari: 'शर्तें', href: '/terms' },
    { name: 'Contact', devanagari: 'संपर्क', href: '/contact' },
  ];

  const isLinkActive = (href: string): boolean => {
    if (href.startsWith('/#')) {
      const targetHash = href.slice(1); // e.g. '#features'
      return pathname === '/' && activeHash === targetHash;
    }
    if (href === '/') {
      return pathname === '/' && activeHash !== '#features' && activeHash !== '#screenshots';
    }
    return pathname.startsWith(href);
  };

  const handleLinkClick = (href: string) => {
    if (href.startsWith('/#')) {
      setActiveHash(href.slice(1));
    } else {
      setActiveHash('');
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/90">
      {/* Android App Closed Testing Banner */}
      <div
        data-testid="navbar-android-banner"
        className="border-b border-amber-500/20 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 px-3 py-1.5 text-center text-white"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold">
          <span className="flex items-center gap-1.5">
            <span>🧪</span>
            <span>
              {isHi
                ? 'सनातन एंड्रॉइड ऐप अभी क्लोज्ड टेस्टिंग (Closed Testing) में है — टेस्टर बनकर सहयोग करें!'
                : 'Sanatan Android App is in Closed Testing — Join as a Tester & Contribute!'}
            </span>
          </span>
          <Link
            href="/#closed-testing"
            onClick={() => handleLinkClick('/#closed-testing')}
            className="hidden sm:inline-block rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition hover:bg-white/35"
          >
            {isHi ? 'टेस्टिंग से जुड़ें →' : 'Join Testing →'}
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => handleLinkClick('/')}
          className="group flex items-center gap-3"
        >
          <img
            src="/images/app-icon.png"
            alt="Sanatan App Icon"
            className="h-9 w-9 rounded-xl shadow-sm ring-1 ring-amber-400/40 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-serif text-lg font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              sanatan.cc
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-amber-700 dark:text-amber-400">
              {isHi ? 'सनातन पञ्चाङ्ग व दिनचर्या ऐप' : 'Vedic Panchang & Dinacharya App'}
            </span>
          </div>
        </Link>

        {/* Navigation Links (Desktop & Tablet) */}
        <nav
          className="hidden items-center gap-1 rounded-2xl border border-zinc-200/80 bg-zinc-100/80 p-1 backdrop-blur-md lg:flex dark:border-zinc-800 dark:bg-zinc-900/80"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href);
            const displayName = isHi ? link.devanagari : link.name;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/25'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {displayName}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/#closed-testing"
            onClick={() => handleLinkClick('/#closed-testing')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500"
          >
            <span>🧪</span>
            <span>{isHi ? 'क्लोज्ड टेस्टिंग' : 'Join Closed Testing'}</span>
          </Link>

          {/* Language Toggle */}
          <button
            type="button"
            data-testid="header-lang-btn"
            onClick={() => setLanguage(isHi ? 'en' : 'hi')}
            className="flex h-8 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2.5 text-xs font-bold text-zinc-700 shadow-xs transition hover:border-amber-300 hover:bg-amber-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-amber-500/40"
            title={isHi ? 'Switch to English' : 'हिन्दी में देखें'}
          >
            <span>{isHi ? 'EN' : 'हिन्दी'}</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Bar */}
      <div className="flex items-center justify-start sm:justify-center gap-4 overflow-x-auto border-t border-zinc-100 px-4 py-2 lg:hidden dark:border-zinc-800/60">
        {navLinks.map((link) => {
          const isActive = isLinkActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => handleLinkClick(link.href)}
              aria-current={isActive ? 'page' : undefined}
              className={`whitespace-nowrap rounded-lg px-2 py-1 text-xs font-semibold transition ${
                isActive
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {isHi ? link.devanagari : link.name}
            </Link>
          );
        })}
      </div>
    </header>
  );
}

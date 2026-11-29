'use client';

import Link from 'next/link';
import { useLanguage } from '@/app/lib/i18n/LanguageContext';

export default function Footer() {
  const { language } = useLanguage();
  const isHi = language === 'hi';

  return (
    <footer className="border-t border-zinc-200/80 bg-white/70 py-10 text-xs text-zinc-600 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/70 dark:text-zinc-400">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand & Description */}
          <div className="col-span-2 space-y-3 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <img
                src="/images/app-icon.png"
                alt="Sanatan App"
                className="h-7 w-7 rounded-lg shadow-xs"
              />
              <span className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100">
                sanatan.cc
              </span>
            </Link>
            <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {isHi
                ? 'सनातन धर्म, उच्च परिशुद्धता गणितीय ज्योतिष एवं १००% ऑफ़लाइन वैदिक पञ्चाङ्ग मोबाइल ऐप का आधिकारिक पोर्टल।'
                : 'Official portal for the Sanatan 100% offline Vedic Panchang, Dinacharya, and Shubh Muhurta mobile application.'}
            </p>
            <div className="text-[11px] text-zinc-400">
              {isHi ? 'CC0 1.0 सार्वभौमिक • शून्य ट्रैकर' : 'CC0 1.0 Universal • Zero trackers'}
            </div>
          </div>

          {/* Mobile App Showcase */}
          <div className="space-y-2.5">
            <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
              {isHi ? 'मोबाइल ऐप' : 'Mobile App'}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/#features"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'मुख्य विशेषताएं' : 'App Features'}
                </Link>
              </li>
              <li>
                <Link
                  href="/#screenshots"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'ऐप स्क्रीनशॉट' : 'Screenshots'}
                </Link>
              </li>
              <li>
                <Link
                  href="/#precision"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'खगोलीय परिशुद्धता' : 'Astronomical Precision'}
                </Link>
              </li>
              <li>
                <Link
                  href="/#closed-testing"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  <span>🧪</span>
                  <span>{isHi ? 'क्लोज्ड टेस्टिंग से जुड़ें' : 'Join Closed Testing'}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Organization & Legal */}
          <div className="space-y-2.5">
            <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
              {isHi ? 'संस्था व नीति' : 'Organization & Legal'}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'परिचय' : 'About Sanatan'}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'सेवा की शर्तें' : 'Terms of Service'}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'सम्पर्क एवं सहायता' : 'Contact & Support'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Open Source & Standards */}
          <div className="space-y-2.5">
            <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
              {isHi ? 'खुला स्रोत' : 'Open Source'}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="https://github.com/dhirajnavghare/sanatan.cc.react.native"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'मोबाइल ऐप गिटहब ↗' : 'Mobile App Repo ↗'}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/dhirajnavghare/sanatan.cc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  {isHi ? 'वेबसाइट गिटहब ↗' : 'Website Repo ↗'}
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] transition hover:text-amber-600 dark:hover:text-amber-400"
                >
                  /sitemap.xml
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-zinc-200/60 pt-6 text-[11px] text-zinc-500 sm:flex-row dark:border-zinc-800/60 dark:text-zinc-400">
          <div>
            {isHi
              ? '© 2026 sanatan.cc • वैदिक धरोहर के संरक्षण हेतु खुला स्रोत।'
              : '© 2026 sanatan.cc • Open source for Vedic preservation.'}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:mail@sanatan.cc?subject=Sanatan.cc%20Inquiry"
              className="hover:text-amber-600 dark:hover:text-amber-400"
            >
              {isHi ? 'सम्पर्क:' : 'Contact:'} mail@sanatan.cc
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

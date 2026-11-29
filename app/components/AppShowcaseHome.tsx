'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/app/lib/i18n/LanguageContext';

interface ScreenshotItem {
  id: string;
  src: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

const APP_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'dinacharya',
    src: '/images/screenshots/IMG_9492.jpeg',
    titleEn: 'Dinacharya & Daily Panchang',
    titleHi: 'दिनचर्या व दैनिक पञ्चाङ्ग',
    descEn:
      'Live Cosmic Compass, daily Sadhana checklist, Vedic Sankalpa, and daily Gochara Rashifal with 1-tap WhatsApp sharing.',
    descHi:
      'लाइव कॉस्मिक कम्पास, दैनिक साधना चेकलिस्ट, वैदिक सङ्कल्प और दैनिक गोचर राशिफल — WhatsApp शेयर कार्ड के साथ।',
  },
  {
    id: 'planner',
    src: '/images/screenshots/IMG_9493.jpeg',
    titleEn: '24-Hour Hindu Day Planner',
    titleHi: '२४-घंटे हिन्दू दिन योजना',
    descEn:
      'Schedule your daily spiritual and personal tasks aligned with Brahma Muhurta, Abhijit Muhurta, and Choghadiya windows.',
    descHi:
      'ब्रह्म मुहूर्त, अभिजित मुहूर्त और शुभ चौघड़िया के अनुसार अपने पूरे दिन के कार्यों का शास्त्रीय नियोजन करें।',
  },
  {
    id: 'masik',
    src: '/images/screenshots/IMG_9494.jpeg',
    titleEn: 'Masik Monthly Grid',
    titleHi: 'मासिक वैदिक कैलेंडर',
    descEn:
      'Full month view with Vikram Samvat, Lunar Masa, Tithis, and clear icons for Ekadashi, Purnima, Amavasya, and Pradosh.',
    descHi:
      'विक्रम संवत्, चान्द्र मास, तिथियों तथा एकादशी, पूर्णिमा, अमावस्या और प्रदोष चिह्नों के साथ संपूर्ण मासिक पञ्चाङ्ग।',
  },
  {
    id: 'muhurta',
    src: '/images/screenshots/IMG_9495.jpeg',
    titleEn: 'Shubh Muhurta Finder',
    titleHi: 'शुभ मुहूर्त शोधक',
    descEn:
      'Discover auspicious timings across 8 classical categories including Griha Pravesh, Vivaha, Vehicle Purchase, and Business.',
    descHi:
      'गृह प्रवेश, विवाह, वाहन क्रय और व्यापार आरम्भ सहित ८ प्रमुख श्रेणियों के लिए शास्त्रसम्मत शुभ मुहूर्त खोजें।',
  },
  {
    id: 'festivals',
    src: '/images/screenshots/IMG_9496.jpeg',
    titleEn: 'Festivals, Vrats & Parana',
    titleHi: 'पर्व, व्रत व पारण समय',
    descEn:
      'Complete multi-year catalog of Hindu festivals and Vrats with exact Puja Muhurta, Ekadashi Parana windows, and Kathas.',
    descHi:
      'सटीक पूजा मुहूर्त, एकादशी पारण समय और व्रत कथाओं के साथ वर्षभर के प्रमुख पर्व एवं व्रतों की संपूर्ण सूची।',
  },
  {
    id: 'prayers',
    src: '/images/screenshots/IMG_9497.jpeg',
    titleEn: 'Prayers & 108 Japa Mala',
    titleHi: 'स्तोत्र, चालीसा व १०८ जप माला',
    descEn:
      'Read Hanuman Chalisa, Shiv Tandava Stotram, and Suktas with interactive 108-bead Japa counter, temple bell, and Shankh Naad.',
    descHi:
      'हनुमान चालीसा, शिव ताण्डव स्तोत्रम् एवं सूक्तों का पाठ — १०८ मनके की जप माला, मन्दिर घंटी और शंख नाद के साथ।',
  },
  {
    id: 'settings',
    src: '/images/screenshots/IMG_9499.jpeg',
    titleEn: 'Offline Meridian & Alerts',
    titleHi: 'ऑफ़लाइन सेटिंग्स व अलर्ट',
    descEn:
      'Choose Purnimanta or Amanta calendar, customize your city/meridian, and enable offline Muhurta and Rahu Kaal reminders.',
    descHi:
      'पूर्णिमान्त या अमान्त पद्धति चुनें, अपना नगर/देशान्तर सेट करें और ऑफ़लाइन मुहूर्त व राहु काल अलर्ट चालू करें।',
  },
];

export default function AppShowcaseHome() {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const activeShot = APP_SCREENSHOTS[activeShotIndex];

  // Closed Testing Contribution Form State
  const [testerName, setTesterName] = useState('');
  const [testerEmail, setTesterEmail] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');

  const handleJoinClosedTesting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testerEmail.trim() || !testerEmail.includes('@')) {
      setSubmitState('error');
      setSubmitFeedback(
        isHi
          ? 'कृपया एक मान्य Google Play Gmail पता दर्ज करें।'
          : 'Please enter a valid Google Play Gmail address.'
      );
      return;
    }

    setSubmitState('submitting');
    setSubmitFeedback('');

    try {
      const res = await fetch('https://dhirajnavghare.com/api/v1/public/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-project-key': 'pk_live_7z3v2fjl8iwpxtn2',
        },
        body: JSON.stringify({
          rating: 5,
          category: 'general',
          message: `Closed Testing Request from Website (sanatan.cc)\nGoogle Play Email: ${testerEmail.trim()}\nName: ${testerName.trim() || 'Tester'}`,
          user_name: testerName.trim() || 'Closed Tester',
          user_email: testerEmail.trim(),
          page_url: typeof window !== 'undefined' ? window.location.href : 'https://sanatan.cc/#closed-testing',
        }),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setSubmitState('success');
      setSubmitFeedback(
        isHi
          ? 'धन्यवाद! आपका अनुरोध प्राप्त हो गया है। शीघ्र ही आपको Google Play टेस्टर आमंत्रण भेजा जाएगा।'
          : 'Thank you! Your request has been received. You will be added to Google Play Closed Testing shortly.'
      );
      setTesterName('');
      setTesterEmail('');
    } catch {
      setSubmitState('error');
      setSubmitFeedback(
        isHi
          ? 'सीधे सबमिट करने में त्रुटि हुई — कृपया नीचे दिए "ईमेल द्वारा भेजें" बटन का उपयोग करें।'
          : 'Could not submit online — please use the direct Email button below to send your Gmail address.'
      );
    }
  };

  const features = [
    {
      icon: '☀️',
      titleEn: 'Drik Panchang & Dinacharya',
      titleHi: 'शुद्ध दृक् पञ्चाङ्ग व दिनचर्या',
      descEn:
        'Millisecond-accurate Tithi, Nakshatra, Yoga, Karana, Vara, Sunrise/Sunset, and live Choghadiya for any city on Earth.',
      descHi:
        'पृथ्वी के किसी भी स्थान के लिए सटीक तिथि, नक्षत्र, योग, करण, सूर्योदय-सूर्यास्त और लाइव चौघड़िया।',
    },
    {
      icon: '✨',
      titleEn: '8-Category Muhurta Finder',
      titleHi: '८-श्रेणी शुभ मुहूर्त शोधक',
      descEn:
        'Evaluates Bhadra, Rikta Tithi, Panchaka, and Siddhi Yogas across 30–90 days in under 5ms, completely offline.',
      descHi:
        'भद्रा, रिक्ता तिथि, पञ्चक और सिद्धि योगों का विश्लेषण कर ५ मिलीसेकंड से भी कम समय में शुभ मुहूर्त खोजें।',
    },
    {
      icon: '🪐',
      titleEn: 'Vedic Rashifal & WhatsApp Cards',
      titleHi: 'वैदिक राशिफल व WhatsApp कार्ड',
      descEn:
        'Daily Moon-transit guidance, lucky attributes, Satvik remedies, and 1-tap high-resolution PNG card sharing.',
      descHi:
        'चन्द्र गोचर आधारित दैनिक फल, शुभ रंग-अंक, सात्विक उपाय और १-क्लिक में उच्च-गुणवत्ता वाला इमेज कार्ड शेयर करें।',
    },
    {
      icon: '📿',
      titleEn: 'Prayers, Bell & 108 Japa Mala',
      titleHi: 'स्तोत्र पाठ, घंटी व १०८ जप माला',
      descEn:
        'Authentic Devanagari & English scriptures with tactile haptic Japa beads, Mandir Brass Bell, and Shankh Naad audio.',
      descHi:
        'देवनागरी व अंग्रेज़ी में प्रामाणिक स्तोत्र, हैप्टिक जप माला काउंटर, मन्दिर घंटी नाद और पवित्र शंख नाद।',
    },
    {
      icon: '🪔',
      titleEn: 'Festivals, Vrats & Temples',
      titleHi: 'पर्व-व्रत पञ्चिका व तीर्थ दर्शन',
      descEn:
        'Comprehensive festivals timeline, Ekadashi Parana timings, Vrat Kathas, Jyotirlingas, Shakti Peethas, and Deities.',
      descHi:
        'एकादशी पारण समय, व्रत कथाएं, १२ ज्योतिर्लिंग, शक्तिपीठ और प्रमुख देवी-देवताओं का प्रामाणिक विवरण।',
    },
    {
      icon: '🛡️',
      titleEn: '100% Offline & Zero Trackers',
      titleHi: '१००% ऑफ़लाइन व पूर्ण गोपनीयता',
      descEn:
        'No ads, no analytics, no accounts, and no internet required. All astronomical math runs locally on your device.',
      descHi:
        'कोई विज्ञापन नहीं, कोई ट्रैकिंग नहीं, कोई लॉगिन नहीं। समस्त खगोलीय गणना आपके फोन में ही ऑफ़लाइन होती है।',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* ========================================================= */}
      {/* 1. HERO SECTION                                           */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden border-b border-zinc-200/70 bg-gradient-to-b from-amber-50/70 via-white to-white pt-10 pb-14 dark:border-zinc-800/70 dark:from-amber-950/20 dark:via-zinc-950 dark:to-zinc-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {isHi
                    ? 'Google Play पर शीघ्र लॉन्च हो रहा है • क्लोज्ड टेस्टिंग में'
                    : 'Launching Soon on Google Play • In Final Closed Testing'}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="/images/app-icon.png"
                  alt="Sanatan App Icon"
                  className="h-16 w-16 rounded-2xl shadow-md ring-1 ring-amber-400/40 sm:h-20 sm:w-20"
                />
                <div>
                  <h1 className="font-serif text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
                    {isHi ? 'सनातन (Sanatan)' : 'Sanatan — Vedic Panchang'}
                  </h1>
                  <p className="mt-1 text-sm font-semibold text-amber-700 dark:text-amber-400">
                    {isHi
                      ? 'प्रामाणिक वैदिक दिनचर्या, पञ्चाङ्ग एवं शुभ मुहूर्त ऐप'
                      : 'Authentic Dinacharya, Drik Panchang & Shubh Muhurta App'}
                  </p>
                </div>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {isHi
                  ? 'हर सनातनी के लिए एक पूर्णतः ऑफ़लाइन, विज्ञापन-मुक्त और वैज्ञानिक रूप से शुद्ध वैदिक साथी। पञ्चाङ्ग, २४-घंटे दिनचर्या प्लानर, शुभ मुहूर्त, व्रत-त्योहार, राशिफल और १०८ जप माला — सब कुछ एक ही ऐप में।'
                  : 'Your 100% offline, ad-free, and astronomically calibrated Vedic companion. Built from classical Surya Siddhanta & Drik Ganita principles for daily Panchang, Dinacharya planning, Muhurta discovery, Festivals, Rashifal, and Japa.'}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#closed-testing"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500"
                >
                  <span className="text-lg">🧪</span>
                  <span>
                    {isHi
                      ? 'क्लोज्ड टेस्टिंग में सहयोग करें'
                      : 'Join Closed Testing'}
                  </span>
                </a>

                <a
                  href="#screenshots"
                  className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-5 py-3.5 text-sm font-semibold text-zinc-800 shadow-xs transition hover:border-amber-400 hover:bg-amber-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <span>📱</span>
                  <span>{isHi ? 'ऐप स्क्रीनशॉट देखें' : 'Preview App Screens'}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span>✓ {isHi ? '१००% ऑफ़लाइन कार्यक्षमता' : '100% Offline Engine'}</span>
                <span>✓ {isHi ? 'शून्य विज्ञापन व शून्य ट्रैकर' : 'Zero Ads & Zero Trackers'}</span>
                <span>✓ {isHi ? 'हिन्दी व अंग्रेज़ी (द्विभाषी)' : 'Hindi & English'}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-amber-200/70 bg-white p-2 shadow-xl dark:border-amber-900/40 dark:bg-zinc-900">
                <img
                  src="/images/feature-graphic.png"
                  alt="Sanatan Mobile App Feature Graphic"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. INTERACTIVE APP SCREENSHOTS SHOWCASE                   */}
      {/* ========================================================= */}
      <section id="screenshots" className="mx-auto max-w-5xl px-4 sm:px-6 scroll-mt-24">
        <div className="text-center space-y-2 mb-8">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            {isHi ? 'मोबाइल ऐप पूर्वावलोकन' : 'APP PREVIEW'}
          </span>
          <h2 className="font-serif text-2xl font-extrabold text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {isHi ? 'सनातन ऐप के अंदर की झलक' : 'Inside the Sanatan Mobile App'}
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {isHi
              ? 'सरल, आधुनिक और सहज इंटरफ़ेस — ताकि हर व्यक्ति बिना किसी कठिनाई के वैदिक दिनचर्या और पञ्चाङ्ग का उपयोग कर सके।'
              : 'Clean, intuitive, and distraction-free interface designed so anyone can use authentic Vedic tools effortlessly.'}
          </p>
        </div>

        {/* Screen Selector Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {APP_SCREENSHOTS.map((shot, idx) => {
            const isSelected = idx === activeShotIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveShotIndex(idx)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isSelected
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'border border-zinc-200 bg-white text-zinc-700 hover:border-amber-300 hover:bg-amber-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {isHi ? shot.titleHi : shot.titleEn}
              </button>
            );
          })}
        </div>

        {/* Active Screenshot Spotlight + Strip */}
        <div className="grid items-center gap-8 rounded-3xl border border-zinc-200/80 bg-zinc-50/80 p-6 sm:p-8 md:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="flex justify-center md:col-span-5">
            <div className="relative w-64 overflow-hidden rounded-[2.2rem] border-8 border-zinc-900 bg-zinc-900 shadow-2xl">
              <img
                src={activeShot.src}
                alt={isHi ? activeShot.titleHi : activeShot.titleEn}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-lg bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-400">
              <span>
                {activeShotIndex + 1} / {APP_SCREENSHOTS.length}
              </span>
              <span>•</span>
              <span>{isHi ? 'लाइव ऐप स्क्रीन' : 'Live App Screen'}</span>
            </div>

            <h3 className="font-serif text-2xl font-extrabold text-zinc-900 dark:text-zinc-50">
              {isHi ? activeShot.titleHi : activeShot.titleEn}
            </h3>

            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {isHi ? activeShot.descHi : activeShot.descEn}
            </p>

            {/* Thumbnail Strip */}
            <div className="pt-2">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {isHi ? 'अन्य स्क्रीन देखें:' : 'Browse all screens:'}
              </p>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {APP_SCREENSHOTS.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveShotIndex(idx)}
                    className={`shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      idx === activeShotIndex
                        ? 'border-amber-500 ring-2 ring-amber-500/30'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.titleEn}
                      className="h-20 w-11 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. CORE APP FEATURES GRID                                 */}
      {/* ========================================================= */}
      <section id="features" className="mx-auto max-w-5xl px-4 sm:px-6 scroll-mt-24">
        <div className="text-center space-y-2 mb-8">
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
            {isHi ? 'सम्पूर्ण वैदिक सुविधाएं' : 'ALL-IN-ONE COMPANION'}
          </span>
          <h2 className="font-serif text-2xl font-extrabold text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {isHi ? 'ऐप में क्या-क्या उपलब्ध है?' : 'Everything Included in the App'}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat) => (
            <div
              key={feat.titleEn}
              className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition hover:border-amber-300 dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-2xl dark:bg-amber-950/40">
                {feat.icon}
              </div>
              <h3 className="font-serif text-base font-bold text-zinc-900 dark:text-zinc-100">
                {isHi ? feat.titleHi : feat.titleEn}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {isHi ? feat.descHi : feat.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. JOIN CLOSED TESTING & CONTRIBUTE                       */}
      {/* ========================================================= */}
      <section id="closed-testing" className="mx-auto max-w-5xl px-4 sm:px-6 scroll-mt-24">
        <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/50 p-6 shadow-sm sm:p-10 dark:border-emerald-900/40 dark:from-emerald-950/20 dark:via-zinc-900 dark:to-zinc-900">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <span>🧪</span>
                <span>{isHi ? 'क्लोज्ड टेस्टिंग आमंत्रण' : 'CLOSED TESTING INVITATION'}</span>
              </div>

              <h2 className="font-serif text-2xl font-extrabold text-zinc-900 sm:text-3xl dark:text-zinc-50">
                {isHi
                  ? 'टेस्टर बनकर सनातन ऐप लॉन्च में सहयोग करें'
                  : 'Help Launch Sanatan — Join Closed Testing'}
              </h2>

              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {isHi
                  ? 'Google Play नीति के अनुसार सार्वजनिक लॉन्च से पहले ऐप का क्लोज्ड टेस्टिंग चरण आवश्यक है। इस दौरान सामान्य Play Store लिंक काम नहीं करेगा — आप अपना Gmail पता साझा कर सीधे टेस्टर के रूप में ऐप इंस्टॉल कर सकते हैं।'
                  : 'Sanatan is currently in Google Play Closed Testing prior to public launch. While in review, the public Play Store link is not active yet — submit your Google Play Gmail below to receive tester access and help verify the app!'}
              </p>

              <ol className="space-y-2.5 pt-2 text-xs text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                    1
                  </span>
                  <span>
                    {isHi
                      ? 'अपना वह Gmail पता भेजें जिससे आप फोन में Google Play Store उपयोग करते हैं।'
                      : 'Submit the Gmail address you use with Google Play Store on your Android device.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                    2
                  </span>
                  <span>
                    {isHi
                      ? 'स्वीकृति के बाद आपको टेस्टर ऑप्ट-इन लिंक मिलेगा जिससे ऐप Play Store से इंस्टॉल हो जाएगा।'
                      : 'Once added, you will receive the official Google Play opt-in link to install the app directly.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                    3
                  </span>
                  <span>
                    {isHi
                      ? 'ऐप का उपयोग करें और प्रोजेक्ट टैब या ईमेल से अपना फ़ीडबैक साझा करें।'
                      : 'Use the app for a few days and share feedback or bug reports right from the in-app Project tab.'}
                  </span>
                </li>
              </ol>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleJoinClosedTesting}
                className="space-y-4 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
              >
                <h3 className="font-serif text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {isHi ? 'क्लोज्ड टेस्टर एक्सेस अनुरोध' : 'Request Closed Tester Access'}
                </h3>

                <div className="space-y-1.5">
                  <label
                    htmlFor="tester-name"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    {isHi ? 'आपका नाम (वैकल्पिक)' : 'Your Name (Optional)'}
                  </label>
                  <input
                    id="tester-name"
                    type="text"
                    value={testerName}
                    onChange={(e) => setTesterName(e.target.value)}
                    placeholder={isHi ? 'जैसे: आदित्य शर्मा' : 'e.g. Aditya Sharma'}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="tester-email"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    {isHi ? 'Google Play Gmail पता *' : 'Google Play Gmail Address *'}
                  </label>
                  <input
                    id="tester-email"
                    type="email"
                    required
                    value={testerEmail}
                    onChange={(e) => setTesterEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                {submitFeedback && (
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                      submitState === 'success'
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                    }`}
                  >
                    {submitFeedback}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="flex-1 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-60"
                  >
                    {submitState === 'submitting'
                      ? isHi
                        ? 'भेजा जा रहा है...'
                        : 'Submitting...'
                      : isHi
                      ? 'टेस्टर आमंत्रण का अनुरोध करें'
                      : 'Request Tester Access'}
                  </button>

                  <a
                    href="mailto:mail@sanatan.cc?subject=Join%20Sanatan%20App%20Closed%20Testing&body=Hi%2C%20I%20would%20like%20to%20join%20the%20Sanatan%20Android%20App%20closed%20testing.%20My%20Google%20Play%20Gmail%20is%3A%20"
                    className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {isHi ? 'ईमेल से भेजें ↗' : 'Via Email ↗'}
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. ASTRONOMICAL PRECISION & PRIVACY                       */}
      {/* ========================================================= */}
      <section id="precision" className="mx-auto max-w-5xl px-4 sm:px-6 scroll-mt-24">
        <div className="rounded-3xl border border-zinc-200/80 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {isHi ? 'खगोलीय गणित' : 'Astronomical Engine'}
              </div>
              <h3 className="font-serif text-lg font-bold">
                {isHi ? 'IAU एवं JPL मानक आधारित' : 'IAU & JPL Calibrated'}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-300">
                {isHi
                  ? 'VSOP87 सूर्य व ELP-2000 चन्द्र मॉडल तथा शुद्ध लाहिड़ी चित्रापक्ष अयनांश पर आधारित — बिना किसी स्थूल सारणी या अनुमान के।'
                  : 'Built on VSOP87 solar and ELP-2000 lunar ephemeris with true Lahiri Chitrapaksha Ayanamsa — zero tabular approximation.'}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {isHi ? 'पूर्ण गोपनीयता' : 'Privacy First'}
              </div>
              <h3 className="font-serif text-lg font-bold">
                {isHi ? 'कोई डेटा संग्रहण नहीं' : 'Zero Data Collection'}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-300">
                {isHi
                  ? 'आपका स्थान, गोत्र, राशि और दिनचर्या कार्य केवल आपके फोन में सुरक्षित रहते हैं। कोई सर्वर या एनालिटिक्स डेटा नहीं भेजता।'
                  : 'Your location, Sankalpa details, Rashi, and Day Planner tasks stay strictly on your device. Read our Privacy Policy for details.'}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {isHi ? 'लॉन्च स्थिति' : 'Release Status'}
              </div>
              <h3 className="font-serif text-lg font-bold">
                {isHi ? 'Google Play पर शीघ्र उपलब्ध' : 'Approaching Public Launch'}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-300">
                {isHi
                  ? 'ऐप वर्तमान में Google Play के अंतिम क्लोज्ड टेस्टिंग चरण में है और स्वीकृति के तुरंत बाद सभी के लिए निःशुल्क उपलब्ध होगा।'
                  : 'Currently completing Google Play closed testing review and will launch publicly soon — completely free and open source.'}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex flex-wrap gap-4 text-xs">
              <Link href="/privacy" className="text-zinc-300 underline hover:text-white">
                {isHi ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}
              </Link>
              <Link href="/about" className="text-zinc-300 underline hover:text-white">
                {isHi ? 'हमारे बारे में (About)' : 'About Sanatan'}
              </Link>
              <Link href="/contact" className="text-zinc-300 underline hover:text-white">
                {isHi ? 'सम्पर्क करें (Contact)' : 'Contact Support'}
              </Link>
            </div>

            <a
              href="#closed-testing"
              className="rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
            >
              {isHi ? 'क्लोज्ड टेस्टिंग से जुड़ें ↑' : 'Join Closed Testing ↑'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

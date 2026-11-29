import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function generateMarkdownForPath(pathname: string): string {
  if (pathname === '/' || pathname === '') {
    return `# sanatan.cc — Sanatan Vedic Panchang, Dinacharya & Muhurta App

> Official website for the Sanatan 100% offline mobile application (launching soon on Google Play Store).

## Mobile Application Features (Android & iOS)

- **Download URL (Google Play):** https://play.google.com/store/apps/details?id=cc.sanatan.app
- **100% Offline & Privacy-First:** Zero ads, zero trackers, zero account requirements.
- **Core Capabilities:**
  - **Drik Panchang & Dinacharya:** Real-time Tithi, Nakshatra, Yoga, Karana, Vara, Sunrise/Sunset, and Live Choghadiya.
  - **24-Hour Hindu Day Planner:** Schedule tasks aligned with Brahma Muhurta, Abhijit Muhurta, and auspicious periods.
  - **Masik Monthly Grid:** Full monthly Vedic calendar with Ekadashi, Purnima, Amavasya, and Pradosh indicators.
  - **Shubh Muhurta Finder:** 8 classical categories across 30–90 days.
  - **Festivals, Vrats & Parana:** 500+ festivals and Vrat Parana windows.
  - **Prayers & 108 Japa Mala:** Stotras, Chalisas, haptic Japa beads, Temple Bell, and Shankh Naad.
  - **Daily Vedic Rashifal:** Moon-transit guidance with 1-tap WhatsApp image card sharing.

## Documentation & Legal

- **About:** https://sanatan.cc/about
- **Privacy Policy:** https://sanatan.cc/privacy
- **Terms of Service:** https://sanatan.cc/terms
- **Contact:** https://sanatan.cc/contact (mail@sanatan.cc)
- **App Repository:** https://github.com/dhirajnavghare/sanatan.cc.react.native
- **Website Repository:** https://github.com/dhirajnavghare/sanatan.cc
`;
  }

  if (pathname === '/about') {
    return `# About sanatan.cc

- **Mission:** Preserving Hindu Dharma spiritual texts and providing 100% offline, mathematical Vedic astronomy tools via the Sanatan mobile application.
- **Mathematical Ephemeris:** VSOP87 planetary theory, Chapront ELP-2000 lunar theory, and Lahiri Chitrapaksha Ayanamsa.
- **Privacy Architecture:** Zero telemetry, zero analytics, strictly on-device local storage.
- **License:** Open-source CC0 1.0 Universal Public Domain.
`;
  }

  if (pathname === '/contact') {
    return `# Contact sanatan.cc

- **Official Inquiries:** mail@sanatan.cc
- **GitHub Issues:** https://github.com/dhirajnavghare/sanatan.cc.react.native/issues
`;
  }

  if (pathname === '/terms') {
    return `# Terms of Service — sanatan.cc

1. **Open Source:** Dedicated under the CC0 1.0 Universal Public Domain Dedication.
2. **Educational & Spiritual Use:** Ephemeris outputs are computed from mathematical models for research, spiritual, and educational purposes.
`;
  }

  if (pathname === '/privacy') {
    return `# Privacy Policy — sanatan.cc

1. **Zero Tracking:** No cookies, no profiling scripts, no analytics tracking.
2. **On-Device Storage:** All user preferences and coordinates remain strictly on the user's device.
`;
  }

  return `# sanatan.cc

Please visit https://sanatan.cc/ for information about the Sanatan Vedic Panchang mobile application.
`;
}

export function proxy(request: NextRequest) {
  const accept = request.headers.get('accept') || '';
  const pathname = request.nextUrl.pathname;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  if (accept.includes('text/markdown')) {
    const md = generateMarkdownForPath(pathname);
    return new Response(md, {
      status: 200,
      headers: {
        'content-type': 'text/markdown; charset=utf-8',
        'vary': 'Accept',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};

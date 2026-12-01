'use client';

// Cookie consent for Google Analytics (UK PECR: analytics cookies need opt-in).
// Nothing from Google Analytics loads until the visitor clicks Accept. The choice is
// stored in localStorage; "Cookie settings" (footer, privacy page) reopens the banner.
// GA4 is gated on NEXT_PUBLIC_GA_ID (inlined at build): unset = no banner, no GA.

import { useEffect, useState } from 'react';
import Link from 'next/link';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = 'bw-cookie-consent'; // 'granted' | 'denied'
export const OPEN_EVENT = 'bw:cookie-settings';

function readChoice() {
  try { return window.localStorage.getItem(KEY); } catch { return null; }
}
function saveChoice(v) {
  try { window.localStorage.setItem(KEY, v); } catch { /* private mode: ask again next visit */ }
}

function loadAnalytics() {
  if (!GA_ID || window.__bwGaLoaded) return;
  window.__bwGaLoaded = true;
  window[`ga-disable-${GA_ID}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  // Conversion clicks (phone, booking), as before.
  document.addEventListener('click', (e) => {
    if (window[`ga-disable-${GA_ID}`]) return;
    const a = e.target.closest && e.target.closest('a[href]');
    const h = a && a.getAttribute('href');
    if (!h) return;
    if (h.indexOf('tel:') === 0) window.gtag('event', 'phone_call_click', { link_url: h });
    else if (h.indexOf('cal.com') !== -1) window.gtag('event', 'booking_click', { link_url: h });
  });
}

// Withdrawing consent: stop sending and remove the GA cookies already set.
function stopAnalytics() {
  if (GA_ID) window[`ga-disable-${GA_ID}`] = true;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').map((c) => c.split('=')[0].trim())
    .filter((n) => n === '_ga' || n.startsWith('_ga_') || n === '_gid')
    .forEach((n) => domains.forEach((d) => {
      document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }));
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return undefined;
    const choice = readChoice();
    if (choice === 'granted') loadAnalytics();
    else if (choice !== 'denied') setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!GA_ID || !open) return null;

  const choose = (v) => {
    saveChoice(v);
    if (v === 'granted') loadAnalytics(); else stopAnalytics();
    setOpen(false);
  };

  return (
    <div className="cookie-banner" role="region" aria-label="Cookie choice">
      <p>
        I&rsquo;d like to use Google Analytics cookies to see how people use this website. They are
        only set if you accept. <Link href="/privacy/">Privacy notice</Link>
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-ghost" onClick={() => choose('denied')}>Reject</button>
        <button type="button" className="btn btn-dark" onClick={() => choose('granted')}>Accept</button>
      </div>
    </div>
  );
}

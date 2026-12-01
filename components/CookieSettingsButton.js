'use client';

import { OPEN_EVENT } from './CookieConsent';

// Reopens the cookie banner so a visitor can change or withdraw their choice.
export default function CookieSettingsButton({ children = 'Cookie settings', className = 'link-button' }) {
  if (!process.env.NEXT_PUBLIC_GA_ID) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {children}
    </button>
  );
}

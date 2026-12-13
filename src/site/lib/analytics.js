// Google Analytics loads only after the visitor agrees (UK privacy rules).
export const GA_ID = 'G-WXEL33BCF6';
const KEY = 'analytics-consent';

export const getConsent = () => {
  try { return window.localStorage.getItem(KEY); } catch { return null; }
};

export function setConsent(value) {
  try { window.localStorage.setItem(KEY, value); } catch { /* private mode */ }
  if (value === 'yes') loadAnalytics();
}

let loaded = false;
export function loadAnalytics() {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

import { useEffect, useState } from 'react';
import { getConsent, loadAnalytics, setConsent } from '../lib/analytics';

export default function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const c = getConsent();
    if (c === 'yes') loadAnalytics();
    else if (c == null) setShow(true);
  }, []);
  if (!show) return null;
  const choose = (v) => { setConsent(v); setShow(false); };
  return (
    <div className="cookie" role="region" aria-label="Cookie choice">
      <p>May I use Google Analytics cookies to count visits? Nothing else is tracked.</p>
      <div>
        <button type="button" className="btn btn-secondary" onClick={() => choose('no')}>No thanks</button>
        <button type="button" className="btn btn-primary" onClick={() => choose('yes')}>Accept</button>
      </div>
    </div>
  );
}

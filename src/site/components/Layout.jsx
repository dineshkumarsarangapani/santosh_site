import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { startLook } from '../lib/look';
import Nav from './Nav';
import Footer from './Footer';
import ScrollToHash from './ScrollToHash';
import Seo from './Seo';
import CookieNotice from './CookieNotice';

export default function Layout() {
  useEffect(() => startLook(), []);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToHash />
      <Seo />
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CookieNotice />
    </>
  );
}

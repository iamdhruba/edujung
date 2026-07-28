import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

const navLinks = [
  { to: '/home', label: 'HOME' },
  { to: '/about', label: 'ABOUT' },
  { to: '/universities', label: 'UNIVERSITIES' },
  { to: '/services', label: 'SERVICES' },
  { to: '/team', label: 'TEAM' },
  { to: '/contact', label: 'CONTACT US' },
];

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const { settings } = useSettings();
  const phone = settings?.phone || '+977-XXXXXXXXXX';
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <div className="container-brand flex h-20 items-center justify-between">
        <Link
          to="/home"
          className="flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
        >
          <img
            src={settings?.logo || '/logo.png'}
            alt={settings?.siteName || 'EduJung Co. Ltd.'}
            className="h-12 w-auto"
          />
          <span className="hidden text-lg font-bold text-green-900 xl:block">
            {settings?.siteName || 'EduJung Co. Ltd.'}
          </span>
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-semibold uppercase tracking-wide transition hover:text-green-600 ${
                pathname === link.to ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={phoneHref}
          aria-label={`Call ${phone}`}
          className="hidden shrink-0 items-center gap-2 bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 lg:inline-flex"
        >
          <PhoneIcon />
          <span>{phone}</span>
        </a>

        <Link
          to={isAuthenticated ? '/admin' : '/admin/login'}
          className="hidden shrink-0 border-2 border-green-600 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-green-700 transition hover:bg-green-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 lg:inline-flex"
        >
          {isAuthenticated ? 'Dashboard' : 'Admin Login'}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="border border-gray-200 p-2 text-green-900 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            {open ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-100 bg-white shadow-lg lg:hidden">
          <div className="container-brand py-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 text-sm font-semibold uppercase ${
                  pathname === link.to
                    ? 'bg-green-100 text-green-900'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-green-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={isAuthenticated ? '/admin' : '/admin/login'}
              onClick={() => setOpen(false)}
              className="mt-3 block border-2 border-green-600 px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-green-700 transition hover:bg-green-600 hover:text-white"
            >
              {isAuthenticated ? 'Dashboard' : 'Admin Login'}
            </Link>
            <a
              href={phoneHref}
              aria-label={`Call ${phone}`}
              className="mt-3 flex w-full items-center justify-center gap-2 bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
            >
              <PhoneIcon />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

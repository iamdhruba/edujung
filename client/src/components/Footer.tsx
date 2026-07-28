import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useStudyAbroad } from '../context/StudyAbroadContext';
import BrandName from './BrandName';

const defaultColumns = [
  {
    title: 'STUDENT SERVICES',
    items: [
      { label: 'Overseas University Enrollment', url: '/services' },
      { label: 'Visa Application Assistance', url: '/services' },
      { label: 'Test Preparation', url: '/services' },
      { label: 'Financial Guidance', url: '/services' },
      { label: 'Accommodation Support', url: '/services' },
      { label: 'Career Counseling', url: '/services' },
    ],
  },
  {
    title: 'ABOUT',
    items: [
      { label: 'About Us', url: '/about' },
      { label: 'Our Team', url: '/team' },
      { label: 'Universities', url: '/universities' },
    ],
  },
  {
    title: 'QUICK LINKS',
    items: [
      { label: 'Our Services', url: '/services' },
      { label: 'Study Destinations', url: '/study-abroad' },
      { label: 'Contact Us', url: '/contact' },
    ],
  },
];

function FooterLink({ item }: { item: { label: string; url?: string } }) {
  const className =
    'inline-block text-white/75 transition hover:translate-x-0.5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600';

  const url = /^study destinations?$/i.test(item.label.trim())
    ? '/study-abroad'
    : item.url;

  if (!url) return <span className="text-white/75">{item.label}</span>;

  if (url.startsWith('/')) {
    return (
      <Link to={url} className={className}>
        {item.label}
      </Link>
    );
  }

  return (
    <a href={url} className={className}>
      {item.label}
    </a>
  );
}

export default function Footer() {
  const {
    settings,
    loading: settingsLoading,
    error: settingsError,
  } = useSettings();
  const {
    countries: countryLinks,
    loading: countriesLoading,
    error: countriesError,
  } = useStudyAbroad();

  if (settingsError) {
    return (
      <footer className="bg-[#071a12] py-10 text-center text-white">
        <p className="font-semibold">Something went wrong.</p>
        <p className="mt-2 text-sm text-white/65">
          Website information could not be loaded.
        </p>
      </footer>
    );
  }

  if (settingsLoading || !settings) {
    return (
      <footer className="bg-[#071a12] py-10 text-center text-sm text-white/65">
        Loading website information...
      </footer>
    );
  }

  const siteName = settings?.siteName || 'EduJung Co. Ltd.';
  const columns = settings?.footerColumns?.length
    ? settings.footerColumns
    : defaultColumns;
  const phone = settings?.phone || '+977-XXXXXXXXXX';
  const email = settings?.email || 'info@edujung.com';
  const address = settings?.address || 'Kathmandu, Nepal';
  const hours = settings?.hours || 'Sunday - Friday: 9:00 AM - 6:00 PM';
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="bg-[#071a12] text-white">
      <div className="container-brand py-12 lg:py-16">
        <div className="mb-10 flex flex-col gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-center lg:justify-between">
          <Link
            to="/"
            aria-label={`${siteName} home`}
            className="inline-flex w-fit items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
          >
            <img
              src={settings?.logo || '/logo.png'}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-16 w-auto object-contain sm:h-20"
            />
            <div>
              <BrandName
                name={siteName}
                className="block text-xl font-bold tracking-tight sm:text-2xl"
              />
              <p className="mt-1 text-sm text-white/65">
                Expert guidance for your study-abroad journey
              </p>
            </div>
          </Link>

          <Link
            to="/contact"
            className="w-fit bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start your journey
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {columns.slice(0, 3).map((column) => (
            <section key={column.title}>
              <h2 className="mb-4 text-sm font-bold tracking-wider text-green-300">
                {column.title}
              </h2>
              <ul className="space-y-2.5 text-sm leading-6">
                {column.items.map((item) => (
                  <li key={`${column.title}-${item.label}`}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section>
            <Link
              to="/study-abroad"
              className="mb-4 inline-block text-sm font-bold tracking-wider text-green-300 hover:text-white"
            >
              STUDY ABROAD
            </Link>
            <ul className="space-y-2.5 text-sm leading-6">
              <li>
                <Link
                  to="/study-abroad"
                  className="inline-block font-semibold text-green-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                >
                  Study Destinations
                </Link>
              </li>
              {countriesLoading ? (
                <li className="text-white/60">Loading destinations...</li>
              ) : countriesError ? (
                <li className="text-white/60">Something went wrong.</li>
              ) : countryLinks.length === 0 ? (
                <li className="text-white/60">No destinations available.</li>
              ) : (
                countryLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-block text-white/75 transition hover:translate-x-0.5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-sm font-bold tracking-wider text-green-300">
              CONTACT
            </h2>
            <address className="space-y-3 text-sm not-italic leading-6 text-white/75">
              <p>{address}</p>
              <p>
                <a className="transition hover:text-white" href={`mailto:${email}`}>
                  {email}
                </a>
              </p>
              <p>
                <a className="transition hover:text-white" href={phoneHref}>
                  {phone}
                </a>
              </p>
              <p className="max-w-xs">{hours}</p>
            </address>

            {!!settings?.socialLinks?.length && (
              <div className="mt-5 flex flex-wrap gap-2">
                {settings.socialLinks.map((social) => (
                  <a
                    key={`${social.platform}-${social.url}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white/20 px-3 py-1.5 text-xs font-semibold capitalize text-white/80 transition hover:border-green-300 hover:text-green-300"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#04100b]">
        <div className="container-brand flex flex-col gap-3 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
          <p>Privacy · Code of Conduct · Under 18 Policy</p>
        </div>
      </div>
    </footer>
  );
}

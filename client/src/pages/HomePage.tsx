import { useEffect, useState } from 'react';
import { getPage, peekPage } from '../api';
import SectionRenderer from '../components/SectionRenderer';
import PublicErrorState from '../components/PublicErrorState';
import type { Page } from '../types';

function mergeHomeUniversities(
  homePage: Page,
  universitiesPage: Page
): Page {
  const universityItems = universitiesPage.sections
    .filter(
      (section) =>
        section.type === 'universityList' ||
        section.type === 'universities'
    )
    .flatMap((section) =>
      Array.isArray(section.data?.items) ? section.data.items : []
    );

  return {
    ...homePage,
    sections: homePage.sections.map((section) =>
      section.type === 'universities'
        ? {
            ...section,
            data: {
              ...section.data,
              items: universityItems,
            },
          }
        : section
    ),
  };
}

function peekHomePage() {
  const homePage = peekPage('home');
  const universitiesPage = peekPage('universities');
  return homePage && universitiesPage
    ? mergeHomeUniversities(homePage, universitiesPage)
    : null;
}

export default function HomePage() {
  const [page, setPage] = useState<Page | null>(peekHomePage);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getPage('home'), getPage('universities')])
      .then(([homePage, universitiesPage]) => {
        if (active) {
          setPage(mergeHomeUniversities(homePage, universitiesPage));
        }
      })
      .catch(() => {
        if (active && !page) {
          setError('The website content could not be loaded. Please try again later.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) return <PublicErrorState message={error} />;
  if (!page) return <div className="py-20 text-center">Loading...</div>;

  return <SectionRenderer sections={page.sections} />;
}

import { useEffect, useState } from 'react';
import { getPage } from '../api';
import SectionRenderer from '../components/SectionRenderer';
import PublicErrorState from '../components/PublicErrorState';
import type { Page } from '../types';

export default function HomePage() {
  const [page, setPage] = useState<Page | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getPage('home'), getPage('universities')])
      .then(([homePage, universitiesPage]) => {
        const universityItems = universitiesPage.sections
          .filter(
            (section) =>
              section.type === 'universityList' ||
              section.type === 'universities'
          )
          .flatMap((section) =>
            Array.isArray(section.data?.items) ? section.data.items : []
          );

        setPage({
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
        });
      })
      .catch(() =>
        setError('The website content could not be loaded. Please try again later.')
      );
  }, []);

  if (error) return <PublicErrorState message={error} />;
  if (!page) return <div className="py-20 text-center">Loading...</div>;

  return <SectionRenderer sections={page.sections} />;
}

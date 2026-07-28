import { useEffect, useState } from 'react';
import { getPage } from '../api';
import SectionRenderer from '../components/SectionRenderer';
import type { Page } from '../types';

export default function HomePage() {
  const [page, setPage] = useState<Page | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getPage('home')
      .then((p) => setPage(p))
      .catch(() => setError('Failed to load home page. Run "npm run dev" from the project root and make sure MongoDB is connected.'));
  }, []);

  if (error) return <div className="py-20 text-center text-red-600">{error}</div>;
  if (!page) return <div className="py-20 text-center">Loading...</div>;

  return <SectionRenderer sections={page.sections} />;
}

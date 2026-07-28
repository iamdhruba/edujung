import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPage } from '../api';
import SectionRenderer from '../components/SectionRenderer';
import type { Page } from '../types';

export default function PageView({ slug: propSlug }: { slug?: string }) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = propSlug || paramSlug;
  const [page, setPage] = useState<Page | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    getPage(slug)
      .then((p) => setPage(p))
      .catch(() => setError('Failed to load page. Run "npm run dev" from the project root and make sure MongoDB is connected.'));
  }, [slug]);

  if (error) return <div className="py-20 text-center text-red-600">{error}</div>;
  if (!page) return <div className="py-20 text-center">Loading...</div>;

  return <SectionRenderer sections={page.sections} />;
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPages } from '../api';
import AdminLayout from '../components/admin/AdminLayout';
import type { Page } from '../types';

export default function AdminDashboard() {
  const [pages, setPages] = useState<Page[]>([]);

  useEffect(() => {
    getPages().then(setPages).catch(() => setPages([]));
  }, []);

  const visiblePages = pages.filter((page) => page.isVisible).length;
  const sectionCount = pages.reduce((total, page) => total + page.sections.length, 0);

  return (
    <AdminLayout
      title="Dashboard"
      description="A clear overview of your website administration."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Total pages</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{pages.length}</p>
        </div>
        <div className="border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Published pages</p>
          <p className="mt-2 text-3xl font-bold text-green-700">{visiblePages}</p>
        </div>
        <div className="border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Content sections</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{sectionCount}</p>
        </div>
      </div>

      <section className="mt-6 border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-bold text-gray-900">Administration</h2>
          <p className="mt-1 text-sm text-gray-500">Choose exactly what you want to manage.</p>
        </div>
        <div className="grid gap-4 p-5 md:grid-cols-2">
          <Link
            to="/admin/pages"
            className="group border border-gray-200 bg-white p-6 transition hover:border-green-600 hover:bg-green-50"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-600">Content</p>
                <h3 className="mt-2 text-xl font-bold text-gray-900">Website Pages</h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Edit page text, images, sections, visibility, and display order.
                </p>
              </div>
              <span className="text-2xl text-green-700" aria-hidden="true">&rarr;</span>
            </div>
            <p className="mt-6 text-sm font-semibold text-green-700">
              Manage {pages.length} pages
            </p>
          </Link>

          <Link
            to="/admin/settings"
            className="group border border-gray-200 bg-white p-6 transition hover:border-green-600 hover:bg-green-50"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-600">Global</p>
                <h3 className="mt-2 text-xl font-bold text-gray-900">Site Settings</h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Manage branding, contact information, social links, and footer navigation.
                </p>
              </div>
              <span className="text-2xl text-green-700" aria-hidden="true">&rarr;</span>
            </div>
            <p className="mt-6 text-sm font-semibold text-green-700">Open site settings</p>
          </Link>
        </div>
      </section>
    </AdminLayout>
  );
}

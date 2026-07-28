import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function UniversitiesSection({ data }: { data: Record<string, any> }) {
  const { title, subtitle, ctaText, ctaLink, items = [] } = data;
  const [index, setIndex] = useState(0);
  const visible = 3;
  const maxIndex = Math.max(0, items.length - visible);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <section className="bg-white py-16">
      <div className="container-brand">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-green-900">{title}</h2>
          <p className="mt-2 text-gray-600">{subtitle}</p>
        </div>
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
          >
            {items.map((item: any, idx: number) => (
              <div key={idx} className="w-full flex-shrink-0 px-2 md:w-1/3">
                <div className="h-full overflow-hidden border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
                  {item.image && <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-green-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-4">
            <button onClick={prev} className="rounded-full bg-green-900 px-4 py-2 text-white hover:bg-green-600">‹</button>
            <button onClick={next} className="rounded-full bg-green-900 px-4 py-2 text-white hover:bg-green-600">›</button>
          </div>
        </div>
        {ctaLink && (
          <div className="mt-8 text-center">
            <Link to={ctaLink}>
              <button className="btn-primary">{ctaText || 'View More'}</button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

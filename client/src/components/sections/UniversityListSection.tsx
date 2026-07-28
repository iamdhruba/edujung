export default function UniversityListSection({ data }: { data: Record<string, any> }) {
  const { title, items = [] } = data;
  return (
    <section className="bg-white py-16">
      <div className="container-brand">
        {title && <h2 className="mb-10 text-center text-3xl font-bold text-green-900">{title}</h2>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item: any, idx: number) => (
            <div key={idx} className="overflow-hidden border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
              {item.image && <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />}
              <div className="p-4">
                <h3 className="text-lg font-bold text-green-900">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

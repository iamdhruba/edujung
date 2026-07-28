export default function FeaturesSection({ data }: { data: Record<string, any> }) {
  const { title, items = [] } = data;
  return (
    <section className="bg-white py-16">
      <div className="container-brand">
        {title && <h2 className="mb-10 text-center text-3xl font-bold text-green-900">{title}</h2>}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item: any, idx: number) => (
            <div key={idx} className="rounded-lg border-l-4 border-green-600 bg-green-100 p-6 shadow-sm">
              <h4 className="mb-2 text-lg font-bold text-green-900">{item.title}</h4>
              <p className="text-gray-700">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Project = { title: string; slug: string; year: number; cover?: string };

const demo: Project[] = [
  { title: "Название проекта 1", slug: "project-1", year: 2024 },
  { title: "Название проекта 2", slug: "project-2", year: 2023 },
  { title: "Название проекта 3", slug: "project-3", year: 2025 },
];

export default function Work() {
  return (
    <main className="mt-16">
      <h1 className="font-serif text-3xl md:text-5xl">Работы</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demo.map((p) => (
          <a key={p.slug} href={`/work/${p.slug}`} className="group block rounded-xl border border-white/10 p-4 hover:border-white/20">
            <div className="aspect-[4/3] rounded-lg bg-white/5" />
            <div className="mt-3 flex items-center justify-between">
              <div className="font-medium">{p.title}</div>
              <div className="text-xs text-[var(--muted)]">{p.year}</div>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
export default function ProjectPage({ params }: { params: { slug: string } }) {
  return (
    <main className="mt-16">
      <h1 className="font-serif text-4xl md:text-6xl">
        Проект: {params.slug}
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)]">
        Здесь будет описание проекта, галерея и процесс работы.
      </p>
    </main>
  );
}
type Project = {
  title: string;
  slug: string;
  year: number;
  cover?: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={`/work/${project.slug}`}
      className="group block rounded-xl border border-white/10 p-4 hover:border-white/20 transition"
    >
      {/* Обложка проекта */}
      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-white/5">
        {project.cover ? (
          // здесь будет next/image
          <img
            src={project.cover}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-[var(--muted)]">
            Нет обложки
          </div>
        )}
      </div>

      {/* Заголовок и год */}
      <div className="mt-3 flex items-center justify-between">
        <h3 className="font-medium">{project.title}</h3>
        <span className="text-xs text-[var(--muted)]">{project.year}</span>
      </div>
    </a>
  );
}
import ProjectCard from "@/components/ProjectCard";

const demoProjects = [
  {
    title: "Айдентика для кофейни",
    slug: "coffee-branding",
    year: 2024,
    cover: "https://placehold.co/600x400/7AE1B8/fff?text=Coffee",
  },
  {
    title: "Обложка для журнала",
    slug: "magazine-cover",
    year: 2023,
    cover: "https://placehold.co/600x400/0E0E0E/fff?text=Magazine",
  },
  {
    title: "Веб-дизайн портала",
    slug: "web-portal",
    year: 2025,
    cover: "https://placehold.co/600x400/ECECEC/000?text=Web+Portal",
  },
];

export default function Work() {
  return (
    <main className="mt-16">
      <h1 className="font-serif text-3xl md:text-5xl">Работы</h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demoProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
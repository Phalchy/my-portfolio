export default function Home() {
  return (
    <main className="mt-16">
      <h1 className="font-serif text-4xl md:text-6xl">Привет! Я [Твоё имя], графический дизайнер.</h1>
      <p className="mt-4 max-w-xl text-[var(--muted)]">
        Здесь — избранные проекты и немного процесса. Быстро, честно, без лишнего шума.
      </p>

      {/* Простой таймлайн процесса — заглушка */}
      <section className="mt-12 space-y-6">
        {["черновик", "варианты", "финал"].map((caption, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="w-48 h-32 rounded-lg border border-white/10 flex items-center justify-center text-sm text-[var(--muted)]">
              img {i + 1}
            </div>
            <div className="uppercase tracking-wide text-sm text-[var(--muted)]">{caption}</div>
          </div>
        ))}
      </section>
    </main>
  );
}

import { Section } from "@/components/section";
import { ProductCard } from "@/components/product-card";

const phases = [
  { slug: "phase-1", title: "Фаза 1 — Строительство базы", desc: "Фундамент, устойчивость, подготовка к нагрузкам." },
  { slug: "phase-2", title: "Фаза 2 — Максимальная сила", desc: "Рост силового потенциала и нейромышечной адаптации." },
  { slug: "phase-3", title: "Фаза 3 — Пиковая мощность", desc: "Перенос силы в мощность и взрывные качества." },
  { slug: "phase-4", title: "Фаза 4 — Чистая скорость", desc: "Скорость, реактивность и перенос в результат." },
];

export default function PhasesPage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">Фазы • можно покупать отдельно</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Тренировочные фазы RP</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Каждая фаза — самостоятельный продукт. Если хотите полный путь целиком — выбирайте книгу
            «Истинный Атлет» (книга = все 4 фазы вместе).
          </p>
        </div>
      </section>

      <Section title="Выберите фазу" desc="2 999 ₽ за каждую фазу. Полная структура доступна после покупки.">
        <div className="grid gap-4 md:grid-cols-2">
          {phases.map((p) => (
            <ProductCard
              key={p.slug}
              title={p.title}
              subtitle={p.desc}
              price="2 999 ₽"
              href={`/phases/${p.slug}`}
            />
          ))}
        </div>
      </Section>
    </>
  );
}

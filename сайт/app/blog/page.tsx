import { Section } from "@/components/section";

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">База знаний</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Статьи</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Здесь будут «вечнозелёные» материалы: тренировки, питание, привычки, мотивация — без слива платного контента.
          </p>
        </div>
      </section>

      <Section title="Скоро" desc="Подготовим структуру рубрик и первые статьи.">
        <div className="card p-8 text-zinc-300">
          Заглушка блога. Следующим шагом добавим рубрики, поиск, страницы статей и SEO.
        </div>
      </Section>
    </>
  );
}

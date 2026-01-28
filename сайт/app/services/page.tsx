import Link from "next/link";
import { Section } from "@/components/section";

const services = [
  { title: "Индивидуальная тренировка", price: "1 000 ₽", desc: "Техника, качество движения, задачи текущего этапа." },
  { title: "Индивидуальная программа", price: "4 999 ₽", desc: "Персональный план под цели, опыт и ограничения." },
  { title: "Тест силы и кондиций", price: "1 999 ₽", desc: "Оценка текущего уровня + рекомендации по развитию." },
  { title: "Групповая тренировка", price: "1 000 ₽", desc: "Группа с фокусом на качество и дисциплину процесса." },
  { title: "Онлайн-консультация", price: "1 000 ₽", desc: "Разбор вопросов по тренировкам, питанию и стратегии." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">Услуги</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Персональная работа</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Если хотите точнее адаптировать RP под себя — персональная работа ускоряет прогресс и снижает риск ошибок.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary no-underline" href="#" aria-disabled="true">Записаться (скоро)</a>
            <Link className="btn-secondary no-underline" href="/about">Кто ведёт</Link>
          </div>
        </div>
      </section>

      <Section title="Форматы" desc="Чётко, уважительно, по делу.">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold">{s.title}</div>
                  <p className="mt-2 text-sm text-zinc-400">{s.desc}</p>
                </div>
                <div className="text-lg font-semibold">{s.price}</div>
              </div>
              <div className="mt-5 flex gap-3">
                <a className="btn-secondary no-underline" href="#" aria-disabled="true">Оставить заявку</a>
                <Link className="btn-secondary no-underline" href="/book">Книга</Link>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

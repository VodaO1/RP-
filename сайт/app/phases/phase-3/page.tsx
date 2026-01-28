import Link from "next/link";
import { Section } from "@/components/section";

export default function PhasePage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">Фаза • закрытый материал</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Фаза 3 — Пиковая мощность</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">Перенос силы в мощность. Взрывные качества, которые решают в спорте и скорости выполнения.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary no-underline" href="#" aria-disabled="true">Купить за 2 999 ₽ (скоро)</a>
            <Link className="btn-secondary no-underline" href="/book">Книга (все фазы)</Link>
            <Link className="btn-secondary no-underline" href="/services">Услуги</Link>
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            На запуске кнопку можно вести в VK/чат для ручной выдачи. Затем подключим оплату и кабинет.
          </p>
        </div>
      </section>

      <Section title="Цель фазы" desc="Коротко о том, зачем эта фаза и какой результат она даёт.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card p-6"><div className="text-sm font-semibold">Мощность</div><p className="mt-2 text-sm text-zinc-400">Быстрое производство усилия и динамика.</p></div>
          <div className="card p-6"><div className="text-sm font-semibold">Координация</div><p className="mt-2 text-sm text-zinc-400">Точность и контроль в быстрых движениях.</p></div>
          <div className="card p-6"><div className="text-sm font-semibold">Атлетизм</div><p className="mt-2 text-sm text-zinc-400">Более спортивная и «живая» работа тела.</p></div>
        </div>
      </Section>

      <Section title="Кому подойдёт" desc="Без воды — только критерии.">
        <div className="card p-6">
          <ul className="list-disc space-y-2 pl-5 text-zinc-300">
            <li>Есть силовая база (желательно после Фазы 2)</li>
            <li>Нужно улучшить взрывные качества</li>
            <li>Спорт/игровые виды/скоростные задачи</li>
          </ul>
        </div>
      </Section>

      <Section title="Что входит после покупки" desc="Полный материал открывается только после оплаты.">
        <div className="card p-6">
          <ul className="list-disc space-y-2 pl-5 text-zinc-300">
            <li>Полная структура тренировочного блока и тренировочные дни</li>
            <li>Методические рекомендации и принципы прогрессии</li>
            <li>Доступ в личном кабинете и история покупок</li>
          </ul>
        </div>
      </Section>

      <Section title="Демо" desc="Один демонстрационный день без раскрытия полной системы.">
        <div className="card p-8">
          <p className="text-zinc-300">
            Здесь разместим пример одного дня (упражнения + общая логика), но без полной сетки,
            объёмов на весь цикл и всех вариантов/прогрессий.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/phases" className="btn-secondary no-underline">Назад к фазам</Link>
            <Link href="/account" className="btn-secondary no-underline">Личный кабинет</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

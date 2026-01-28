import Link from "next/link";
import { Section } from "@/components/section";

export default function AccountPage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">Личный кабинет (демо)</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Ваш путь в системе RP</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Здесь отображаются приобретённые материалы. Полный доступ будет подключён после интеграции оплаты и авторизации.
          </p>
        </div>
      </section>

      <Section title="Мои материалы" desc="Показываем ценность и порядок — без перегруза.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <div className="text-sm font-semibold">Книга «Истинный Атлет»</div>
            <p className="mt-2 text-sm text-zinc-400">Полный комплект (все 4 фазы вместе).</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn-secondary no-underline" href="#" aria-disabled="true">Читать (скоро)</a>
              <a className="btn-secondary no-underline" href="#" aria-disabled="true">Скачать PDF (скоро)</a>
            </div>
          </div>

          <div className="card p-6">
            <div className="text-sm font-semibold">Фазы</div>
            <p className="mt-2 text-sm text-zinc-400">Отображаются только купленные.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link className="btn-secondary no-underline" href="/phases">Выбрать фазу</Link>
              <Link className="btn-secondary no-underline" href="/services">Персональная работа</Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

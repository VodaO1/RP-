import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/section";

export default function BookPage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">Книга • полный комплект</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">«Истинный Атлет»</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Это не мотивация и не сборник упражнений. Книга даёт мышление и методологию RP —
            и включает в себя <span className="font-semibold">все 4 фазы</span> как единый путь.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#buy" className="btn-primary no-underline">Купить</Link>
            <Link href="#demo" className="btn-secondary no-underline">Смотреть демо</Link>
              <div className="mt-10 grid gap-4 md:grid-cols-5">
      <div className="card md:col-span-3 p-6">
        <div className="text-sm font-semibold">Книга = все 4 фазы вместе</div>
        <p className="mt-2 text-sm text-zinc-400">
          Полный путь RP в одном продукте. Фазы можно брать отдельно, если нужен конкретный блок.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="#buy" className="btn-primary no-underline">Купить</Link>
          <Link href="/phases" className="btn-secondary no-underline">Фазы по отдельности</Link>
        </div>
      </div>
      <div className="card md:col-span-2 overflow-hidden">
        <div className="relative aspect-[4/5] w-full">
          <Image src="/rp-cover.png" alt="Обложка книги RP" fill className="object-cover" />
        </div>
      </div>
    </div>
  </div>
</section>


      <Section title="Что внутри" desc="Показываем концепцию — полный материал доступен после покупки.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <div className="text-sm font-semibold">Методология RP</div>
            <p className="mt-2 text-sm text-zinc-400">
              Логика построения процесса, принципы адаптации, восстановление и ответственность за нагрузку.
            </p>
          </div>
          <div className="card p-6">
            <div className="text-sm font-semibold">Все 4 фазы</div>
            <p className="mt-2 text-sm text-zinc-400">
              База → Максимальная сила → Пиковая мощность → Чистая скорость. Последовательность имеет значение.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Форматы и цены" desc="Книга = полный комплект. Фазы можно покупать отдельно на странице «Фазы».">
        <div id="buy" className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <div className="text-sm font-semibold">Цифровая версия</div>
            <div className="mt-3 text-3xl font-semibold">7 999 ₽</div>
            <p className="mt-2 text-sm text-zinc-400">Доступ в личном кабинете + скачивание.</p>
            <div className="mt-5 flex gap-3">
              <a className="btn-primary no-underline" href="#" aria-disabled="true">Купить (скоро)</a>
              <Link className="btn-secondary no-underline" href="/services">Нужна помощь?</Link>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              На этом этапе кнопка может вести в VK/чат для ручной выдачи. Потом подключим оплату.
            </p>
          </div>

          <div className="card p-6">
            <div className="text-sm font-semibold">Физическая версия</div>
            <div className="mt-3 text-3xl font-semibold">8 999 ₽</div>
            <p className="mt-2 text-sm text-zinc-400">Доставка и условия будут уточнены на этапе запуска.</p>
            <div className="mt-5 flex gap-3">
              <a className="btn-primary no-underline" href="#" aria-disabled="true">Заказать (скоро)</a>
              <Link className="btn-secondary no-underline" href="/about">О RP</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Демо" desc="Небольшой фрагмент, чтобы понять стиль и структуру.">
        <div id="demo" className="card p-8">
          <p className="text-zinc-300">
            Здесь разместим 1–2 демо-страницы (изображения/встроенный PDF) и пример одного демонстрационного дня
            без раскрытия полной структуры, прогрессий и всех тренировочных дней.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/phases" className="btn-secondary no-underline">Посмотреть фазы</Link>
            <Link href="/services" className="btn-secondary no-underline">Услуги</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

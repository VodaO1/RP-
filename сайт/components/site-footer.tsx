import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-900/60">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold">RP</div>
            <p className="mt-2 text-sm text-zinc-400">
              Система развития силы, мощности и кондиций. Научно. Проверено. Практично.
            </p>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Навигация</div>
            <div className="mt-3 grid gap-2 text-zinc-300">
              <Link className="no-underline hover:text-white" href="/book">Книга</Link>
              <Link className="no-underline hover:text-white" href="/phases">Фазы</Link>
              <Link className="no-underline hover:text-white" href="/services">Услуги</Link>
              <Link className="no-underline hover:text-white" href="/about">О RP</Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="font-semibold">Юридическое</div>
            <p className="mt-3 text-zinc-400">
              Оплата и доступ будут подключены на следующем этапе. Здесь разместим оферту, политику и контакты.
            </p>
          </div>
        </div>

        <div className="mt-10 text-xs text-zinc-500">
          © {new Date().getFullYear()} RP. Все права защищены.
        </div>
      </div>
    </footer>
  );
}

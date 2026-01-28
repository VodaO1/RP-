import Link from "next/link";
import Image from "next/image";

const nav = [
  { href: "/book", label: "Книга" },
  { href: "/phases", label: "Фазы" },
  { href: "/services", label: "Услуги" },
  { href: "/about", label: "О RP" },
  { href: "/blog", label: "База знаний" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-900/60 bg-zinc-950/70 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="no-underline">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60">
              <Image src="/rp-logo.png" alt="RP" fill className="object-cover" priority />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">RP</div>
              <div className="text-xs text-zinc-400">Strength & Conditioning</div>
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className="text-sm text-zinc-200 no-underline hover:text-white">
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="btn-secondary no-underline">Войти</Link>
          <Link href="/book#buy" className="btn-primary no-underline">Купить</Link>
        </div>
      </div>
    </header>
  );
}

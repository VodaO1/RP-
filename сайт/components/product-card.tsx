import Link from "next/link";

export function ProductCard(props: {
  title: string;
  subtitle: string;
  price: string;
  href: string;
  badge?: string;
}) {
  return (
    <div className="card p-6">
      {props.badge ? <div className="badge">{props.badge}</div> : null}
      <h3 className="mt-3 text-lg font-semibold">{props.title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{props.subtitle}</p>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="text-xl font-semibold">{props.price}</div>
        <Link href={props.href} className="btn-secondary no-underline">Подробнее</Link>
      </div>
    </div>
  );
}

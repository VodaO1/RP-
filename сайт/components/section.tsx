import { ReactNode } from "react";

export function Section(props: { title: string; desc?: string; children: ReactNode }) {
  return (
    <section className="py-12">
      <div className="container">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight">{props.title}</h2>
          {props.desc ? <p className="mt-2 text-zinc-400">{props.desc}</p> : null}
        </div>
        <div className="mt-6">{props.children}</div>
      </div>
    </section>
  );
}

import { Section } from "@/components/section";

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-zinc-900/60">
        <div className="container py-14">
          <div className="badge">О RP</div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Философия</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Всё для людей и их благополучия. Без воды — только научный и проверенный подход.
            RP уважает время человека и его тело: каждая тренировка должна иметь смысл.
          </p>
        </div>
      </section>

      <Section title="Манифест RP" desc="Система для долгого пути.">
        <div className="card p-8">
          <p className="text-lg text-zinc-200">
            RP — это система для людей. Мы верим, что тренировки должны улучшать жизнь,
            а не забирать здоровье и время. Только научный и проверенный подход. Без шума и обещаний «за 30 дней».
            RP — это путь к силе, который можно пройти всю жизнь. <span className="font-semibold">RP — сила без разрушения.</span>
          </p>
        </div>
      </Section>

      <Section title="Обо мне" desc="Опыт, который стоит за RP.">
        <div className="card p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="text-sm font-semibold">Кратко</div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-300">
                <li>МСМК</li>
                <li>Сборная России по регби</li>
                <li>Действующий атлет</li>
                <li>Президент Федерации регби Алтайского края</li>
                <li>Академия Stellenbosch (2021) — лучший выпускник</li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold">Достижения</div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-300">
                <li>Чемпион Европы — 3 раза</li>
                <li>Серебро чемпионата России (регби-7) — 2 раза</li>
                <li>Серебро чемпионата России (регби-15) — 2 раза</li>
                <li>Пляжное регби: золото России — 1 раз</li>
                <li>Пляжное регби: серебро России — 1 раз</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

import Link from "next/link";
import { Section } from "@/components/section";

export default function LoginPage() {
  return (
    <Section title="Вход" desc="На следующем этапе подключим авторизацию и кабинет.">
      <div className="card p-8">
        <p className="text-zinc-300">
          Здесь будет вход по email/телефону. После оплаты доступ откроется в кабинете автоматически.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="btn-secondary no-underline" href="/account">Перейти в кабинет (демо)</Link>
          <Link className="btn-secondary no-underline" href="/book">Книга</Link>
        </div>
      </div>
    </Section>
  );
}

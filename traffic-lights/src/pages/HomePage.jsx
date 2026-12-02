import { Link } from "react-router";

export default function HomePage() {
  return (
    <section className="card border border-base-300 bg-base-100">
      <div className="card-body gap-5 p-5 sm:p-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Світлофор</h1>
        <p>Перегляньте поточний сигнал і статистику. Для керування світлофором увійдіть у застосунок.</p>
        <div className="card-actions gap-2">
          <Link className="btn btn-primary" to="/traffic-light">Відкрити світлофор</Link>
          <Link className="btn btn-outline" to="/stats">Переглянути статистику</Link>
        </div>
      </div>
    </section>
  );
}

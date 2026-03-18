export default function DashboardCards({ stats }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((card) => (
        <article key={card.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">{card.label}</h3>
          <p className="mt-2 text-2xl font-bold text-slate-900">{card.value}</p>
          <p className="text-xs text-slate-500">{card.subtitle}</p>
        </article>
      ))}
    </div>
  )
}

import { Bell, Search, UserCircle2 } from 'lucide-react'

export default function Header({ query, setQuery }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-6 py-4 shadow-sm">
      <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2">
        <Search size={14} className="text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search vehicles, logs, services..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100">
          <Bell size={20} />
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
          <UserCircle2 size={24} className="text-brand-600" />
          <div className="text-sm">
            <p className="font-semibold text-slate-700">Alex Morgan</p>
            <p className="text-xs text-slate-500">Manager</p>
          </div>
        </div>
      </div>
    </header>
  )
}

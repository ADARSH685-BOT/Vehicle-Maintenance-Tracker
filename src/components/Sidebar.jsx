import { Home, Truck, Droplet, Wrench, BarChart2, Settings } from 'lucide-react'

const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'vehicles', label: 'Vehicles', icon: Truck },
  { key: 'fuel', label: 'Fuel Logs', icon: Droplet },
  { key: 'services', label: 'Services', icon: Wrench },
  { key: 'analytics', label: 'Analytics', icon: BarChart2 },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="min-h-screen w-72 bg-slate-900 p-5 text-slate-200">
      <div className="mb-8 flex items-center gap-3 border-b border-slate-700 pb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">V</div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">Vehicle Tracker</p>
          <p className="text-xs text-slate-400">Admin</p>
        </div>
      </div>
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = active === item.key
          return (
            <button
              key={item.key}
              onClick={() => onSelect(item.key)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

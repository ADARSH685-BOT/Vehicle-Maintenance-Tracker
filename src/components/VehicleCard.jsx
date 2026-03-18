import { Eye, Trash2 } from 'lucide-react'

export default function VehicleCard({ vehicle, onView, onDelete }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{vehicle.name}</h3>
          <p className="text-xs text-slate-500">{vehicle.type}</p>
        </div>
        <div className="rounded-lg bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">{vehicle.status}</div>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">Fuel logs: {vehicle.fuelLogs}</p>
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">Service: {vehicle.services}</p>
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">Mileage: {vehicle.mileage} km/l</p>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={() => onView(vehicle.id)} className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-700">
          <Eye size={14} /> View
        </button>
        <button onClick={() => onDelete(vehicle.id)} className="inline-flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100">
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </article>
  )
}

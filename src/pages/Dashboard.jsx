import DashboardCards from '../components/DashboardCards'
import VehicleCard from '../components/VehicleCard'
import Charts from '../components/Charts'

const vehicles = [
  { id: '1', name: 'Honda Civic', type: 'Sedan', fuelLogs: 8, services: 3, mileage: 15.4, status: 'Active' },
  { id: '2', name: 'Toyota RAV4', type: 'SUV', fuelLogs: 12, services: 4, mileage: 13.8, status: 'Active' },
  { id: '3', name: 'Ford Transit', type: 'Van', fuelLogs: 5, services: 2, mileage: 10.2, status: 'Due' },
  { id: '4', name: 'Tesla Model 3', type: 'EV', fuelLogs: 6, services: 1, mileage: 0, status: 'Active' },
]

const fuelData = [
  { date: 'Jan', cost: 820 },
  { date: 'Feb', cost: 740 },
  { date: 'Mar', cost: 910 },
  { date: 'Apr', cost: 1020 },
  { date: 'May', cost: 970 },
  { date: 'Jun', cost: 1105 },
]

const mileageData = [
  { date: 'Jan', mileage: 13.2 },
  { date: 'Feb', mileage: 14.1 },
  { date: 'Mar', mileage: 13.6 },
  { date: 'Apr', mileage: 14.8 },
  { date: 'May', mileage: 14.2 },
  { date: 'Jun', mileage: 15.0 },
]

const activity = [
  { id: 1, date: '2026-06-07', type: 'Fuel', cost: 70, notes: 'Shell station fill-up' },
  { id: 2, date: '2026-06-06', type: 'Service', cost: 180, notes: 'Oil and filter change' },
  { id: 3, date: '2026-06-04', type: 'Fuel', cost: 62, notes: 'Long drive refill' },
  { id: 4, date: '2026-06-01', type: 'Service', cost: 395, notes: 'Brake pads replaced' },
]

export default function Dashboard({ onVehicleView, onVehicleDelete }) {
  const stats = [
    { id: 'total_vehicles', label: 'Total Vehicles', value: vehicles.length, subtitle: 'Active fleet items' },
    { id: 'total_fuel', label: 'Total Fuel Cost', value: '$4,935', subtitle: 'Cumulative fuel spend' },
    { id: 'avg_mileage', label: 'Average Mileage', value: '14.1 km/l', subtitle: 'Calculated from logs' },
    { id: 'service_cost', label: 'Service Expenses', value: '$2,170', subtitle: 'Last 6 months' },
  ]

  return (
    <main className="space-y-6 p-6">
      <section>
        <h2 className="text-xl font-semibold text-slate-800">Overview</h2>
        <p className="text-sm text-slate-500">Quick vehicle maintenance insights</p>
        <div className="mt-4"><DashboardCards stats={stats} /></div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-800">Vehicle Fleet</h2>
          <span className="text-sm text-slate-500">Total {vehicles.length} vehicles</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {vehicles.map((v) => (
            <VehicleCard key={v.id} vehicle={v} onView={onVehicleView} onDelete={onVehicleDelete} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">Analytics</h2>
        <Charts fuelData={fuelData} mileageData={mileageData} />
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800">Recent Activity</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Cost</th>
                <th className="px-4 py-2">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activity.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 text-slate-700">{row.date}</td>
                  <td className="px-4 py-2 text-slate-700">{row.type}</td>
                  <td className="px-4 py-2 font-semibold text-slate-700">${row.cost}</td>
                  <td className="px-4 py-2 text-slate-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

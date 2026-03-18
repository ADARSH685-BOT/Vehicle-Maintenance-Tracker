import { Bar, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

export default function Charts({ fuelData, mileageData }) {
  const fuelConfig = {
    labels: fuelData.map((item) => item.date),
    datasets: [
      {
        label: 'Fuel Expense',
        data: fuelData.map((item) => item.cost),
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        tension: 0.4,
      },
    ],
  }

  const mileageConfig = {
    labels: mileageData.map((item) => item.date),
    datasets: [
      {
        label: 'Mileage Trend',
        data: mileageData.map((item) => item.mileage),
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: '#10b981',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true },
    },
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700">Fuel Expense Over Time</h3>
        <div className="mt-3 h-72"><Line data={fuelConfig} options={options} /></div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700">Mileage Trend</h3>
        <div className="mt-3 h-72"><Bar data={mileageConfig} options={options} /></div>
      </section>
    </div>
  )
}

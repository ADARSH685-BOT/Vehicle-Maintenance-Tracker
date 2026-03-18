import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'

function App() {
  const [active, setActive] = useState('dashboard')
  const [query, setQuery] = useState('')

  const onVehicleView = (id) => {
    console.log('view vehicle', id)
  }

  const onVehicleDelete = (id) => {
    console.log('delete vehicle', id)
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="md:flex">
        <Sidebar active={active} onSelect={setActive} />
        <div className="flex-1">
          <Header query={query} setQuery={setQuery} />
          <div className="p-6">
            <Dashboard onVehicleView={onVehicleView} onVehicleDelete={onVehicleDelete} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App


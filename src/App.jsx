import { Routes, Route } from 'react-router-dom'

import MainLayout from './components/layout/MainLayout'

import Dashboard from './pages/Dashboard'
import Incomes from './pages/Incomes'
import Expenses from './pages/Expenses'
import Budgets from './pages/Budgets'
import Categories from './pages/Categories'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ingresos" element={<Incomes />} />
        <Route path="/gastos" element={<Expenses />} />
        <Route path="/presupuestos" element={<Budgets />} />
        <Route path="/categorias" element={<Categories />} />
      </Route>
    </Routes>
  )
}

export default App
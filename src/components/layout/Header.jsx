import { useLocation } from 'react-router-dom'

const pageTitles = {
  '/': 'Resumen general',
  '/ingresos': 'Ingresos',
  '/gastos': 'Gastos',
  '/presupuestos': 'Presupuestos',
  '/categorias': 'Categorías',
}

function Header() {
  const location = useLocation()

  const title = pageTitles[location.pathname] || 'MiPresupuesto'

  return (
    <header className="header">
      <div>
        <h1>{title}</h1>
        <p>Controlá tus finanzas personales.</p>
      </div>

      <div className="user-profile">
        <span>BS</span>
        <p>Mi cuenta</p>
      </div>
    </header>
  )
}

export default Header
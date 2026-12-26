import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">MiPresupuesto</h2>

      <nav aria-label="Navegación principal">
        <NavLink
          to="/"
          end
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Resumen
        </NavLink>

        <NavLink
          to="/ingresos"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Ingresos
        </NavLink>

        <NavLink
          to="/gastos"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Gastos
        </NavLink>

        <NavLink
          to="/presupuestos"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Presupuestos
        </NavLink>

        <NavLink
          to="/categorias"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Categorías
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
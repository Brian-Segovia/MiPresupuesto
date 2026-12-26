function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">MiPresupuesto</h2>

      <nav aria-label="Navegación principal">
        <a href="#" className="active">Resumen</a>
        <a href="#">Ingresos</a>
        <a href="#">Gastos</a>
        <a href="#">Presupuestos</a>
        <a href="#">Categorías</a>
      </nav>
    </aside>
  )
}

export default Sidebar

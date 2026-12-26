
const movements = [
  {
    id: 1,
    title: 'Salario',
    description: 'Ingreso · 25/12/2026',
    amount: '+$ 1.200.000',
    type: 'positive',
  },
  {
    id: 2,
    title: 'Alimentación',
    description: 'Gasto · 24/12/2026',
    amount: '-$ 120.000',
    type: 'negative',
  },
  {
    id: 3,
    title: 'Servicios',
    description: 'Gasto · 23/12/2026',
    amount: '-$ 80.000',
    type: 'negative',
  },
]

function RecentMovements() {
  return (
    <section className="movements">
      <h2>Movimientos recientes</h2>

      {movements.map((movement) => (
        <article className="movement" key={movement.id}>
          <div>
            <h3>{movement.title}</h3>
            <p>{movement.description}</p>
          </div>

          <strong className={movement.type}>
            {movement.amount}
          </strong>
        </article>
      ))}
    </section>
  )
}

export default RecentMovements


import SummaryCard from '../components/dashboard/SummaryCard'
import RecentMovements from '../components/dashboard/RecentMovements'

function Dashboard() {
  return (
    <>
      <section className="summary">
        <SummaryCard
          title="Saldo disponible"
          amount="$ 850.000"
          type="balance"
        />

        <SummaryCard
          title="Ingresos del mes"
          amount="$ 1.200.000"
          type="income"
        />

        <SummaryCard
          title="Gastos del mes"
          amount="$ 350.000"
          type="expense"
        />
      </section>

      <RecentMovements />
    </>
  )
}

export default Dashboard

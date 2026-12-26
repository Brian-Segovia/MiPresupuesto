function SummaryCard({ title, amount, type }) {
  return (
    <article className={`summary-card ${type}`}>
      <p>{title}</p>
      <h2>{amount}</h2>
    </article>
  )
}

export default SummaryCard

import Sidebar from './Sidebar'
import Header from './Header'

function MainLayout({ children }) {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Header />

        {children}
      </main>
    </div>
  )
}

export default MainLayout

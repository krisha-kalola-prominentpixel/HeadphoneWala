import { Link, Outlet } from "react-router-dom"
function Dashboard() {
    
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-black text-white p-4 shadow-md flex flex-row">
        <h1 className="text-2xl font-bold">Headphone Wala</h1>
        <nav className="px-4 mx-4 text-xl ">
            <Link to="/product" className="mx-4">All_products</Link>
            <Link to='/product' className="mx-4">Categary</Link>
            <Link to='/product' className="mx-4">Brnad</Link>
            <Link to='/product' className="mx-4">Sale</Link>
            <Link to='/product' className="mx-4">Blog</Link>
        </nav>

      </header>
      <main className="flex-1 p-6">
        <Outlet/>
      </main>

      <footer className="bg-gray-200 text-center py-3 text-sm text-gray-600">
        My App. All rights reserved.
      </footer>
    </div>
  )
}

export default Dashboard

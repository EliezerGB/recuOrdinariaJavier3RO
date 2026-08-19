import { useState } from 'react'

import Products from './pages/Product'

function App() {

  const [showForm, setShowForm] = useState(false)

  return (
<div className="min-h-screen bg-gray-50 flex flex-col text-gray-800">

      {/* Barra de navegación superior */}
<Navbar

        onOpenForm={() => setShowForm((prev) => !prev)}

        isFormOpen={showForm}

      />

      {/* Contenido Principal */}
<div className="flex-1">
<Products showForm={showForm} setShowForm={setShowForm} />
</div>

      {/* Pie de página sencillo */}
<footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-500">
<p>&copy; {new Date().getFullYear()} Tiendita App - Proyecto CRUD en React</p>
</footer>
</div>

  )

}

export default App
 
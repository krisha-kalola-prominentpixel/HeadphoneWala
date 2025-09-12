import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Dashboard from './components/Dashboard'
import AllProduct from './components/AllProduct'
import Product from './components/Product'
import AddCart from './components/AddCart'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard/>}>
          <Route path='/product' element={<AllProduct/>}/>
          <Route path='/product/:id' element={<Product/>}/>
          <Route path='/AddCart/:id' element={<AddCart/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

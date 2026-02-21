import { BrowserRouter, Routes, Route } from 'react-router-dom'
import KicksPage from './pages/KicksPage'
import ProductPage from './pages/Product'
import CartPage from './pages/Cart'
import LoadingPage from './pages/loading'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<KicksPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/categories" element={<LoadingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

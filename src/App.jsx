import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Checkout from './pages/Checkout'
import CartSidebar from './components/CartSidebar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import ProductDetail from './pages/ProductDetail'

function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="app-wrapper">
      {!isLanding && <Header />}
      {!isLanding && <CartSidebar />}
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/shop" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      {!isLanding && <Footer />}
    </div>
  )
}

export default App

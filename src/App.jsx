import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import ProductoDetalle from './pages/ProductoDetalle';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
// REMOVER ESTA LÍNEA: import CartSidebar from './components/CartSidebar';
import { CartProvider } from './context/CartContext';
import './styles/global.css';

function App() {
  // ELIMINAR este estado, ya que CartSidebar se maneja desde Navbar
  // const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="App">
        {/* REMOVER onCartClick */}
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/producto/:id" element={<ProductoDetalle />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        {/* REMOVER CartSidebar de aquí */}
      </div>
    </CartProvider>
  );
}

export default App;
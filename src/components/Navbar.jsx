import React, { useCallback, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartSidebar from './CartSidebar';
import '../styles/navbar.css';

const CartCounter = React.memo(() => {
  const { getCartItemsCount } = useCart();
  const count = getCartItemsCount();
  
  return count > 0 ? <span className="cart-count">{count}</span> : null;
});

const Navbar = React.memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [logoError, setLogoError] = useState(false); // Estado para manejar error de logo
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = useCallback((path) => {
    navigate(path);
    setIsMenuOpen(false);
  }, [navigate]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const openCart = useCallback(() => {
    setIsCartOpen(true);
    document.body.style.overflow = 'hidden'; // Prevenir scroll
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
    document.body.style.overflow = 'unset'; // Restaurar scroll
  }, []);

  const handleLogoError = useCallback(() => {
    setLogoError(true);
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            {/* Logo con imagen */}
            <div className="logo" onClick={() => handleNavigation('/')}>
              {!logoError ? (
                <img 
                  src={process.env.PUBLIC_URL + "/images/logo.png"} 
                  alt="Kellyg Shoes" 
                  className="logo-image"
                  onError={handleLogoError}
                />
              ) : null}
              
              {/* Mostrar texto SIEMPRE o solo cuando falle la imagen */}
              <span 
                className="logo-text" 
                style={{ 
                  display: logoError ? 'block' : 'block', // Cambia a 'none' si quieres solo cuando falle
                  color: '#e53e3e', // Asegurar que sea visible
                  fontWeight: 'bold'
                }}
              >
                Kellyg Shoes
              </span>
            </div>

            <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <button 
                onClick={() => handleNavigation('/')}
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Inicio
              </button>
              <button 
                onClick={() => handleNavigation('/catalogo')}
                className={`nav-link ${location.pathname === '/catalogo' ? 'active' : ''}`}
              >
                Catálogo
              </button>
            </div>

            <div className="nav-icons">
              <button className="cart-icon" onClick={openCart}>
                🛒
                <CartCounter />
              </button>
              
              <button 
                className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} 
                onClick={toggleMenu}
                aria-label="Toggle menu"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
    </>
  );
});

export default Navbar;
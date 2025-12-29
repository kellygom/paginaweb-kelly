import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import '../styles/cart.css';

const CartSidebar = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  // Cerrar con ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.keyCode === 27) onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('El carrito está vacío');
      return;
    }
    
    const message = cartItems.map(item => 
      `${item.name} - Color: ${item.color || 'No especificado'} - Talla: ${item.size} - Cantidad: ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join('%0A');
    
    const total = getCartTotal();
    const whatsappMessage = `¡Hola! Quiero realizar la siguiente compra:%0A%0A${message}%0A%0ATotal: $${total.toFixed(2)}%0A%0A¿Podrían ayudarme con mi pedido?`;
    const phoneNumber = "3002310620";
    
    window.open(`https://wa.me/${phoneNumber}?text=${whatsappMessage}`, '_blank');
    clearCart();
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="cart-sidebar-overlay" 
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 999,
          display: isOpen ? 'block' : 'none'
        }}
      ></div>
      
      {/* Sidebar */}
      <div 
        className="cart-sidebar" 
        style={{
          position: 'fixed',
          top: 0,
          right: isOpen ? 0 : '-400px',
          width: '400px',
          height: '100%',
          backgroundColor: 'white',
          boxShadow: '-2px 0 10px rgba(0,0,0,0.1)',
          transition: 'right 0.3s ease',
          zIndex: 1000,
          overflowY: 'auto',
          padding: '20px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          paddingBottom: '15px',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#2d3748' }}>
            🛒 Tu Carrito
          </h2>
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#718096'
            }}
          >
            ×
          </button>
        </div>

        <div className="cart-content" style={{ flex: 1 }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🛍️</div>
              <p style={{ color: '#718096', fontSize: '1.1rem' }}>
                Tu carrito está vacío
              </p>
              <button 
                onClick={onClose}
                style={{
                  marginTop: '20px',
                  padding: '10px 20px',
                  background: '#e53e3e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Seguir Comprando
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items" style={{ marginBottom: '20px' }}>
                {cartItems.map((item, index) => {
                  const itemImage = item.selectedImage || 
                                   item.images?.[0] || 
                                   item.colors?.[0]?.images?.[0] || 
                                   'https://via.placeholder.com/100x100/cccccc/666666?text=Imagen';
                  
                  return (
                    <div 
                      key={`${item.id}-${item.size}-${item.color || 'default'}-${index}`}
                      className="cart-item"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '15px 0',
                        borderBottom: '1px solid #e2e8f0'
                      }}
                    >
                      <div style={{ marginRight: '15px', flexShrink: 0 }}>
                        <img 
                          src={itemImage}
                          alt={item.name}
                          style={{
                            width: '80px',
                            height: '80px',
                            objectFit: 'cover',
                            borderRadius: '8px'
                          }}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100x100/cccccc/666666?text=Imagen';
                          }}
                        />
                      </div>
                      
                      <div style={{ flex: 1 }}>
                        <h4 style={{ 
                          margin: '0 0 5px 0', 
                          fontSize: '1rem',
                          color: '#2d3748'
                        }}>
                          {item.name}
                        </h4>
                        <p style={{ 
                          margin: '0 0 5px 0', 
                          fontSize: '0.9rem',
                          color: '#718096'
                        }}>
                          {item.brand}
                        </p>
                        <div style={{ 
                          display: 'flex',
                          gap: '10px',
                          fontSize: '0.9rem',
                          color: '#4a5568'
                        }}>
                          {item.color && (
                            <span>Color: {item.color}</span>
                          )}
                          <span>Talla: {item.size}</span>
                          <span>${item.price.toFixed(2)}</span>
                        </div>
                        
                        <div style={{ 
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          marginTop: '10px'
                        }}>
                          <button 
                            onClick={() => updateQuantity(
                              item.id, 
                              item.size, 
                              item.quantity - 1,
                              item.color
                            )}
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              border: '1px solid #e2e8f0',
                              background: 'white',
                              cursor: 'pointer',
                              fontSize: '1rem'
                            }}
                          >
                            -
                          </button>
                          
                          <span style={{ 
                            minWidth: '30px',
                            textAlign: 'center',
                            fontWeight: '600'
                          }}>
                            {item.quantity}
                          </span>
                          
                          <button 
                            onClick={() => updateQuantity(
                              item.id, 
                              item.size, 
                              item.quantity + 1,
                              item.color
                            )}
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              border: '1px solid #e2e8f0',
                              background: 'white',
                              cursor: 'pointer',
                              fontSize: '1rem'
                            }}
                          >
                            +
                          </button>
                          
                          <button 
                            onClick={() => removeFromCart(item.id, item.size, item.color)}
                            style={{
                              marginLeft: 'auto',
                              padding: '5px 10px',
                              background: 'none',
                              border: '1px solid #e53e3e',
                              color: '#e53e3e',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '0.8rem'
                            }}
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="cart-summary" style={{
                padding: '20px',
                background: '#f7fafc',
                borderRadius: '8px',
                marginBottom: '20px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                  fontSize: '1.1rem'
                }}>
                  <span>Subtotal:</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                  fontSize: '1.1rem'
                }}>
                  <span>Envío:</span>
                  <span style={{ color: '#10B981' }}>Gratis</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.3rem',
                  fontWeight: 'bold',
                  paddingTop: '10px',
                  borderTop: '1px solid #e2e8f0'
                }}>
                  <span>Total:</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer" style={{
            paddingTop: '20px',
            borderTop: '1px solid #e2e8f0'
          }}>
            <button 
              onClick={clearCart}
              style={{
                width: '100%',
                padding: '12px',
                marginBottom: '10px',
                background: 'none',
                border: '1px solid #e53e3e',
                color: '#e53e3e',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem'
              }}
            >
              Vaciar Carrito
            </button>
            
            <button 
              onClick={handleCheckout}
              style={{
                width: '100%',
                padding: '15px',
                background: '#e53e3e',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1.1rem'
              }}
            >
              📱 Comprar por WhatsApp
            </button>
            
            <p style={{
              textAlign: 'center',
              marginTop: '15px',
              fontSize: '0.9rem',
              color: '#718096'
            }}>
              Te contactaremos por WhatsApp para finalizar tu compra
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
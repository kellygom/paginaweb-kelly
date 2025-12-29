import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const ProductoDetalle = React.memo(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [currentImages, setCurrentImages] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const renderCount = useRef(0);
  renderCount.current++;

  const product = products.find(p => p.id === parseInt(id));

  // Efecto optimizado para imágenes
  useEffect(() => {
    if (product?.colors?.length > 0) {
      // Seleccionar el primer color por defecto
      if (!selectedColor) {
        const firstColor = product.colors[0];
        setSelectedColor(firstColor);
        setCurrentImages(firstColor.images || []);
      } else {
        setCurrentImages(selectedColor.images || []);
      }
      setSelectedImage(0);
    }
  }, [selectedColor, product]);

  // Handlers con useCallback
  const handleColorSelect = useCallback((color) => {
    setSelectedColor(color);
    setCurrentImages(color.images || []);
    setSelectedImage(0);
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!selectedSize) {
      alert('Por favor selecciona una talla');
      return;
    }
    
    if (!selectedColor) {
      alert('Por favor selecciona un color');
      return;
    }

    const productWithColorImage = {
      ...product,
      selectedColor: selectedColor.name,
      selectedColorValue: selectedColor.value,
      selectedImage: selectedColor.images?.[0] || process.env.PUBLIC_URL + "/images/placeholder.jpg"
    };
    
    addToCart(productWithColorImage, selectedSize, 1, selectedColor.name);
    
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  }, [product, selectedSize, selectedColor, addToCart]);

  const handleSizeSelect = useCallback((size) => {
    setSelectedSize(size);
  }, []);

  const handleImageSelect = useCallback((index) => {
    setSelectedImage(index);
  }, []);

  const handleBackToCatalog = useCallback(() => {
    navigate('/catalogo');
  }, [navigate]);

  if (!product) {
    return (
      <div style={{ padding: '2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Producto no encontrado</h2>
          <button 
            onClick={handleBackToCatalog}
            style={{
              padding: '12px 24px',
              background: '#e53e3e',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Volver al Catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 0' }}>
      {/* Notificación */}
      {showNotification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: '#10B981',
          color: 'white',
          padding: '15px 20px',
          borderRadius: '8px',
          zIndex: 1000,
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          <span>✓ {product.name} ({selectedColor?.name}) agregado al carrito!</span>
        </div>
      )}

      <div className="container">
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '2rem', fontSize: '0.9rem', color: '#718096' }}>
          <button 
            onClick={() => navigate('/')}
            style={{ background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer' }}
          >
            Inicio
          </button> / 
          <button 
            onClick={handleBackToCatalog}
            style={{ background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer', margin: '0 5px' }}
          >
            Catálogo
          </button> / 
          <span style={{ marginLeft: '5px' }}>{product.name}</span>
        </nav>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '4rem',
          alignItems: 'start'
        }}>
          {/* Galería de imágenes */}
          <div>
            <div style={{ 
              width: '100%', 
              borderRadius: '10px', 
              overflow: 'hidden',
              marginBottom: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              {currentImages.length > 0 ? (
                <img 
                  src={currentImages[selectedImage]?.startsWith('/') 
                    ? process.env.PUBLIC_URL + currentImages[selectedImage] 
                    : currentImages[selectedImage]} 
                  alt={`${product.name} - ${selectedColor?.name}`}
                  style={{ width: '100%', height: '500px', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    e.target.src = `https://placehold.co/600x500/cccccc/666666?text=${encodeURIComponent(product.name + ' - ' + (selectedColor?.name || 'Imagen'))}`;
                  }}
                />
              ) : (
                <div style={{ 
                  width: '100%', 
                  height: '500px', 
                  background: '#f7fafc', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#718096'
                }}>
                  Imagen no disponible
                </div>
              )}
            </div>
            
            {/* Miniaturas */}
            {currentImages.length > 1 && (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {currentImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(index)}
                    style={{
                      width: '60px',
                      height: '60px',
                      border: selectedImage === index ? '2px solid #e53e3e' : '2px solid #e2e8f0',
                      borderRadius: '5px',
                      overflow: 'hidden',
                      background: 'none',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <img 
                      src={image?.startsWith('/') ? process.env.PUBLIC_URL + image : image} 
                      alt={`${product.name} ${index + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = `https://placehold.co/60x60/cccccc/666666?text=Vista+${index + 1}`;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#2d3748' }}>{product.name}</h1>
            <div style={{ color: '#718096', fontSize: '1.1rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
              {product.brand}
            </div>
            
            {/* Precio */}
            <div style={{ marginBottom: '1.5rem' }}>
              {product.originalPrice > product.price ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e53e3e' }}>
                    ${product.price.toFixed(2)}
                  </span>
                  <span style={{ fontSize: '1.5rem', color: '#718096', textDecoration: 'line-through' }}>
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span style={{
                    background: '#e53e3e',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '15px',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}>
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </div>
              ) : (
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e53e3e' }}>
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            <div style={{ marginBottom: '2rem', lineHeight: '1.6', color: '#4a5568' }}>
              <p>{product.description}</p>
            </div>

            {/* Selección de color - MOSTRAR TODOS LOS COLORES */}
            {product.colors && product.colors.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ 
                  marginBottom: '1rem', 
                  color: '#2d3748',
                  fontSize: '1.1rem',
                  fontWeight: '600'
                }}>
                  Color: <span style={{ 
                    color: '#718096', 
                    fontSize: '0.9rem',
                    fontWeight: 'normal'
                  }}>
                    ({product.colors.length} opciones disponibles)
                  </span>
                </h4>
                
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  gap: '0.8rem',
                  marginBottom: '1rem'
                }}>
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => handleColorSelect(color)}
                      style={{
                        padding: '12px 15px',
                        border: selectedColor?.name === color.name 
                          ? '2px solid #e53e3e' 
                          : '1px solid #d1d5db',
                        background: selectedColor?.name === color.name 
                          ? '#fef2f2' 
                          : 'white',
                        color: selectedColor?.name === color.name 
                          ? '#e53e3e' 
                          : '#374151',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: selectedColor?.name === color.name ? '600' : '500',
                        fontSize: '0.95rem',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        justifyContent: 'flex-start'
                      }}
                    >
                      {/* Círculo de color */}
                      <div 
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          backgroundColor: color.value,
                          border: color.value === '#FFFFFF' || color.value === '#FEF3C7' 
                            ? '1px solid #d1d5db' 
                            : 'none',
                          flexShrink: 0
                        }}
                      ></div>
                      
                      {/* Nombre del color */}
                      <span style={{
                        textAlign: 'left',
                        flex: 1
                      }}>
                        {color.name}
                      </span>
                      
                      {/* Checkmark cuando está seleccionado */}
                      {selectedColor?.name === color.name && (
                        <span style={{ 
                          color: '#e53e3e',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          flexShrink: 0
                        }}>
                          ✓
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                
                {/* Información sobre el color seleccionado */}
                {selectedColor && selectedColor.images && (
                  <div style={{
                    padding: '12px',
                    background: '#f8fafc',
                    borderRadius: '6px',
                    borderLeft: '3px solid #3b82f6',
                    marginTop: '10px'
                  }}>
                    <p style={{ 
                      margin: 0, 
                      fontSize: '0.9rem',
                      color: '#1e40af',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span style={{ fontSize: '1rem' }}>🎨</span>
                      <span>
                        Color seleccionado: <strong>{selectedColor.name}</strong> - 
                        {selectedColor.images.length} {selectedColor.images.length === 1 ? 'imagen disponible' : 'imágenes disponibles'}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Selección de talla */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ 
                marginBottom: '1rem', 
                color: '#2d3748',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                Selecciona tu talla:
              </h4>
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(50px, 1fr))',
                gap: '0.8rem'
              }}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => handleSizeSelect(size)}
                    style={{
                      width: '100%',
                      height: '50px',
                      border: selectedSize === size 
                        ? '2px solid #e53e3e' 
                        : '1px solid #d1d5db',
                      background: selectedSize === size 
                        ? '#e53e3e' 
                        : 'white',
                      color: selectedSize === size 
                        ? 'white' 
                        : '#374151',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '1rem',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedSize !== size) {
                        e.target.style.borderColor = '#9ca3af';
                        e.target.style.backgroundColor = '#f9fafb';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedSize !== size) {
                        e.target.style.borderColor = '#d1d5db';
                        e.target.style.backgroundColor = 'white';
                      }
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Características */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ 
                marginBottom: '1rem', 
                color: '#2d3748',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                Características:
              </h4>
              <ul style={{ 
                listStyle: 'none', 
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}>
                {product.features.map((feature, index) => (
                  <li 
                    key={index} 
                    style={{ 
                      padding: '12px',
                      background: '#f8fafc',
                      borderRadius: '6px',
                      color: '#374151',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <span style={{ 
                      color: '#e53e3e', 
                      fontSize: '1.2rem',
                      fontWeight: 'bold'
                    }}>
                      ✓
                    </span> 
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resumen de selección - MEJORADO */}
            {(selectedColor || selectedSize) && (
              <div style={{ 
                background: 'linear-gradient(135deg, #f0fff4 0%, #dcfce7 100%)', 
                padding: '1.5rem', 
                borderRadius: '10px', 
                marginBottom: '1.5rem',
                border: '1px solid #86efac',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
              }}>
                <h4 style={{ 
                  margin: '0 0 1rem 0', 
                  color: '#2d3748',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span style={{
                    background: '#10b981',
                    color: 'white',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.9rem'
                  }}>
                    ✓
                  </span>
                  Tu selección:
                </h4>
                
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}>
                  {selectedColor && (
                    <div>
                      <strong style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: '#374151',
                        fontSize: '0.9rem'
                      }}>
                        Color:
                      </strong>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px',
                        padding: '10px',
                        background: 'white',
                        borderRadius: '8px',
                        border: '1px solid #d1fae5'
                      }}>
                        <div 
                          style={{
                            width: '25px',
                            height: '25px',
                            borderRadius: '50%',
                            backgroundColor: selectedColor.value,
                            border: selectedColor.value === '#FFFFFF' 
                              ? '1px solid #d1d5db' 
                              : 'none',
                            flexShrink: 0
                          }}
                        ></div>
                        <div>
                          <span style={{ 
                            fontWeight: '600',
                            color: '#374151'
                          }}>
                            {selectedColor.name}
                          </span>
                          {selectedColor.images && selectedColor.images.length > 0 && (
                            <div style={{
                              fontSize: '0.8rem',
                              color: '#6b7280',
                              marginTop: '2px'
                            }}>
                              {selectedColor.images.length} imágenes
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {selectedSize && (
                    <div>
                      <strong style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        color: '#374151',
                        fontSize: '0.9rem'
                      }}>
                        Talla:
                      </strong>
                      <div style={{ 
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)',
                        color: 'white',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        fontSize: '1.3rem',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                      }}>
                        {selectedSize}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Acciones */}
            <div style={{ 
              display: 'flex', 
              gap: '1rem',
              position: 'sticky',
              bottom: '20px',
              background: 'white',
              padding: '1rem',
              borderRadius: '10px',
              boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.05)',
              marginTop: '1rem'
            }}>
              <button 
                onClick={handleAddToCart}
                style={{
                  flex: 2,
                  padding: '16px',
                  background: !selectedSize || !selectedColor 
                    ? '#e5e7eb' 
                    : 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)',
                  color: !selectedSize || !selectedColor ? '#9ca3af' : 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: !selectedSize || !selectedColor ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  fontSize: '1.1rem',
                  transition: 'all 0.3s ease',
                  boxShadow: !selectedSize || !selectedColor 
                    ? 'none' 
                    : '0 4px 12px rgba(229, 62, 62, 0.3)'
                }}
                disabled={!selectedSize || !selectedColor}
                onMouseEnter={(e) => {
                  if (selectedSize && selectedColor) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 15px rgba(229, 62, 62, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedSize && selectedColor) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(229, 62, 62, 0.3)';
                  }
                }}
              >
                {!selectedSize ? 'Selecciona una talla' : 
                 !selectedColor ? 'Selecciona un color' : 
                 '🛒 Agregar al Carrito'}
              </button>
              
              <button 
                onClick={handleBackToCatalog}
                style={{
                  flex: 1,
                  padding: '16px',
                  background: 'transparent',
                  border: '2px solid #e53e3e',
                  color: '#e53e3e',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#e53e3e';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#e53e3e';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                ← Seguir Comprando
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProductoDetalle;
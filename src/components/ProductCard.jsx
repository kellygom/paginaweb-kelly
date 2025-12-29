import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [imageError, setImageError] = useState(false);
  
  // Función para obtener la primera imagen disponible
  const getProductImage = () => {
    if (product.colors && product.colors.length > 0) {
      const firstColor = product.colors[0];
      if (firstColor.images && firstColor.images.length > 0) {
        const image = firstColor.images[0];
        if (image.startsWith('/')) {
          return process.env.PUBLIC_URL + image;
        }
        return image;
      }
    }
    
    return `https://placehold.co/400x400/cccccc/666666?text=${encodeURIComponent(product.name.substring(0, 20))}`;
  };

  const productImage = getProductImage();
  
  const handleImageError = (e) => {
    console.warn(`Error cargando imagen para: ${product.name}`);
    setImageError(true);
    e.target.src = `https://placehold.co/400x400/cccccc/666666?text=${encodeURIComponent(product.name.substring(0, 20))}`;
  };

  const calculateDiscount = () => {
    if (product.originalPrice && product.originalPrice > product.price) {
      return Math.round((1 - product.price / product.originalPrice) * 100);
    }
    return 0;
  };

  const discount = calculateDiscount();

  // Función para obtener descripción corta
  const getShortDescription = () => {
    if (product.shortDescription) {
      return product.shortDescription;
    }
    
    // Descripciones genéricas según categoría/género
    if (product.gender === 'dama') {
      if (product.category === 'dama-tacones') {
        return 'Calzado elaborado en sintético y diseñado para ocasiones especiales';
      } else if (product.category === 'dama-sandalias') {
        return 'Sandalias cómodas y elegantes para el día a día';
      } else if (product.category === 'dama-deportivos') {
        return 'Zapatillas deportivas con tecnología de alto rendimiento';
      } else {
        return 'Calzado casual y elegante para mujer';
      }
    } else if (product.gender === 'caballero') {
      if (product.category === 'caballero-deportivos') {
        return 'Zapatillas deportivas con máxima amortiguación';
      } else {
        return 'Calzado formal y casual para caballero';
      }
    }
    
    return 'Calzado de calidad con materiales premium';
  };

  // Formatear precio
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="product-card" style={{
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      <Link to={`/producto/${product.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
        <div className="product-image-container" style={{ position: 'relative' }}>
          <img
            src={productImage}
            alt={product.name}
            onError={handleImageError}
            loading="lazy"
            style={{
              width: '100%',
              height: '250px',
              objectFit: 'cover',
              display: 'block'
            }}
          />
          
          {discount > 0 && (
            <span style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              backgroundColor: '#e53e3e',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              zIndex: 2
            }}>
              -{discount}%
            </span>
          )}
        </div>
        
        <div className="product-info" style={{ 
          padding: '15px', 
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Nombre del producto */}
          <h3 className="product-name" style={{ 
            margin: '0 0 8px 0', 
            fontSize: '1.1rem',
            color: '#2d3748',
            height: 'auto',
            overflow: 'hidden',
            lineHeight: '1.3',
            fontWeight: '600'
          }}>
            {product.name}
          </h3>
          
          {/* Descripción corta */}
          <p className="product-description" style={{ 
            margin: '0 0 10px 0', 
            fontSize: '0.85rem',
            color: '#718096',
            lineHeight: '1.4',
            flex: 1,
            minHeight: '40px'
          }}>
            {getShortDescription()}
          </p>
          
          {/* Precio */}
          <div className="product-price-container" style={{ 
            marginTop: 'auto',
            paddingTop: '10px',
            borderTop: '1px solid #f1f5f9'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ 
                  fontSize: '1.3rem', 
                  fontWeight: 'bold',
                  color: '#e53e3e'
                }}>
                  $ {formatPrice(product.price)}
                </span>
                
                {product.originalPrice && product.originalPrice > product.price && (
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: '4px' }}>
                    <span style={{ 
                      fontSize: '0.9rem',
                      color: '#94a3b8',
                      textDecoration: 'line-through',
                      marginRight: '8px'
                    }}>
                      $ {formatPrice(product.originalPrice)}
                    </span>
                    <span style={{
                      fontSize: '0.75rem',
                      color: '#e53e3e',
                      background: '#fee2e2',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontWeight: '600'
                    }}>
                      Ahorras ${formatPrice(product.originalPrice - product.price)}
                    </span>
                  </div>
                )}
              </div>
              
              {/* Marca */}
              <div style={{
                fontSize: '0.8rem',
                color: '#475569',
                fontWeight: '600',
                textTransform: 'uppercase',
                padding: '4px 8px',
                background: '#f8fafc',
                borderRadius: '4px'
              }}>
                {product.brand}
              </div>
            </div>
          </div>
          
          {/* Colores disponibles */}
          {product.colors && product.colors.length > 0 && (
            <div className="color-options-preview" style={{ 
              display: 'flex', 
              alignItems: 'center',
              gap: '6px',
              marginTop: '12px',
              paddingTop: '10px',
              borderTop: '1px solid #f1f5f9'
            }}>
              <span style={{
                fontSize: '0.8rem',
                color: '#64748b',
                marginRight: '5px'
              }}>
                Colores:
              </span>
              {product.colors.slice(0, 4).map((color, index) => (
                <span
                  key={index}
                  className="color-dot"
                  style={{ 
                    width: '16px', 
                    height: '16px', 
                    borderRadius: '50%',
                    backgroundColor: color.value,
                    border: color.value === '#FFFFFF' ? '1px solid #e2e8f0' : 'none',
                    display: 'block',
                    cursor: 'pointer'
                  }}
                  title={color.name}
                />
              ))}
              
              {product.colors.length > 4 && (
                <span style={{ 
                  fontSize: '0.75rem',
                  color: '#64748b',
                  marginLeft: '5px'
                }}>
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
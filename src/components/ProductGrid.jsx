import React, { useMemo, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';
import { products } from '../data/products';

// Función helper reutilizable - CON MEJOR MANEJO DE ERRORES
const getProductsByCategory = (category, productsList = products) => {
  // Verificar que productsList sea un array
  if (!Array.isArray(productsList)) {
    console.error('productsList no es un array:', productsList);
    return [];
  }
  
  if (!productsList || productsList.length === 0) {
    return [];
  }
  
  let result = productsList.filter(product => 
    product && product.id && product.name
  );
  
  if (category && category !== 'all') {
    if (category === 'caballero' || category === 'dama') {
      // Filtrar por género completo
      result = result.filter(product => product.gender === category);
    } else {
      // Filtrar por categoría específica
      result = result.filter(product => product.category === category);
    }
  }
  
  return result;
};

const ProductGrid = React.memo(({ limit, category = 'all' }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const renderCount = useRef(0);
  renderCount.current++;

  // ✅ Versión optimizada con la función helper - CON VERIFICACIÓN
  const filteredProducts = useMemo(() => {
    try {
      return getProductsByCategory(category, products);
    } catch (error) {
      console.error('Error al filtrar productos:', error);
      return [];
    }
  }, [category]); // products no necesita estar aquí si es import estático

  const handleViewDetails = useCallback((productId) => {
    navigate(`/producto/${productId}`);
  }, [navigate]);

  const handleAddToCart = useCallback((product) => {
    const { name, colors, sizes } = product;
    const firstSize = sizes && sizes.length > 0 ? sizes[0] : null;
    const firstColor = colors && colors.length > 0 ? colors[0].name : '';

    if (!firstSize) {
      alert('Este producto no tiene tallas disponibles');
      return;
    }

    const productToAdd = {
      ...product,
      selectedColor: firstColor,
      selectedColorValue: colors?.[0]?.value || '',
      selectedImage: colors?.[0]?.images?.[0] || "/images/placeholder-shoe.jpg"
    };

    addToCart(productToAdd, firstSize, 1, firstColor);
    alert(`${name} agregado al carrito!`);
  }, [addToCart]);

  if (!filteredProducts || filteredProducts.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem',
        color: '#718096'
      }}>
        <p style={{ fontSize: '1.1rem' }}>No se encontraron productos en esta categoría.</p>
        <button 
          onClick={() => window.location.reload()}
          style={{
            marginTop: '1rem',
            padding: '10px 20px',
            background: '#e53e3e',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Recargar página
        </button>
      </div>
    );
  }

  // Aplicar límite si se especifica
  const displayProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  return (
    <div style={{ 
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '1.5rem',
      padding: '1rem 0'
    }}>
      {displayProducts.map((product, index) => (
        <ProductCard 
          key={`product-${product.id}-${index}-${category}`}
          product={product}
          onViewDetails={handleViewDetails}
          onAddToCart={handleAddToCart}
        />
      ))}
    </div>
  );
}, (prevProps, nextProps) => {
  return prevProps.limit === nextProps.limit &&
         prevProps.category === nextProps.category;
});

export default ProductGrid;
import React, { useState, useCallback, useRef } from 'react';
import ProductGrid from '../components/ProductGrid';
import { categories } from '../data/products';

const Catalogo = React.memo(() => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState(null);
  const renderCount = useRef(0);
  renderCount.current++;

  // Función para obtener subcategorías por género
  const getSubcategoriesByGender = (gender) => {
    return categories.filter(cat => cat.parent === gender);
  };

  const genderCategories = categories.filter(cat => cat.type === 'gender');
  const subcategories = selectedGender ? getSubcategoriesByGender(selectedGender) : [];

  const handleGenderSelect = useCallback((genderId) => {
    setSelectedGender(genderId);
    setSelectedCategory(genderId); // Mostrar TODOS los productos del género
  }, []);

  const handleSubcategorySelect = useCallback((subcategoryId) => {
    setSelectedCategory(subcategoryId); // Filtrar por subcategoría específica
  }, []);

  const handleAllProducts = useCallback(() => {
    setSelectedGender(null);
    setSelectedCategory('all');
  }, []);

  const handleShowAllGender = useCallback(() => {
    // Mostrar todos los productos del género seleccionado (sin filtrar por subcategoría)
    setSelectedCategory(selectedGender);
  }, [selectedGender]);

  return (
    <div style={{ padding: '0 0 2rem 0', minHeight: '80vh' }}>
      {/* Banner del Catálogo con Imagen */}
      <div style={{
        position: 'relative',
        height: '400px',
        overflow: 'hidden',
        marginBottom: '3rem'
      }}>
        {/* Imagen de fondo */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url("/images/catalogo-banner.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}></div>
        
        {/* Overlay oscuro para mejor legibilidad */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%)'
        }}></div>
        
        {/* Contenido del banner */}
        <div style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          zIndex: 2
        }}>
          <div className="container">
            <h1 style={{ 
              fontSize: '3.5rem', 
              marginBottom: '1rem', 
              fontWeight: 'bold',
              textShadow: '2px 2px 8px rgba(0,0,0,0.7)'
            }}>
              Catálogo de Calzado
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '2.5rem',
              opacity: 0.95,
              textShadow: '1px 1px 4px rgba(0,0,0,0.5)'
            }}>
              Descubre nuestra exclusiva colección para dama y caballero
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              flexWrap: 'wrap'
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '1.2rem 2rem',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <div style={{ fontSize: '2.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>12+</div>
                <div style={{ fontSize: '1rem' }}>Modelos Únicos</div>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '1.2rem 2rem',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <div style={{ fontSize: '2.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>2</div>
                <div style={{ fontSize: '1rem' }}>Géneros</div>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.15)',
                padding: '1.2rem 2rem',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <div style={{ fontSize: '2.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>6</div>
                <div style={{ fontSize: '1rem' }}>Categorías</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Filtro por Género */}
        <div style={{ 
          marginBottom: '2rem',
          padding: '1.5rem',
          background: '#f7fafc',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ 
            marginBottom: '1rem', 
            color: '#2d3748',
            textAlign: 'center',
            fontSize: '1.4rem',
            fontWeight: '600'
          }}>
            🎯 Selecciona el género:
          </h3>
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={handleAllProducts}
              style={{
                padding: '12px 24px',
                border: selectedCategory === 'all' ? '2px solid #e53e3e' : '2px solid #e2e8f0',
                background: selectedCategory === 'all' ? '#e53e3e' : 'white',
                color: selectedCategory === 'all' ? 'white' : '#2d3748',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              👥 Todos los Productos
            </button>
            
            {genderCategories.map(gender => (
              <button
                key={gender.id}
                onClick={() => handleGenderSelect(gender.id)}
                style={{
                  padding: '12px 24px',
                  border: selectedGender === gender.id ? '2px solid #e53e3e' : '2px solid #e2e8f0',
                  background: selectedGender === gender.id ? '#e53e3e' : 'white',
                  color: selectedGender === gender.id ? 'white' : '#2d3748',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              >
                {gender.id === 'caballero' ? '👨 Caballero' : '👩 Dama'}
              </button>
            ))}
          </div>
        </div>

        {/* Subcategorías (solo se muestra cuando hay un género seleccionado) */}
        {selectedGender && subcategories.length > 0 && (
          <div style={{ 
            marginBottom: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #fed7e2 0%, #fbb6ce 100%)',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            border: '1px solid #fbb6ce'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <h3 style={{ 
                margin: 0,
                color: '#2d3748',
                fontSize: '1.3rem',
                fontWeight: '600'
              }}>
                {selectedGender === 'caballero' ? '🏃 Filtros para Caballero' : '💃 Filtros para Dama'}
              </h3>
              
              {/* Botón "Ver Todos" */}
              <button
                onClick={handleShowAllGender}
                style={{
                  padding: '8px 16px',
                  border: selectedCategory === selectedGender ? '2px solid #e53e3e' : '2px solid #e53e3e',
                  background: selectedCategory === selectedGender ? '#e53e3e' : 'transparent',
                  color: selectedCategory === selectedGender ? 'white' : '#e53e3e',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
              >
                {selectedCategory === selectedGender ? '✓ Todos' : 'Ver Todos'}
              </button>
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '0.8rem', 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              {subcategories.map(subcategory => (
                <button
                  key={subcategory.id}
                  onClick={() => handleSubcategorySelect(subcategory.id)}
                  style={{
                    padding: '10px 20px',
                    border: selectedCategory === subcategory.id ? '2px solid #e53e3e' : '2px solid #cbd5e0',
                    background: selectedCategory === subcategory.id ? '#e53e3e' : 'white',
                    color: selectedCategory === subcategory.id ? 'white' : '#2d3748',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                  }}
                >
                  {subcategory.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mensaje informativo */}
        {selectedGender && (
          <div style={{ 
            textAlign: 'center', 
            marginBottom: '2rem',
            padding: '1rem',
            background: '#e6fffa',
            borderRadius: '8px',
            border: '1px solid #81e6d9'
          }}>
            <p style={{ 
              margin: 0, 
              color: '#234e52',
              fontWeight: '500'
            }}>
              {selectedCategory === selectedGender 
                ? `📦 Mostrando TODOS los productos de ${selectedGender === 'caballero' ? 'caballero' : 'dama'}`
                : `📦 Mostrando ${categories.find(cat => cat.id === selectedCategory)?.name?.toLowerCase()} de ${selectedGender === 'caballero' ? 'caballero' : 'dama'}`
              }
            </p>
          </div>
        )}

        {/* Product Grid */}
        <ProductGrid category={selectedCategory} />
      </div>
    </div>
  );
});

export default Catalogo;
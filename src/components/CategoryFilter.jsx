import React, { useCallback, useRef } from 'react';

const CategoryFilter = React.memo(({ categories, selectedCategory, onCategoryChange }) => {
  const renderCount = useRef(0);
  renderCount.current++;

  const handleCategoryChange = useCallback((categoryId) => {
    onCategoryChange(categoryId);
  }, [onCategoryChange]);

  return (
    <div style={{ 
      marginBottom: '2rem',
      padding: '1.5rem',
      background: '#f7fafc',
      borderRadius: '8px'
    }}>
      <h3 style={{ 
        marginBottom: '1rem', 
        color: '#2d3748',
        textAlign: 'center'
      }}>
        Filtrar por categoría:
      </h3>
      <div style={{ 
        display: 'flex', 
        gap: '0.8rem', 
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => handleCategoryChange(category.id)}
            style={{
              padding: '10px 20px',
              border: selectedCategory === category.id ? '2px solid #e53e3e' : '2px solid #e2e8f0',
              background: selectedCategory === category.id ? '#e53e3e' : 'white',
              color: selectedCategory === category.id ? 'white' : '#2d3748',
              borderRadius: '25px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.9rem',
              transition: 'none'
            }}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}, (prevProps, nextProps) => {
  // Solo re-render si cambian las props relevantes
  return prevProps.selectedCategory === nextProps.selectedCategory &&
         prevProps.categories === nextProps.categories;
});

export default CategoryFilter;
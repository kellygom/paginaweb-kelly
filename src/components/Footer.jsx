import React from 'react';

const Footer = React.memo(() => {
  return (
    <footer style={{
      backgroundColor: '#2d3748',
      color: 'white',
      padding: '2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Kellyg Shoes</h3>
            <p style={{ color: '#cbd5e0', lineHeight: '1.5' }}>
              Tu tienda de confianza para el mejor calzado deportivo y casual.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Enlaces Rápidos</h4>
            <ul style={{ listStyle: 'none', padding: 0, color: '#cbd5e0' }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="/" style={{ color: '#cbd5e0', textDecoration: 'none' }}>Inicio</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="/catalogo" style={{ color: '#cbd5e0', textDecoration: 'none' }}>Catálogo</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Contacto</h4>
            <p style={{ color: '#cbd5e0', marginBottom: '0.5rem' }}>📧 kellygshoes@gmail.com</p>
            <p style={{ color: '#cbd5e0' }}>📞 +57 300 231 0620</p>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid #4a5568',
          paddingTop: '1rem',
          textAlign: 'center',
          color: '#cbd5e0'
        }}>
          <p>&copy; 2018 Kellyg Shoes. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
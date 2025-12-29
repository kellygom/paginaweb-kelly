import React from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';

const Home = () => {
  return (
    <div>
      <Hero />
      <section className="featured-products">
        <div className="container">
          <h2>Productos Destacados</h2>
          <ProductGrid limit={4} />
        </div>
      </section>
    </div>
  );
};

export default React.memo(Home);
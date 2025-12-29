import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/hero.css';

const Hero = React.memo(() => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  const navigate = useNavigate();
  
  const slides = [
    {
      image: "/images/hero/banner1.jpg",
      fallbackImage: "https://via.placeholder.com/1200x600/4A5568/FFFFFF?text=Kellyg+Shoes+2024",
      title: "Nueva Colección 2024",
      subtitle: "Descubre los mejores diseños en calzado deportivo",
      buttonText: "Ver Colección",
      buttonLink: "/catalogo"
    },
    {
      image: "/images/hero/banner2.jpg",
      fallbackImage: "https://via.placeholder.com/1200x600/2D3748/FFFFFF?text=Hasta+30%+Descuento", 
      title: "Hasta 30% de Descuento",
      subtitle: "Aprovecha nuestras ofertas especiales",
      buttonText: "Comprar Ahora",
      buttonLink: "/catalogo"
    }
  ];

  const handleImageError = useCallback((index) => {
    setImageErrors(prev => ({ ...prev, [index]: true }));
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleNavigation = useCallback((path) => {
    navigate(path);
  }, [navigate]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  const getSlideImage = useCallback((slide, index) => {
    return imageErrors[index] ? slide.fallbackImage : slide.image;
  }, [imageErrors]);

  return (
    <section className="hero">
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ 
              backgroundImage: `url(${getSlideImage(slide, index)})` 
            }}
          >
            {/* Imagen real para detectar errores */}
            <img 
              src={slide.image}
              alt=""
              style={{ display: 'none' }}
              onError={() => handleImageError(index)}
            />
            
            <div className="hero-content">
              <div className="container">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <button 
                  onClick={() => handleNavigation(slide.buttonLink)}
                  className="btn btn-primary hero-btn"
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  );
});

export default Hero;
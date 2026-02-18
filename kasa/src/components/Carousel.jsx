import { useState } from 'react';
import '../scss/components/_carousel.scss';

function Carousel({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % pictures.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + pictures.length) % pictures.length);
  };

  return (
    <div className="carousel">
      <img src={pictures[currentIndex]} alt="Logement" className="carousel-img" />
      
      {pictures.length > 1 && (
        <>
          <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
          <button className="carousel-btn next" onClick={nextSlide}>›</button>
          <div className="carousel-counter">
            {currentIndex + 1}/{pictures.length}
          </div>
        </>
      )}
    </div>
  );
}

export default Carousel;

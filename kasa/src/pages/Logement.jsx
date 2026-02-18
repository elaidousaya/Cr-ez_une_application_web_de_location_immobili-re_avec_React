import { useState, useEffect } from 'react';

import { useParams,Navigate } from 'react-router-dom';
import Carousel from '../components/Carousel';
import Accordion from '../components/Accordion';

function Logement() {
  const { id } = useParams();
  const [accommodation, setAccommodation] = useState(null);

const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/data/logements.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(item => item.id === id);
        setAccommodation(found);
      })
      .finally(() => { setIsLoading(false) });
  }, [id]);

  if (!accommodation) {
    if (isLoading) {
return <p>Chargement en cours...</p>
} else {
return <Navigate to="/404" replace />;
}

  }

  const renderRating = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : 'empty'}`}>
        ★
      </span>
    ));
  };

  return (
    <div className="detail-card">
      {/* Carrousel images */}
      <Carousel pictures={accommodation.pictures} />

      {/* Infos principales */}
      <div className="info-header">
        <div className="info-left">
          <h1>{accommodation.title}</h1>
          <p className="location">{accommodation.location}</p>
          <div className="tags">
            {accommodation.tags.map((tag, i) => (
              <span key={i} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="info-right">
          <div className="host-info">
            <p className="host-name">{accommodation.host.name}</p>
            <img src={accommodation.host.picture} alt={accommodation.host.name} className="host-pic" />
          </div>
          <div className="rating">
            {renderRating(parseInt(accommodation.rating))}
          </div>
        </div>
      </div>

      {/* Accordéons */}
      <div className="accordions">
        <Accordion title="Description">
          <p>{accommodation.description}</p>
        </Accordion>

        <Accordion title="Équipements">
          <ul>
            {accommodation.equipments.map((equip, i) => (
              <li key={i}>{equip}</li>
            ))}
          </ul>
        </Accordion>
      </div>
    </div>
  );
}

export default Logement;

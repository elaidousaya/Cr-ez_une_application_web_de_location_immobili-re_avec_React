import { useState } from 'react';

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapse">
      <div 
        className="collapse__header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2>{title}</h2>
        <i className={`collapse__arrow ${isOpen ? 'opened' : ''}`}></i>
      </div>
      <div className={`collapse__content ${isOpen ? 'open' : ''}`}>
        <p>{content}</p>
      </div>
    </div>
  );
}

export default Collapse;

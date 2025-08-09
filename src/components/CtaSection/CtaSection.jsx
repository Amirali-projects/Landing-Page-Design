import React from 'react';
import './CtaSection.css';

const CtaSection = () => {
  return (
    <div className="cta-section">
      <div className="cta-content">
        <h1>Join the Premier Healthcare Network</h1>
        <p>
          Connect with verified professionals and trusted facilities through our secure platform
        </p>
        <div className="cta-buttons">
          <button className="button-1">Hire Providers</button>
          <button className="button-2">Join Provider Network</button>
        </div>
      </div>
    </div>
  );
};

export default CtaSection;

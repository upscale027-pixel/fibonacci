import React, { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Reveal text animation duration + delay to hold before fading out
    const timer = setTimeout(() => {
      setFadeOut(true);
      // Wait for fade out animation to finish before removing from DOM
      setTimeout(() => setLoading(false), 800); 
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className={`preloader-overlay ${fadeOut ? 'fade-out' : ''}`}>
      <div className="preloader-topography"></div>
      <div className="preloader-text-container">
        <h1 className="preloader-typography">
          <span className="word-reveal">
            <span>Fibonacci</span>
          </span>
          <span className="word-reveal">
            <span>Institute</span>
          </span>
        </h1>
      </div>
    </div>
  );
};

export default Preloader;

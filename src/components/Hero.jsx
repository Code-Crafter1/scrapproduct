// import React from 'react';
// import '../styles/Hero.css';

// const Hero = () => {
//   return (
//     <section className="hero" id="hero">
//       <h2>Transforming Scrap Into Memories</h2>
//       <p>
//         We take your old & memorable items and turn them into beautiful, personalized creations. Save memories & promote sustainability with Divya.
//       </p>
//       <button>Get Started</button>
//     </section>
//   );
// };

// export default Hero;

import React, { useEffect, useState } from 'react';
import '../styles/Hero.css';

const images = [
  "/images/hero1.png",  // Place your local image files inside public/images
  "/images/hero2.png",
  "/images/hero3.png",
  "/images/hero4.png"
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      id="hero"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <div className="hero-overlay">
        <h2>Transforming Scrap Into Memories</h2>
        <p>
          We take your old & memorable items and turn them into beautiful, personalized creations.
          Save memories & promote sustainability with Divya.
        </p>
        <button>Get Started</button>
      </div>
    </section>
  );
};

export default Hero;

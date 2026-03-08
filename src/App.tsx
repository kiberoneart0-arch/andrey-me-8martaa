import { useEffect, useState, useCallback } from 'react';
import './App.css';

interface Petal {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  speed: number;
  swaySpeed: number;
  swayAmount: number;
  color: string;
}

function App() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [showText, setShowText] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const colors = [
    '#ffb6c1', // light pink
    '#ffc0cb', // pink
    '#ff69b4', // hot pink
    '#ff1493', // deep pink
    '#db7093', // pale violet red
    '#ff91a4', // salmon pink
  ];

  const createPetal = useCallback((id: number, startFromTop: boolean = true): Petal => {
    return {
      id,
      x: Math.random() * 100,
      y: startFromTop ? -10 : Math.random() * 100,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.8,
      opacity: 0.6 + Math.random() * 0.4,
      speed: 0.3 + Math.random() * 0.5,
      swaySpeed: 0.02 + Math.random() * 0.03,
      swayAmount: 0.5 + Math.random() * 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }, []);

  // Initialize petals
  useEffect(() => {
    const initialPetals: Petal[] = [];
    for (let i = 0; i < 60; i++) {
      initialPetals.push(createPetal(i, false));
    }
    setPetals(initialPetals);

    // Show text with delay
    setTimeout(() => setShowText(true), 500);
    setTimeout(() => setShowHearts(true), 1500);
  }, [createPetal]);

  // Animate petals
  useEffect(() => {
    let animationId: number;
    let time = 0;

    const animate = () => {
      time += 1;
      setPetals(prevPetals => 
        prevPetals.map(petal => {
          let newY = petal.y + petal.speed;
          let newX = petal.x + Math.sin(time * petal.swaySpeed + petal.id) * petal.swayAmount * 0.1;
          let newRotation = petal.rotation + 0.5;

          // Reset petal when it goes below screen
          if (newY > 105) {
            return createPetal(petal.id, true);
          }

          // Keep x within bounds
          if (newX < -5) newX = 105;
          if (newX > 105) newX = -5;

          return {
            ...petal,
            x: newX,
            y: newY,
            rotation: newRotation,
          };
        })
      );
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [createPetal]);

  // Generate heart particles
  const generateHearts = () => {
    const hearts = [];
    for (let i = 0; i < 20; i++) {
      const left = Math.random() * 100;
      const delay = Math.random() * 3;
      const duration = 2 + Math.random() * 2;
      hearts.push(
        <div
          key={i}
          className="floating-heart"
          style={{
            left: `${left}%`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        >
          💕
        </div>
      );
    }
    return hearts;
  };

  return (
    <div className="mothers-day-container">
      {/* Background gradient */}
      <div className="background-gradient" />
      
      {/* Floating hearts */}
      {showHearts && (
        <div className="hearts-container">
          {generateHearts()}
        </div>
      )}

      {/* Rose petals */}
      <div className="petals-container">
        {petals.map(petal => (
          <div
            key={petal.id}
            className="petal"
            style={{
              left: `${petal.x}%`,
              top: `${petal.y}%`,
              transform: `rotate(${petal.rotation}deg) scale(${petal.scale})`,
              opacity: petal.opacity,
              backgroundColor: petal.color,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="content">
        <div className={`message-card ${showText ? 'visible' : ''}`}>
          <div className="roses-decoration top">
            <span className="rose">🌹</span>
            <span className="rose">🌹</span>
            <span className="rose">🌹</span>
          </div>
          
          <h1 className="main-title">
            <span className="line1">Мама,</span>
            <span className="line2">я тебя люблю!</span>
          </h1>
          
          <div className="divider">
            <span className="heart">💖</span>
          </div>
          
          <p className="subtitle">С 8 Марта!</p>
          
          <div className="roses-decoration bottom">
            <span className="rose">🌹</span>
            <span className="rose">🌹</span>
            <span className="rose">🌹</span>
          </div>
        </div>

        {/* Ground petals pile effect */}
        <div className="ground-petals">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`ground-${i}`}
              className="ground-petal"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: `${Math.random() * 15}%`,
                transform: `rotate(${Math.random() * 360}deg) scale(${0.4 + Math.random() * 0.5})`,
                backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                opacity: 0.7 + Math.random() * 0.3,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

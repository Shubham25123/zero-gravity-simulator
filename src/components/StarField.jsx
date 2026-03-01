/**
 * StarField.jsx
 *
 * Pure CSS animated star field rendered behind the physics canvas.
 * Uses randomly positioned divs — no canvas, no JS animation loop.
 */

import React, { useMemo } from 'react';

const StarField = () => {
  // Generate star positions once — memo so they don't re-randomise on re-render
  const stars = useMemo(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id:      i,
      x:       Math.random() * 100,
      y:       Math.random() * 100,
      size:    Math.random() * 2.5 + 0.5,
      delay:   Math.random() * 4,
      dur:     Math.random() * 3 + 2,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left:    `${s.x}%`,
            top:     `${s.y}%`,
            width:   `${s.size}px`,
            height:  `${s.size}px`,
            opacity: s.opacity,
            animation: `star-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* Subtle nebula blobs */}
      <div
        className="absolute rounded-full"
        style={{
          width: '600px', height: '600px',
          left: '-150px', top: '-150px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '500px', height: '500px',
          right: '-100px', bottom: '-100px',
          background: 'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '400px', height: '400px',
          left: '40%', top: '30%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
    </div>
  );
};

export default StarField;

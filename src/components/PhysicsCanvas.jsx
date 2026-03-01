/**
 * PhysicsCanvas.jsx
 *
 * Full-screen canvas that Matter.js renders into.
 * Keeps a subtle grid overlay for the "space" aesthetic.
 */

import React from 'react';

const PhysicsCanvas = ({ canvasRef }) => {
  return (
    <div className="absolute inset-0 z-0">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Matter.js canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ display: 'block' }}
      />
    </div>
  );
};

export default PhysicsCanvas;

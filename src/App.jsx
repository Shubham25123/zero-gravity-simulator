/**
 * App.jsx
 *
 * Root component. Wires the physics hook to the UI layer.
 * PhysicsCanvas fills the screen; ControlPanel overlays it.
 */

import React, { useEffect, useRef } from 'react';
import { usePhysicsEngine }  from './hooks/usePhysicsEngine';
import PhysicsCanvas         from './components/PhysicsCanvas';
import ControlPanel          from './components/ControlPanel';
import StarField             from './components/StarField';

const App = () => {
  const {
    canvasRef,
    gravity,
    setGravity,
    toggleGravity,
    addBall,
    addBox,
    resetWorld,
    selectedBody,
    bodyCount,
  } = usePhysicsEngine();

  // Keyboard shortcuts for power users
  useEffect(() => {
    const handleKey = (e) => {
      switch (e.key) {
        case 'b': addBall(1);      break;
        case 'x': addBox(1);       break;
        case 'g': toggleGravity(); break;
        case 'r': resetWorld();    break;
        default: break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [addBall, addBox, toggleGravity, resetWorld]);

  return (
    <div className="w-full h-full relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 20% 50%, #0d1b3e 0%, #020817 60%, #000005 100%)' }}>

      {/* Animated star field behind everything */}
      <StarField />

      {/* Physics canvas — full screen */}
      <PhysicsCanvas canvasRef={canvasRef} />

      {/* HUD: top-left info */}
      <div className="fixed top-4 left-4 z-30 flex flex-col gap-2 pointer-events-none">
        {/* Gravity badge */}
        <div className="glass-panel rounded-xl px-4 py-2.5 flex items-center gap-3">
          <div className="text-xs text-white/40 uppercase tracking-wider">Gravity</div>
          <div className="font-mono text-lg font-black text-white">
            {gravity >= 0 ? '+' : ''}{gravity.toFixed(2)}
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="text-xs text-white/40 uppercase tracking-wider">
            {gravity === 0 ? '🌌 Zero-G'
              : gravity < 0 ? '⬆️ Anti-Grav'
              : gravity <= 1.1 ? '🌍 Normal'
              : '🔴 Heavy'}
          </div>
        </div>

        {/* Keyboard shortcuts hint */}
        <div className="glass-panel rounded-xl px-4 py-2 text-[10px] text-white/20 leading-relaxed">
          <span className="font-mono text-white/40">B</span> Ball ·{' '}
          <span className="font-mono text-white/40">X</span> Box ·{' '}
          <span className="font-mono text-white/40">G</span> Toggle G ·{' '}
          <span className="font-mono text-white/40">R</span> Reset
        </div>
      </div>

      {/* Right-pinned control panel */}
      <ControlPanel
        gravity={gravity}
        onGravityChange={setGravity}
        onAddBall={addBall}
        onAddBox={addBox}
        onToggleGravity={toggleGravity}
        onReset={resetWorld}
        selectedBody={selectedBody}
        bodyCount={bodyCount}
      />
    </div>
  );
};

export default App;

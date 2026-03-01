/**
 * ObjectControls.jsx
 *
 * Controls for spawning balls and boxes.
 * Includes a mass input and action buttons with color-coded spawn buttons.
 */

import React, { useState } from 'react';

const ObjectControls = ({ onAddBall, onAddBox, onToggleGravity, onReset }) => {
  const [mass, setMass] = useState(1);

  const handleMassChange = (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val > 0 && val <= 100) setMass(val);
  };

  return (
    <div className="space-y-4">

      {/* Mass input */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs font-medium text-white/50 uppercase tracking-widest">
            Mass (kg)
          </label>
          <span className="font-mono text-xs text-indigo-300 font-bold">{mass} kg</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="20"
          step="0.5"
          value={mass}
          onChange={handleMassChange}
          className="gravity-slider w-full"
          style={{
            background: `linear-gradient(to right,
              #6366f1 0%,
              #818cf8 ${((mass - 0.5) / 19.5) * 100}%,
              rgba(255,255,255,0.12) ${((mass - 0.5) / 19.5) * 100}%,
              rgba(255,255,255,0.12) 100%)`
          }}
        />
        <div className="flex justify-between text-[10px] text-white/30 font-mono">
          <span>Light (0.5)</span><span>Heavy (20)</span>
        </div>
      </div>

      {/* Spawn buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onAddBall(mass)}
          className="btn rounded-xl py-3 px-4 text-sm font-semibold text-white
            bg-gradient-to-br from-cyan-500 to-blue-500
            hover:from-cyan-400 hover:to-blue-400
            flex flex-col items-center gap-1"
          style={{ boxShadow: '0 4px 20px rgba(6,182,212,0.3)' }}
        >
          <span className="text-xl">⚽</span>
          <span>Add Ball</span>
        </button>
        <button
          onClick={() => onAddBox(mass)}
          className="btn rounded-xl py-3 px-4 text-sm font-semibold text-white
            bg-gradient-to-br from-violet-500 to-purple-600
            hover:from-violet-400 hover:to-purple-500
            flex flex-col items-center gap-1"
          style={{ boxShadow: '0 4px 20px rgba(139,92,246,0.3)' }}
        >
          <span className="text-xl">📦</span>
          <span>Add Box</span>
        </button>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onToggleGravity}
          className="btn rounded-xl py-2.5 px-3 text-xs font-semibold text-white
            bg-gradient-to-br from-emerald-500 to-teal-500
            hover:from-emerald-400 hover:to-teal-400
            flex items-center justify-center gap-1.5"
          style={{ boxShadow: '0 4px 16px rgba(16,185,129,0.25)' }}
        >
          <span>⚡</span> Toggle G
        </button>
        <button
          onClick={onReset}
          className="btn rounded-xl py-2.5 px-3 text-xs font-semibold text-white
            bg-gradient-to-br from-rose-500 to-pink-600
            hover:from-rose-400 hover:to-pink-500
            flex items-center justify-center gap-1.5"
          style={{ boxShadow: '0 4px 16px rgba(244,63,94,0.25)' }}
        >
          <span>🔄</span> Reset
        </button>
      </div>

    </div>
  );
};

export default ObjectControls;

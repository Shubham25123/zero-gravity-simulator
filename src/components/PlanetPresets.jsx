/**
 * PlanetPresets.jsx
 *
 * One-click gravity presets for popular celestial bodies.
 * Gravity values are normalised so Earth = 1.0 on the slider.
 */

import React from 'react';

const PRESETS = [
  {
    label: '☀️ Sun',
    gravity: 2.0,
    description: '274 m/s²',
    gradient: 'from-orange-500 to-yellow-400',
    shadow: 'rgba(251,146,60,0.4)',
  },
  {
    label: '🌍 Earth',
    gravity: 1.0,
    description: '9.8 m/s²',
    gradient: 'from-blue-500 to-cyan-400',
    shadow: 'rgba(59,130,246,0.4)',
  },
  {
    label: '🌙 Moon',
    gravity: 0.163,
    description: '1.6 m/s²',
    gradient: 'from-slate-400 to-slate-300',
    shadow: 'rgba(148,163,184,0.4)',
  },
  {
    label: '♃ Jupiter',
    gravity: 2.528,
    description: '24.8 m/s²',
    gradient: 'from-amber-600 to-orange-400',
    shadow: 'rgba(217,119,6,0.4)',
  },
  {
    label: '🚀 Zero-G',
    gravity: 0,
    description: '0 m/s²',
    gradient: 'from-violet-500 to-purple-400',
    shadow: 'rgba(139,92,246,0.4)',
  },
  {
    label: '⬆️ Anti-G',
    gravity: -1.0,
    description: '−9.8 m/s²',
    gradient: 'from-pink-500 to-rose-400',
    shadow: 'rgba(236,72,153,0.4)',
  },
];

const PlanetPresets = ({ onSelect, currentGravity }) => {
  return (
    <div className="space-y-2">
      <span className="text-xs font-medium text-white/50 uppercase tracking-widest block mb-3">
        Planet Presets
      </span>
      <div className="grid grid-cols-2 gap-2">
        {PRESETS.map((preset) => {
          const isActive = Math.abs(currentGravity - preset.gravity) < 0.01;
          return (
            <button
              key={preset.label}
              onClick={() => onSelect(preset.gravity)}
              className={`btn rounded-xl px-3 py-2.5 text-left transition-all duration-200
                bg-gradient-to-br ${preset.gradient} text-white
                ${isActive
                  ? 'ring-2 ring-white/50 scale-[1.03] brightness-110'
                  : 'opacity-70 hover:opacity-100'
                }`}
              style={{
                boxShadow: isActive ? `0 0 20px ${preset.shadow}` : 'none',
              }}
            >
              <div className="text-sm font-semibold leading-tight">{preset.label}</div>
              <div className="text-[10px] mt-0.5 font-mono opacity-80">{preset.description}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PlanetPresets;

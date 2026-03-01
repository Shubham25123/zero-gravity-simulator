/**
 * GravitySlider.jsx
 *
 * Range slider: −2 (anti-gravity) → 0 (zero-g) → 2 (heavy gravity).
 * Displays a real-time numeric readout with colour-coded label.
 */

import React from 'react';

const getGravityLabel = (value) => {
  if (value < -0.5) return { text: 'Anti-Gravity', color: '#a78bfa' };
  if (value < 0.15) return { text: 'Zero-G',       color: '#34d399' };
  if (value < 1.5)  return { text: 'Normal',        color: '#60a5fa' };
  return                    { text: 'Heavy',         color: '#fb923c' };
};

const GravitySlider = ({ gravity, onGravityChange }) => {
  const { text, color } = getGravityLabel(gravity);

  // Map slider value (−2…2) to a 0-100 percent for background gradient
  const pct = ((gravity + 2) / 4) * 100;
  const trackStyle = {
    background: `linear-gradient(to right,
      #3b82f6 0%,
      #8b5cf6 ${pct}%,
      rgba(255,255,255,0.12) ${pct}%,
      rgba(255,255,255,0.12) 100%)`,
  };

  return (
    <div className="space-y-3">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-white/50 uppercase tracking-widest">
          Gravity
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ color, background: `${color}18`, border: `1px solid ${color}40` }}>
            {text}
          </span>
          <span className="font-mono text-sm font-bold"
            style={{ color }}>
            {gravity.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Slider */}
      <input
        type="range"
        min="-2"
        max="2"
        step="0.01"
        value={gravity}
        onChange={(e) => onGravityChange(parseFloat(e.target.value))}
        className="gravity-slider w-full"
        style={trackStyle}
      />

      {/* Tick labels */}
      <div className="flex justify-between text-[10px] text-white/30 font-mono px-0.5">
        <span>−2</span>
        <span>−1</span>
        <span>0</span>
        <span>+1</span>
        <span>+2</span>
      </div>
    </div>
  );
};

export default GravitySlider;

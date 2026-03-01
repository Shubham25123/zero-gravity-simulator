/**
 * ControlPanel.jsx
 *
 * Glassmorphism sidebar that composes all UI controls.
 * Pinned to the right side of the viewport.
 */

import React, { useState } from 'react';
import GravitySlider      from './GravitySlider';
import PlanetPresets      from './PlanetPresets';
import ObjectControls     from './ObjectControls';
import SelectedObjectInfo from './SelectedObjectInfo';

const Divider = () => (
  <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)' }} />
);

const Section = ({ title, children }) => (
  <div className="space-y-3">
    {title && (
      <span className="text-xs font-medium text-white/30 uppercase tracking-widest">{title}</span>
    )}
    {children}
  </div>
);

const ControlPanel = ({
  gravity,
  onGravityChange,
  onAddBall,
  onAddBox,
  onToggleGravity,
  onReset,
  selectedBody,
  bodyCount,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Toggle tab on mobile / when collapsed */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full
          glass-panel flex items-center justify-center text-white/60
          hover:text-white transition-all duration-200 hover:scale-110 md:hidden"
      >
        {collapsed ? '⚙️' : '✕'}
      </button>

      {/* Panel */}
      <aside
        className={`
          fixed top-0 right-0 h-full z-40
          w-72 flex flex-col
          glass-panel
          transition-transform duration-300 ease-in-out
          ${collapsed ? 'translate-x-full' : 'translate-x-0'}
        `}
        style={{ maxHeight: '100vh' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div>
            <h1 className="text-lg font-black tracking-tight text-white"
              style={{ fontFamily: "'Orbitron', sans-serif", lineHeight: 1.1 }}>
              ZERO GRAVITY
            </h1>
            <p className="text-[10px] text-white/40 tracking-widest uppercase mt-0.5">
              Physics Simulator
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/30">Bodies</div>
            <div className="text-2xl font-black font-mono text-indigo-400 leading-none animate-pulse-glow">
              {bodyCount}
            </div>
          </div>
        </div>

        <Divider />

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5" style={{ scrollbarWidth: 'thin' }}>

          {/* Gravity slider */}
          <GravitySlider gravity={gravity} onGravityChange={onGravityChange} />

          <Divider />

          {/* Planet presets */}
          <PlanetPresets onSelect={onGravityChange} currentGravity={gravity} />

          <Divider />

          {/* Object controls */}
          <ObjectControls
            onAddBall={onAddBall}
            onAddBox={onAddBox}
            onToggleGravity={onToggleGravity}
            onReset={onReset}
          />

          <Divider />

          {/* Selected object info */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-white/50 uppercase tracking-widest block">
              Inspector
            </span>
            <SelectedObjectInfo selectedBody={selectedBody} />
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3 text-center"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-[10px] text-white/20">
            Drag objects · Click to inspect · Scroll panel for more
          </p>
        </div>
      </aside>
    </>
  );
};

export default ControlPanel;

/**
 * SelectedObjectInfo.jsx
 *
 * Displays real-time velocity and mass of the currently selected physics body.
 */

import React from 'react';
import { Vector } from 'matter-js';

const SelectedObjectInfo = ({ selectedBody }) => {
  if (!selectedBody || selectedBody.isStatic) {
    return (
      <div className="rounded-xl p-3 text-center"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(255,255,255,0.08)' }}>
        <p className="text-white/30 text-xs italic">Click an object to inspect</p>
      </div>
    );
  }

  const vx  = selectedBody.velocity?.x ?? 0;
  const vy  = selectedBody.velocity?.y ?? 0;
  const spd = Math.sqrt(vx * vx + vy * vy);
  const MAX_SPEED = 30; // for bar width
  const barPct = Math.min((spd / MAX_SPEED) * 100, 100);

  const speedColor =
    spd < 5  ? '#34d399' :
    spd < 15 ? '#fbbf24' :
               '#f87171';

  return (
    <div className="rounded-xl p-3 space-y-3"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>

      {/* Label */}
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-white/80 truncate max-w-[120px]">
          {selectedBody.label || 'Object'}
        </p>
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
          Selected
        </span>
      </div>

      {/* Speed */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-white/50">Speed</span>
          <span className="font-mono font-bold" style={{ color: speedColor }}>
            {spd.toFixed(2)} px/s
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{ width: `${barPct}%`, background: speedColor }}
          />
        </div>
      </div>

      {/* Component velocities */}
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div className="rounded-lg p-2 text-center"
          style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="text-white/40 mb-0.5">Vx</div>
          <div className="font-mono font-bold text-indigo-300">{vx.toFixed(2)}</div>
        </div>
        <div className="rounded-lg p-2 text-center"
          style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="text-white/40 mb-0.5">Vy</div>
          <div className="font-mono font-bold text-indigo-300">{vy.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

export default SelectedObjectInfo;

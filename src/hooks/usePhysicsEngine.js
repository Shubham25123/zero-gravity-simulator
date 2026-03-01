/**
 * usePhysicsEngine.js
 *
 * Custom React hook that owns ALL Matter.js physics logic.
 * Exposes a clean API for the UI layer — zero physics code in components.
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import Matter from 'matter-js';

const {
  Engine,
  Render,
  Runner,
  Bodies,
  Body,
  World,
  Mouse,
  MouseConstraint,
  Events,
  Composite,
} = Matter;

// ─── Constants ────────────────────────────────────────────────────────────────
const WALL_THICKNESS = 60;
// Gravity scale: slider value 1 => Matter.js gravitational Y of 1
const GRAVITY_SCALE = 0.001;

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function usePhysicsEngine() {
  const canvasRef      = useRef(null);
  const engineRef      = useRef(null);
  const renderRef      = useRef(null);
  const runnerRef      = useRef(null);
  const gravityRef     = useRef(1);           // current slider value (−2…2)
  const wallsRef       = useRef([]);          // [floor, leftWall, rightWall, ceiling]

  const [gravity,       setGravityState] = useState(1);
  const [selectedBody,  setSelectedBody] = useState(null); // { label, velocity }
  const [bodyCount,     setBodyCount]    = useState(0);

  // ── Bootstrap the engine once on mount ──────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;

    // Engine
    const engine = Engine.create();
    engine.gravity.y = 1;
    engine.gravity.scale = GRAVITY_SCALE;
    engineRef.current = engine;

    // Renderer
    const render = Render.create({
      canvas,
      engine,
      options: {
        width:              W,
        height:             H,
        background:         'transparent',
        wireframes:         false,
        pixelRatio:         window.devicePixelRatio || 1,
      },
    });
    renderRef.current = render;

    // Walls
    const walls = buildWalls(W, H);
    wallsRef.current = walls;
    World.add(engine.world, walls);

    // Mouse drag
    const mouse = Mouse.create(canvas);
    const mc    = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    World.add(engine.world, mc);
    render.mouse = mouse;

    // Track selected body for velocity display
    Events.on(mc, 'startdrag', ({ body }) => {
      setSelectedBody(body);
    });
    Events.on(mc, 'enddrag', () => {
      // keep showing last selected
    });

    // Click to select (without drag)
    Events.on(mc, 'mousedown', ({ source }) => {
      const bodies = Composite.allBodies(engine.world).filter(b => !b.isStatic);
      const pt     = source.mouse.position;
      const hit    = bodies.find(b => Matter.Bounds.contains(b.bounds, pt));
      if (hit) setSelectedBody(hit);
    });

    // Runner
    const runner = Runner.create();
    runnerRef.current = runner;
    Runner.run(runner, engine);
    Render.run(render);

    // ── Render loop: velocity feedback & resize guard ────────────────────────
    let rafId;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      // Keep body count in sync
      const dynamicBodies = Composite.allBodies(engine.world).filter(b => !b.isStatic);
      setBodyCount(dynamicBodies.length);

      // Update selected body velocity display (reads live body state)
      setSelectedBody(prev => {
        if (!prev || prev.isStatic) return prev;
        // Return same ref so identity check prevents unnecessary re-renders
        // We use a counter trick: wrap it so React detects the change
        return { ...prev, _tick: Date.now() };
      });
    };
    tick();

    // ── Resize handler ───────────────────────────────────────────────────────
    const handleResize = () => {
      const nW = canvas.offsetWidth;
      const nH = canvas.offsetHeight;
      render.canvas.width  = nW;
      render.canvas.height = nH;
      render.options.width  = nW;
      render.options.height = nH;
      Render.lookAt(render, {
        min: { x: 0, y: 0 },
        max: { x: nW, y: nH },
      });
      rebuildWalls(nW, nH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      Render.stop(render);
      Runner.stop(runner);
      Engine.clear(engine);
      World.clear(engine.world, false);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Rebuild walls whenever canvas dimensions change ──────────────────────
  const rebuildWalls = useCallback((W, H) => {
    const engine = engineRef.current;
    if (!engine) return;
    World.remove(engine.world, wallsRef.current);
    const walls = buildWalls(W, H);
    wallsRef.current = walls;
    World.add(engine.world, walls);
  }, []);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  function buildWalls(W, H) {
    const opts = { isStatic: true, render: { fillStyle: 'rgba(99,102,241,0.15)', strokeStyle: 'rgba(99,102,241,0.4)', lineWidth: 1 } };
    return [
      // floor
      Bodies.rectangle(W / 2, H + WALL_THICKNESS / 2, W + WALL_THICKNESS * 2, WALL_THICKNESS, { ...opts, label: 'floor' }),
      // ceiling
      Bodies.rectangle(W / 2, -WALL_THICKNESS / 2, W + WALL_THICKNESS * 2, WALL_THICKNESS, { ...opts, label: 'ceiling' }),
      // left
      Bodies.rectangle(-WALL_THICKNESS / 2, H / 2, WALL_THICKNESS, H * 2, { ...opts, label: 'leftWall' }),
      // right
      Bodies.rectangle(W + WALL_THICKNESS / 2, H / 2, WALL_THICKNESS, H * 2, { ...opts, label: 'rightWall' }),
    ];
  }

  // ── Public API ───────────────────────────────────────────────────────────────

  /** Add a ball at a random top position */
  const addBall = useCallback((mass = 1) => {
    const engine = engineRef.current;
    const canvas = canvasRef.current;
    if (!engine || !canvas) return;

    const W      = canvas.offsetWidth;
    const radius = Math.max(14, Math.min(40, 14 + mass * 4));
    const hue    = Math.floor(Math.random() * 360);
    const color  = `hsl(${hue}, 85%, 65%)`;

    const ball = Bodies.circle(
      Math.random() * (W - 100) + 50,
      60,
      radius,
      {
        restitution: 0.6,
        friction:    0.1,
        frictionAir: 0.008,
        density:     mass / 1000,
        label:       `Ball (m=${mass})`,
        render: {
          fillStyle:   color,
          strokeStyle: 'rgba(255,255,255,0.3)',
          lineWidth:   1.5,
        },
      }
    );
    World.add(engine.world, ball);
  }, []);

  /** Add a box at a random top position */
  const addBox = useCallback((mass = 1) => {
    const engine = engineRef.current;
    const canvas = canvasRef.current;
    if (!engine || !canvas) return;

    const W    = canvas.offsetWidth;
    const size = Math.max(24, Math.min(70, 24 + mass * 6));
    const hue  = Math.floor(Math.random() * 360);
    const color = `hsl(${hue}, 75%, 58%)`;

    const box = Bodies.rectangle(
      Math.random() * (W - 120) + 60,
      60,
      size,
      size,
      {
        restitution: 0.4,
        friction:    0.2,
        frictionAir: 0.01,
        density:     mass / 1000,
        label:       `Box (m=${mass})`,
        render: {
          fillStyle:   color,
          strokeStyle: 'rgba(255,255,255,0.3)',
          lineWidth:   1.5,
        },
      }
    );
    World.add(engine.world, box);
  }, []);

  /** Set gravity from slider value (−2 … 2) */
  const setGravity = useCallback((value) => {
    const engine = engineRef.current;
    if (!engine) return;
    gravityRef.current      = value;
    engine.gravity.y        = value;
    engine.gravity.scale    = GRAVITY_SCALE;
    setGravityState(value);
  }, []);

  /** Toggle between current gravity and 0 */
  const toggleGravity = useCallback(() => {
    const current = gravityRef.current;
    setGravity(current !== 0 ? 0 : 1);
  }, [setGravity]);

  /** Remove all dynamic bodies */
  const resetWorld = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const bodies = Composite.allBodies(engine.world).filter(b => !b.isStatic);
    World.remove(engine.world, bodies);
    setSelectedBody(null);
  }, []);

  return {
    canvasRef,
    gravity,
    setGravity,
    toggleGravity,
    addBall,
    addBox,
    resetWorld,
    selectedBody,
    bodyCount,
  };
}

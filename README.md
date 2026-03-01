# 🚀 Zero Gravity Physics Simulator

An interactive, production-ready physics simulator built with **React + Vite**, **Tailwind CSS v4**, and **Matter.js**.

Control gravity in real-time — from crushing Jupiter gravity to weightless zero-G and anti-gravity — and watch objects collide, float, and fly.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Real Physics** | Matter.js engine with accurate collision, mass, and friction |
| **Gravity Slider** | Range −2 to +2 with live display |
| **Planet Presets** | Sun, Earth, Moon, Jupiter, Zero-G, Anti-G |
| **Spawn Objects** | Balls and boxes with configurable mass |
| **Mouse Drag** | Drag any object with the mouse |
| **Object Inspector** | Click any body to see real-time Vx, Vy, speed |
| **Keyboard Shortcuts** | `B` ball · `X` box · `G` toggle gravity · `R` reset |
| **Space Theme** | Animated star field, nebula blobs, glassmorphism UI |
| **Responsive** | Works on desktop and tablet |

---

## 🛠 Tech Stack

- **React 18** — functional components, hooks
- **Vite 6** — blazing fast dev server
- **Tailwind CSS v4** — utility-first via `@tailwindcss/vite`
- **Matter.js** — 2D rigid body physics engine

---

## 📦 Installation

```bash
# 1. Clone or navigate to the project
cd zero-gravity-simulator

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🧱 Project Structure

```
src/
├── hooks/
│   └── usePhysicsEngine.js    # All Matter.js logic (decoupled from UI)
├── components/
│   ├── PhysicsCanvas.jsx      # Full-screen canvas
│   ├── ControlPanel.jsx       # Glassmorphism sidebar
│   ├── GravitySlider.jsx      # −2 to +2 range slider
│   ├── PlanetPresets.jsx      # Planet preset buttons
│   ├── ObjectControls.jsx     # Spawn + mass controls
│   ├── SelectedObjectInfo.jsx # Velocity inspector
│   └── StarField.jsx          # Animated star background
├── App.jsx                    # Root layout
├── main.jsx                   # React entry point
└── index.css                  # Tailwind + custom styles
```

---

## 🎮 NPM Commands

| Command | Action |
|---|---|
| `npm run dev` | Start dev server (hot reload) |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## ⚙️ Gravity Mapping

| Preset | Slider Value | Real-world equivalent |
|---|---|---|
| Sun | 2.0 | 274 m/s² |
| Earth | 1.0 | 9.8 m/s² |
| Moon | 0.163 | 1.6 m/s² |
| Jupiter | 2.528 | 24.8 m/s² |
| Zero-G | 0 | 0 m/s² |
| Anti-G | −1.0 | −9.8 m/s² (upward) |

---

## 📄 License

MIT — free to use and modify.

# AeroPath

AeroPath is a modern engineering-focused projectile motion simulation platform built using React, TailwindCSS, and JavaScript.

Designed as an interactive aerospace-inspired physics environment, AeroPath combines real-time trajectory simulation, dynamic graphing, animated visualization, and analytical calculations into a polished web application suitable for engineering portfolios and academic demonstration.

---

## Features

- Real-time projectile motion simulation
- Adjustable launch angle
- Adjustable initial velocity
- Adjustable gravity
- Adjustable launch height
- Animated projectile trajectory
- Live trajectory graph
- Maximum height calculations
- Horizontal range calculations
- Time of flight calculations
- Velocity component visualization
- Interactive engineering dashboard UI
- Smooth animations and transitions
- Responsive modern dark mode design

---

## Tech Stack

### Frontend
- React
- Vite
- TailwindCSS

### State & Logic
- JavaScript
- Zustand

### Visualization
- Recharts / Plotly
- HTML5 Canvas

### Animation
- Framer Motion

---

## Project Structure

```bash
src/
├── components/
├── physics/
├── charts/
├── simulation/
├── store/
├── hooks/
├── utils/
└── styles/
```

---

## Physics Engine

The simulator uses analytical projectile motion equations to calculate:

- Position over time
- Velocity components
- Maximum height
- Horizontal range
- Flight duration

Future scalability includes:
- Air resistance
- Wind simulation
- Numerical integration methods
- Planetary gravity presets
- 3D simulation support

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Danitheking12/aeropath.git
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy on Vercel

Connect the GitHub repo with **Root Directory** set to `.` (repository root). The Next.js app and physics engine live in the same project. After pushing, Vercel should auto-detect Next.js and deploy `/`.

---

## Vision

AeroPath was created to bridge physics education and engineering visualization through a modern web-based simulation experience.

The goal is to provide a tool that feels closer to a lightweight aerospace engineering simulator than a traditional classroom demonstration.

---

## Author

Developed by Daniyal Ali  
In collaboration with Project Pathly

---

# License

Copyright (c) 2026 Daniyal Ali & Project Pathly

All rights reserved.

This project and its source code are the intellectual property of Daniyal Ali and Project Pathly.

Permission is granted to use, study, and modify this software for personal, educational, and non-commercial purposes only, provided that full and clear attribution is given to the original creators.

You may not:
- Claim this work as your own
- Remove original credits or attribution
- Reupload substantial portions without credit
- Use this software commercially without written permission
- Sell, sublicense, or redistribute this project as a standalone product

Any public use, modification, or distribution of this project must visibly credit:

"Daniyal Ali & Project Pathly"

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

---

## Notice

AeroPath  
Created by Daniyal Ali & Project Pathly

This project is protected under custom attribution licensing.

Unauthorized commercial redistribution or removal of attribution is prohibited.

---

## Footer Attribution

```txt
Built by Daniyal Ali × Project Pathly
```

---

## Future Development

Planned features include:
- Air resistance modeling
- Wind dynamics
- Multi-projectile simulation
- Energy analysis graphs
- Planetary simulation presets
- 3D trajectory visualization
- Data export system
- Scenario/challenge mode

---

## Acknowledgements

Inspired by modern engineering visualization systems, aerospace simulations, and computational physics tools.

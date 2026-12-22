MOONDECK — Studio Release Tracker

An interactive, beat-synced release tracker built for The Moon Devs (AI film & music studio). Designed as a living studio deck that combines release management with real-time Web Audio playback and reactive canvas visuals.

Live Demo: https://moon-studio-tracker.vercel.app/ Repository: https://github.com/aryan30-tp/moon-studio-tracker

Key Features

Continuous Ambient Palette Shifting — Smooth RGB crossfading across five vibrant duotone themes (Acid Lime, Hyper Pink, Ultraviolet, Solar Coral, and Cyber Cyan) synced across the UI, hero, marquee, and canvas layers.

Kinetic Hero & Neon Dance Stage — Full-bleed HTML5 <canvas> hero with flowing audio-reactive ribbons and a 5-person beat-synced neon dance crew stage with overhead light cones and pulsing floor rings.

Beat-Drop Sparks Overlay — Full-viewport pointer-events-none particle and lightning overlay driven by low-frequency bass spikes from the Web Audio API AnalyserNode (with an FX: ON/OFF toggle in the player dock).

Web Audio API Groove Engine — Built-in synthesizer (StudioGrooveEngine) playing distinct bass, hi-hat, and synth grooves for released tracks, paired with a persistent bottom player dock, interactive waveform scrubber, and full-screen Wrapped Mode.

Release Management

Compact 2-row search and filter toolbar (search by title, creator, mood, or tag; filter by Type, Timeline, and Status pills).

Switch between Grid and Table views.

Slide-over detail drawer with inline status updates, synopsis, credits, external links, and delete action.

+ New Release modal persisted to localStorage.

Responsive Design — Scales cleanly from wide desktop monitors down to mobile viewports with zero horizontal overflow.

Tech Stack

Framework: Next.js (App Router), React

Styling: Tailwind CSS

Icons: Lucide React

Graphics & Audio: HTML5 Canvas (requestAnimationFrame), Web Audio API

Persistence: Browser localStorage

Getting Started Locally

# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/moon-studio-tracker.git
cd moon-studio-tracker

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

Open http://localhost:3000 in your browser.

Project Structure

moon-studio-tracker/
├── src/
│   ├── app/
│   │   └── page.tsx          # Entry route rendering MoonDeck
│   └── components/
│       └── MoonDeck.jsx      # Full studio deck UI, canvas stages & audio engine
├── package.json
└── README.md

Deployment

Deployed on Vercel with default Next.js settings (next build / .next, no environment variables required).
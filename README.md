<div align="center">
  <br />
  <strong>👁️ ThirdEye</strong>
  <br />
  <em>Meetings are political theater. ThirdEye makes the invisible visible.</em>
  <br />
  
  ![ThirdEye](https://img.shields.io/badge/ThirdEye-Meeting_Intelligence-4488ff?style=for-the-badge)
  ![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
  ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat&logo=fastapi)
  ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat&logo=tailwind-css)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat&logo=typescript)
  ![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat)
  <br /><br />
</div>

ThirdEye is an AI-powered meeting intelligence platform that reads meeting transcripts and reveals what **REALLY** happened beneath the surface. Paste or upload a transcript, and **7 specialized AI analyst agents** decode the hidden human dynamics in parallel.

![ThirdEye Dashboard](public/assets/dashboard.png)

---

## 🎯 What It Does

ThirdEye deploys **7 specialized AI analyst agents** that work in parallel to decode meeting dynamics:

| Agent | Icon | Color | What It Detects |
|-------|------|-------|----------------|
| **Power Mapper** | 👑 | Gold | Authority hierarchies, gate-keeping, deference patterns |
| **Tension Detector** | ⚡ | Red | Passive aggression, conflicts, coded language |
| **Hidden Agenda Decoder** | 🎭 | Purple | Stated vs. real positions, strategic framing |
| **Alliance Mapper** | 🤝 | Blue | Coalitions, factions, isolated members |
| **Emotional Radar** | 💭 | Pink | Sentiment trajectories, emotional turning points |
| **Decision Tracker** | ⚖️ | Green | Real decisions vs. theater, follow-through probability |
| **Fortune Teller** | 🔮 | Amber | Evidence-based predictions of what happens next |

## ✨ Killer Features

**1. Annotated Transcript:** Your original meeting text with color-coded intelligence annotations inline. Hover over highlighted phrases to see exactly which analyst flagged it and why. It's like X-ray vision for organizational dynamics.

![Upload Transcript](public/assets/upload.png)

**2. Participant Deep Dives:** Detailed intelligence profiles on every speaker. Examine their 'Emotional Arc', 'Allies', 'Tensions', their underlying 'Power Score', and their possible 'Hidden Agendas'.

![Participants Deep Dive](public/assets/people.png)

---

## 🚀 Quick Start

### Option A: Demo Mode (No API Keys Needed)

The frontend includes a full built-in demo transcript and pre-built analysis. Just clone and run visually without touching the backend!

```bash
git clone https://github.com/YOUR_USERNAME/thirdeye.git
cd thirdeye
npm install
npm run dev
```

Open `http://localhost:5173`, click **"Try Demo Transcript"**, then **"Analyze Meeting"**.

### Option B: Full Application (With LLM Backend engine)

ThirdEye's backend engine orchestrates 7 simultaneous LLM calls in parallel per meeting. You need API keys to access real time intelligence processing.

1. **Clone and Configure**
   ```bash
   git clone https://github.com/YOUR_USERNAME/thirdeye.git
   cd thirdeye
   cp .env.example .env
   # Edit .env and supply your OpenAI and/or Anthropic API Keys.
   ```

2. **Start Backend Engine (FastAPI)**
   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   # Starts internal multi-agent orchestrator on localhost:8000
   ```

3. **Start Frontend (React + Vite)**
   ```bash
   cd ..
   npm install
   npm run dev
   # Starts UI at http://localhost:5173 
   ```

---

## 🏗️ Technical Architecture

ThirdEye utilizes a robust parallel processing pipeline powered by Event Streams (SSE). The frontend UI is highly specialized with complex D3 + Recharts visualizing the deep matrix of data supplied by backend LLM orchestrator.

```
┌────────────────────────────────────┐
│         React Frontend             │
│  Vite + TypeScript + TailwindCSS   │
│  Zustand · Framer Motion · D3      │
│  Recharts · SSE Client             │
├────────────────────────────────────┤
│          Nginx Proxy               │
│     SPA + /api → Backend           │
├────────────────────────────────────┤
│        FastAPI Backend             │
│  SSE Streaming · SQLite            │
│  Multi-LLM (OpenAI/Anthropic/      │
│  Ollama) · 7 Parallel Analysts     │
└────────────────────────────────────┘
```

## 🔧 Configuration Options

| Variable | Default | Description |
|----------|---------|-------------|
| `LLM_PROVIDER` | `openai` | Supports `openai`, `anthropic`, or `ollama` (for local inferencing) |
| `LLM_MODEL` | `gpt-4o` | The model backing your chosen vendor |
| `OPENAI_API_KEY` | — | Required if LLM_PROVIDER=openai |
| `ANTHROPIC_API_KEY` | — | Required if LLM_PROVIDER=anthropic |

## 🎨 Design System

ThirdEye uses a uniquely tailored **"Intelligence Agency"** aesthetic designed to feel like a high-level data clearance tool:
- **Dark palette:** Intense background tones (`#0a0a10` to `#141824`) for low eye strain.
- **Glassmorphism:** Layered frosted glass effects applied intelligently on analytical data cards.
- **Classified Typography:** Employing `Space Grotesk` and `JetBrains Mono` for categorized, high-fidelity readability.
- **Fluid Micro-Animations:** Data points spring to life using staggered fade-ins and dynamic hovering contexts.

---

## 🛡️ Privacy First
- ThirdEye processes the transcript totally ephemerally against the LLM providers.
- Local SQLite handles your raw storage.
- Using `Ollama` mode allows for **100% offline, private inferencing** of your corporate meeting transcripts with 0 data exfiltration.

## 🤝 Contributing
Issues and Pull Requests are welcome!

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

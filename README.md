# Akshit Khurana — Cybersecurity & AI Developer Portfolio

Interactive, editorial portfolio showcasing cybersecurity research, AI deepfake detection, multi-agent CTF automation, full-stack systems, and live GitHub activity.

## Features
- **Theme-Aware Animated Hero Artwork** (`night_ops` dark / `blueprint` light) with radial View Transition wipe
- **Multi-Page Routes** (`/`, `/projects`, `/projects/:id`, `/experience`, `/contact`, `/resume`) with SPA fallback via `vercel.json`
- **Interactive Terminal** (`akshit@sec-lab:~$`) with autocomplete, command history, and quick chips
- **Desk Artifact — Signal Lab** (Spectrogram demo + Web Audio synth + Recon Radar)
- **Typing Playground** with switchable `Mechanical` / `Slate` keyboards, rotary volume knob, and live WPM/accuracy
- **Live GitHub Activity** — stats, 52-week contribution heatmap, and 6 recent public repository cards for `@Whoisakshit`
- **Command Palette (`Ctrl+K` / `Cmd+K`)** & print-ready **Interactive Resume**
- **Cycling Cyber Desk Buddy** mascot & live IST footer clock

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a GitHub repository (e.g., `Whoisakshit/portfolio`).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Vite (`npm run build`, output `dist`) and applies `vercel.json` SPA rewrites.
4. Click **Deploy**.

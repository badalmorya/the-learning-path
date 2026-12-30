# English Practice Website — Gamified English Speaking Platform

**Final-Year University Showcase Project**  
**Theme:** *Teaching Speaking Skills to Schoolchildren Through Digital Gamified Tools (Basic General Education, Grades 5–9, English as a Foreign Language)*  
**Target Level:** CEFR **A1 – A2 – B1** (ages 11–15) · **Language:** 100% English

---

## Core Modules

1. **My Path Dashboard (`dashboard`)**
   - Stepping-stone learning map, live XP & level progression (6 ranks), daily speaking goal ring, streak tracker, 10 collectible milestone badges, and recent Cambridge 0–5 band speaking log.
   - Includes a one-click **Load Demo Profile (Jury)** button for instant presentation previews.

2. **Interactive Exercises (`exercises`)**
   - **Matching Studio — *Activate Your Well-Being*** (inspired by Genially matching design): Drag-and-drop or click-to-assign 12 habit cards across 4 pillars, plus 2 extra thematic packs (*Smart Traveler A2*, *Eco-Heroes Campus B1*) and a **Speak & Justify** voice bonus.
   - **Rapid-Fire Newsprint Quiz**: Vintage editorial cream-and-crimson quiz with flip-clock timer, anxiety-friendly timer toggle (*Standard / Relaxed / No Timer*), click or voice-answer mode, and linguistic explanations.
   - **Branching Scenario — *The Key of Maplewood***: Illustrated 3D-clay choose-your-own-story adventure with Sara & Milo, 4 discoverable endings, inline vocabulary tooltips, Read-Aloud narration (TTS), and Speak-Your-Choice voice input (STT).

3. **Games Arcade (`games`) — Genially Connected + Native Playable**
   - **Quest «Escape Room» (*The Locked Library of Oakridge*)**: 4 interconnected riddle locks + voice passphrase unlock + live Genially embed switcher.
   - **Board Game «Jumanji» (*Speaking Safari*)**: 16-tile dice-driven board for 1–4 hot-seat classroom players with Taboo, tongue twisters, role-play duels, and turn timers + live Genially embed switcher.
   - **Role-Playing Arena (*Character Mission Studio*)**: 4 two-player scenarios with secret twist reveals, clickable target phrases, and 90-second timer + live Genially embed switcher.

4. **AI Speaking Chat Bot (`chatbot` — *SpeakMate Studio*)**
   - Follows the exact 5-stage loop: **Real Situation → Language Support → Choice → Conversation → Feedback**.
   - All **7 required situations**: *Chatting with a foreign teenager, Booking a hotel, Buying clothes, Asking for directions, Making plans with friends, Writing an Instagram post, Applying for a summer course*.
   - **4-Dimension Cambridge-aligned Feedback Report** (Recharts Radar + 0–5 Band Scores): **Vocabulary, Grammar, Pronunciation, Maintaining Conversation** — plus strengths/growth tips, sentence upgrades, pronunciation IPA drills, and JSON export.
   - Works **100% offline/zero-key** via our built-in Smart Speaking Coach + Web Speech API (STT/TTS), with an **optional Live Gemini API mode** (user enters key into `sessionStorage` only — never hardcoded).

5. **Teacher & University Jury Hub (`teacher`)**
   - Sample 8-week cohort FLCAS anxiety vs. speaking gains chart (clearly labeled illustrative template) + toggle to **Live Learner Data**.
   - **CEFR Companion Volume (2020) × FGOS OOO** alignment table, **Self-Determination Theory (SDT)** mapping, printable summary view, JSON thesis pack export, and bibliography.

---

## Connected Genially Reference Links

| Type | Title | URL |
| :--- | :--- | :--- |
| Exercise #1 | Matching (*Activate Your Well-Being*) | https://view.genially.com/69832ab4ea29985eee3ee1de |
| Exercise #2 | Timed Quiz | https://view.genially.com/6523ae179526ee00126f4765 |
| Exercise #3 | Branching Scenario | https://view.genially.com/68f8990ffe33fbdbbb906f0f |
| Game #1 | Quest «Escape Room» | https://view.genially.com/5b460004d5de275f9f00c7dc |
| Game #2 | Board Game «Jumanji» | https://view.genially.com/5c0e43c507be570d176e4c45 |
| Game #3 | Role-Playing | https://view.genially.com/6964e6b0a4923de8b950119f |

*(All 6 embeds include responsive 16:9 framing, fullscreen toggle, one-click external launch, and seamless switching to the built-in native speaking edition if a project is private or domain-restricted.)*

---

## Local Development

> Requires **Node.js 20+** (e.g., `/opt/homebrew/bin/node` v25 on macOS).

```bash
npm install
npm run dev
```

Build & verify production bundle:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Tech Stack

- **React 18 + TypeScript + Vite 6**
- **Tailwind CSS 3** (*Tactile Editorial Storybook* custom design system)
- **Framer Motion** (card physics, transitions, micro-interactions)
- **Recharts** (Cambridge 4-skill Radar, Cohort Line & Bar analytics)
- **Web Speech API** (`SpeechRecognition` + `SpeechSynthesis`) & **Web Audio API** sound cues
- **Canvas Confetti** & **Lucide React** icons
- **8 bespoke 3D clay diorama illustrations** stored locally in `public/assets/`

<!-- ═══════════════════════════════════════════════════════════════════
     KOGNIS · CBSE Class 12 · 2027
     ═══════════════════════════════════════════════════════════════════ -->

<div align="center">

<!-- Animated header banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:4f6ef7,100:8b5cf6&height=200&section=header&text=Kognis&fontSize=44&fontColor=ffffff&fontAlignY=38&desc=CBSE%20Class%2012%20%C2%B7%20Board%202027&descAlignY=58&descSize=17&animation=fadeIn" width="100%" alt="Kognis" />

<br/>

<!-- Badges -->
<p>
  <img src="https://img.shields.io/badge/CBSE-Class%2012%20%C2%B7%202027-4f6ef7?style=for-the-badge&labelColor=0b0f17" alt="CBSE 2027" />
  <img src="https://img.shields.io/badge/version-v15-8b5cf6?style=for-the-badge&labelColor=0b0f17" alt="v15" />
  <img src="https://img.shields.io/badge/license-MIT-14a06e?style=for-the-badge&labelColor=0b0f17" alt="MIT" />
</p>
<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Firestore-FFA000?style=flat-square&logo=firebase&logoColor=white" alt="Firestore" />
  <img src="https://img.shields.io/badge/PWA--ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white" alt="PWA ready" />
  <img src="https://img.shields.io/badge/zero%20build%20step-000000?style=flat-square&logo=esbuild&logoColor=white" alt="No build step" />
</p>

<h3>🎯 One dashboard. Every chapter, card, formula and mock paper between you and the 2027 board exams.</h3>

<p><i>An offline-first, cloud-synced study operating system for CBSE Class 12 — syllabus tracking, spaced-repetition flashcards, a full formula bank, a PYQ MCQ arena, focus timers, XP ranks and a global leaderboard.</i></p>

<br/>

**[✨ Features](#-features) · [🚀 Quick Start](#-quick-start) · [🧭 The Ten Views](#-the-ten-views) · [🧠 How It Works](#-how-it-works) · [☁️ Cloud & Sync](#-cloud--sync) · [⌨️ Shortcuts](#-keyboard-shortcuts) · [🗺️ Roadmap](#-roadmap)**

</div>

<br/>

---

<div align="center">

## ✨ Features

</div>

<table>
<tr>
<td width="50%" valign="top">

### 📚 Syllabus Engine
Every chapter of every core subject, tracked across **4 revision stages** — theory read → NCERT exercises → 10-year PYQs → timed sample paper. Per-subject readiness rings, gaps between papers, and mastery detection that flips a chapter green the moment all four stages land.

### 🃏 Spaced-Repetition Flashcards
An **SM-2-lite scheduler** grades every card *Again / Good / Easy* and computes the next interval from an ease factor. Deck auto-builds from your mastered chapters, your formula bank and any custom cards you type. Star the ones you must not forget.

### 🧮 Formula Bank
The full NCERT formula core for **Physics, Chemistry, Maths, Accountancy and Economics** — searchable, chapter-grouped, and extensible with your own entries.

</td>
<td width="50%" valign="top">

### 🎯 PYQ Zone
Previous-year board MCQs, mixed or topic-wise. Multiple-choice with instant right/wrong feedback, save-for-revision, mark-for-later, and a solved counter that feeds your XP.

### ⏱️ Focus & Mock Timer
Three presets — **Pomodoro 50/10**, **Mock 180/15** (full board simulation) and **Sprint 25/5** — with a live progress ring, fullscreen mode, and minute-by-minute focus accounting.

### 🧠 Today's Plan
A spaced-repetition **coach** that reads your due cards, your next unfinished chapter, your highest-priority task, your focus and PYQ quotas — and hands you a ranked, tappable to-do list for the day.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🏆 XP, Ranks & Badges
A **regulated XP economy** (see below) drives 12 ranks from *Rookie* to *Mythic*, 23 unlockable badges, a 21-day streak calendar and a lifetime stats wall.

### 📈 Analytics
Dependency-free **SVG growth charts** built from daily snapshots kept on-device. Track XP, readiness, units, tasks, flips, PYQs, focus blocks, minutes, SRS reviews and streak over 7 / 14 / 30 / 90 days.

### 🌍 Global Leaderboard
Ranked by total XP across every student. **Anonymous mode** publishes your rank without your name. Nicknames pass a real content filter (leet-speak folding, slur blocking, impersonation guards).

</td>
<td width="50%" valign="top">

### ☁️ Cloud Sync
Google sign-in + Firestore, one document per user. Offline edits queue and push automatically. State is **dictionary-packed and gzipped** before it ever hits the wire.

### 🎨 Fully Themeable
Light & dark modes × four colour palettes (Indigo, Amber, Mint, Rose), all driven by CSS custom properties. Collapsible left rail, mobile tab bar, landscape-phone layout.

### ⚡ Performance-First
Zero build step. Zero frameworks. Deferred modules, `content-visibility` for off-screen views, an automatic **GPU-lite mode** on touch devices, and a themed animated boot loader.

</td>
</tr>
</table>

---

<div align="center">

## 🚀 Quick Start

</div>

```bash
# 1 · Clone
git clone https://github.com/your-username/kognis.git
cd kognis

# 2 · Serve (any static server works — it is plain HTML/CSS/JS)
python3 -m http.server 8080
#   or:  npx serve .
#   or:  just open index.html in a browser

# 3 · Open
#   → http://localhost:8080
```

> **No `npm install`. No bundler. No transpiler.** The app is three deferred data modules (`formulas.js`, `flashcards.js`, `pyq.js`) plus `index.html`. Drop it on GitHub Pages, Netlify, Vercel or any static host and it runs.

<details>
<summary><b>🔧 Wiring up your own Firebase project</b></summary>

<br/>

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Sign-in method → Google**.
3. Create a **Firestore** database.
4. Replace the `FB_CONFIG` object near the bottom of `index.html` with your own web-app credentials.
5. Add your domain under **Authentication → Settings → Authorised domains**.
6. Paste the **security rules** from the comment block at the end of `index.html` into **Firestore → Rules** and publish.

</details>

---

<div align="center">

## 🧭 The Ten Views

</div>

| # | View | Icon | What it does |
|:-:|:-----|:----:|:-------------|
| 1 | **Overview** | 🔲 | Countdown to the next paper, board-readiness ring, today's plan, quests, exam timeline |
| 2 | **Syllabus** | 📋 | Every subject & chapter × 4 revision stages, with search and status filters |
| 3 | **Flashcards** | 🃏 | SM-2 deck with flip animation, star/known marking and SRS grading |
| 4 | **Formulas** | ∑ | The NCERT formula bank, filterable by subject and chapter |
| 5 | **PYQ Zone** | 🎯 | Previous-year MCQs, mixed or topic-wise, with save & mark |
| 6 | **Tasks** | ✅ | Daily actionable to-do with priority and subject tagging |
| 7 | **Focus** | ⏱️ | Pomodoro / Mock / Sprint timer + mistake log & formula pad |
| 8 | **Analytics** | 📈 | SVG growth charts, daily XP bars, activity mix, subject readiness |
| 9 | **Rewards** | 🏆 | Level ring, 12-rank ladder, lifetime stats, streak calendar, badges |
| 10 | **Leaderboard** | 👑 | Global XP ranking with anonymous mode and nickname filter |

---

<div align="center">

## 🧠 How It Works

</div>

### The Regulated XP Economy

Most gamified apps inflate scores until the number means nothing. This one enforces five rules in code:

```js
const XP_RATE      = 1;    // R-XP-1  every action is worth exactly 1 XP
const XP_DAILY_CAP = 120;  // R-XP-3  no more than 120 XP from actions per day
```

| Rule | Guarantee |
|:-----|:----------|
| **R-XP-1** | Single rate — `addXp()` clamps *any* positive request to 1 XP, so no call site can inflate the score |
| **R-XP-2** | One payout per action per day, keyed in a daily ledger |
| **R-XP-3** | Hard daily ceiling — once capped, awards stop (the work still counts) |
| **R-XP-4** | Honest undo — deductions are never clamped and never blocked |
| **R-XP-5** | No inflation — badges and streaks pay 1 XP, not bonuses |

The level curve is retuned for this rate: `need(L) = 25 · (L − 1) · L` → **0, 50, 150, 300, 500, 750 …**

### Spaced Repetition (SM-2 lite)

```js
const SRS_STEPS = [1, 3, 7, 16, 35, 70, 140];   // days
```

Every card carries `{ reps, ease, interval, lastReviewed, lastGrade }`. **Again** resets and drops ease; **Good** advances one step; **Easy** skips a step and grows ease. Card IDs are stable strings, so a chapter you master today becomes a concept card in tomorrow's rotation.

```
c:<subject>|<chapter>          →  concept card
f:<subject>|<chapter>|<index>  →  formula card
k:<index>                      →  custom card
```

### Boot Loader (v15 timing fix)

The loader fires only on **later boots** — when a workspace, cloud mirror or session hint already exists — so first-time setup is never covered. It holds for an **absolute 5.5 s deadline** measured from `started`, and the ring ramps from wherever it is to exactly 100% at the moment the overlay leaves. Two earlier bugs are documented in the source: a double-hold that stretched to ~10.8 s, and a ring that froze on "100%" for the whole remaining hold.

---

<div align="center">

## ☁️ Cloud & Sync

</div>

```
Google Auth ──▶ Firestore users/{uid}        (private workspace, owner-only)
                     │
                     └──▶ leaderboard/{uid}  (public rank, field-validated)
```

**Compression pipeline** — a workspace is mostly repetitive keys and 4-slot stage arrays, so it shrinks in three lossless passes before hitting the network:

```
1. DICTIONARY   long field names → short codes   (chapters → c, subjects → s …)
2. PACK         [0,1,1,0] stage arrays → "0110" bit strings
3. STRIP        empties and defaults removed
        ↓
   gzip via CompressionStream → base64url
```

> Typical workspace: **~70–85% smaller on the wire.** A 60 KB workspace becomes ~12 KB per write — years of headroom on the free tier.

**Sync regulations** keep the loop honest:

| Rule | Meaning |
|:-----|:--------|
| `R-DB-1` | Minimum 3 s between state pushes |
| `R-DB-3` | Max 12 pushes per rolling minute |
| `R-DB-7` | If the cloud copy is newer, adopt it first — never clobber |
| `R-DB-8` | Hard 900 KB cap on serialised state |
| `R-LB-3` | Published XP is monotonic — a drop needs an explicit reset |
| `R-LB-7` | Opting out **scrubs** the row, not just zeroes the XP |

The Firestore security rules mirror the client validators exactly — including a `levelFor(xp)` consistency check so a tampered client cannot write an inflated XP.

---

<div align="center">

## ⌨️ Keyboard Shortcuts

</div>

| Keys | Action |
|:----:|:-------|
| `1` – `9` | Jump to a view (Overview → Leaderboard) |
| `T` | Go to Tasks and start typing |
| `?` | Open the shortcut sheet |
| `←` `→` | Previous / next card or question |
| `Space` | Flip the flashcard |
| `K` | Mark flashcard known |
| `F` | Star the flashcard |
| `1` – `4` | Answer a PYQ option |
| `S` / `M` | Mark PYQ solved / for later |

---

<div align="center">

## 📁 Project Structure

</div>

```text
kognis/
├── index.html          # App shell, styles, core logic, auth + cloud layer
├── formulas.js         # NCERT formula bank (deferred)
├── flashcards.js       # Flashcard deck builder (deferred)
└── pyq.js              # Previous-year MCQ bank (deferred)
```

The app is deliberately **module-optional**: every entry point (`fcInit`, `fmInit`, `pyqInit`) is individually guarded, so one broken module can never abort the rest of the boot.

---

<div align="center">

## 🗺️ Roadmap

</div>

- [x] Syllabus engine with 4-stage revision tracking
- [x] SM-2 spaced-repetition flashcards
- [x] Full NCERT formula bank
- [x] PYQ MCQ arena
- [x] Regulated XP economy + 12-rank ladder
- [x] Google auth + compressed Firestore sync
- [x] Global leaderboard with anonymous mode
- [x] Analytics with SVG growth charts
- [x] Animated boot loader with timing instrumentation
- [ ] PWA manifest + service worker for true offline install
- [ ] Subjective-answer practice with model answers
- [ ] Study-group rooms and shared decks
- [ ] Dark-mode-first redesign pass

---

<div align="center">

## 🤝 Contributing

</div>

Contributions are welcome — especially **question banks**, **formula additions** and **UI polish**.

```bash
git checkout -b feature/your-idea
git commit -m "feat: add your idea"
git push origin feature/your-idea
```

Please keep the **zero-build-step** philosophy: plain ES modules, no bundler, no framework.

---

<div align="center">

## 📜 License

Released under the **MIT License** — use it, fork it, ship it.

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8b5cf6,100:4f6ef7&height=120&section=footer&text=Good%20luck%20in%202027&fontSize=24&fontColor=ffffff&animation=fadeIn" width="100%" alt="footer" />

<br/>

**Built for one student, one syllabus, one shot at the 2027 boards.** 🎓

<sub>If this helped you, drop a ⭐ — it genuinely helps.</sub>

</div>

# ElderCare — Live Independently. Stay Connected. 🌿

ElderCare is a digital companion web application engineered specifically for people aged 60+ and their family caregivers. It replaces generic, cold healthcare dashboards with a warm, human-centered, accessible product experience inspired by Apple Health and Scandinavian wellness aesthetics.

---

## 🚀 Quick Start in VS Code

### 1. Open the Project in VS Code
Open your VS Code terminal and navigate to the project directory:
```bash
code C:\Users\rk307\.gemini\antigravity\scratch\eldercare-app
```
*(Or in VS Code, click **File** > **Open Folder...** and choose `C:\Users\rk307\.gemini\antigravity\scratch\eldercare-app`)*

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open **[http://localhost:3000/](http://localhost:3000/)** in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🎨 Design System & Accessibility Highlights

- **Warm Human Palette**: Warm Linen (`#FAF7F2`), Forest Teal (`#14453D`), Warm Coral (`#E2583E`), Sage Green (`#2D7A58`), and Sunshine Amber (`#F59E0B`).
- **Typography Scale**: Built-in 3-step font scaler:
  - **Standard**: 16.5px base
  - **Large**: 19.5px base (+20%)
  - **Extra Large**: 22.5px base (+40%)
- **Voice Read-Aloud Assistant**: Web Speech API integration reads medication schedules, vital signs, and family audio notes in a gentle, clear voice.
- **WCAG AAA High Contrast**: 1-click toggle for high contrast black/yellow accessibility.
- **Large Touch Targets**: 52px–64px minimum button size for effortless tapping on phones and tablets.
- **Safety-Guarded SOS Emergency**: 5-second cancel safeguard with automatic family alerts and Medical ID broadcast.

---

## 📱 Pages & Features

1. **Welcoming Landing Page**: Hero, 4 Core pillars with lifestyle photography, "Moments of Joy" family photo gallery, How it works, and Caregiver intro.
2. **Senior Home ("Good morning, Ravi 👋")**: Today's priority snapshot, next medicine with 1-tap "Taken" button, Dr. Kumar appointment countdown, family voice note, and 6 large tactile action cards.
3. **Medicines Management**: Time-of-day tabs (Morning, Afternoon, Evening, Night), pill color badges, adherence streak, and "+ Add Medicine" modal.
4. **Health Overview**: Plain-language vitals (Blood Pressure 122/78, Sugar 106 mg/dL, Pulse 72 bpm, Weight 68.4 kg) and Doctor Report export.
5. **Appointments Timeline**: Doctor visit details, companion ride notes ("Arun is driving you"), 1-tap clinic calling, and directions.
6. **Family & Noticeboard**: 1-tap phone calls, HD video calls, and a shared photo/voice feed from children and grandchildren.
7. **Emergency SOS**: Giant pulsing SOS button with 5s countdown safeguard, speed dials, and live Medical ID card.
8. **Daily Wellness**: Interactive 8-glass water counter with sound effects and confetti, 20-min walking progress, meals checklist, and a 1-minute guided calming breathing balloon.
9. **Caregiver Companion Hub**: Dedicated portal for adult children to remotely check medication adherence, battery level, and send voice notes.
10. **Accessibility Settings**: Real-time font scaler, high contrast toggle, sound effects switch, and Medical ID editor.

---

## 🛠️ Tech Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS (Custom warm theme & accessible typography scale)
- **Icons**: Lucide React
- **Animations & Effects**: Canvas Confetti, Web Audio API, Web Speech API
- **Build Tool**: Vite 6

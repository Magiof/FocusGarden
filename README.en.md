# 🌱 Focus Garden

[![한국어](https://img.shields.io/badge/lang-한국어-red.svg)](README.md)

**A beautiful, gamified productivity app that transforms your daily tasks into a visual garden experience.**

Focus Garden combines the power of Google Calendar-style task management with engaging gamification elements, helping you stay focused and motivated throughout your day.

![Focus Garden - Day Theme](docs/screenshots/day-theme.png)
_Day Theme - Bright and energizing for productive daytime work_

![Focus Garden - Sunrise Theme](docs/screenshots/sunrise-theme.png)
_Sunrise Theme - Warm and cozy as the day winds down_

---

## ✨ Features

### 📅 Smart Timeline Management

- **Weekly View** - Google Calendar-style drag & drop interface
- **Day/Month Views** - Flexible viewing options for different planning needs
- **Real-time Sync** - Live time indicator shows current position
- **Drag & Resize** - Intuitive task positioning with 15-minute snapping

### 🎨 Dynamic Theming

- **Time-based Themes** - UI automatically changes based on time of day:
  - 🌅 **Sunrise** (5-8 AM) - Gentle morning colors
  - ☀️ **Day** (8 AM - 5 PM) - Bright and energizing
  - 🌇 **Sunset** (5-8 PM) - Warm golden tones
  - 🌙 **Night** (8 PM - 5 AM) - Dark mode for late-night focus
- **Manual Override** - Switch themes anytime from the sidebar

### 🎮 Gamification System

- **XP & Leveling** - Earn 50 XP per completed task
- **Level Progression** - Unlock new features as you level up
- **Pomodoro Timer** - Built-in focus timer with pause/resume
- **Multiple Timers** - Run multiple Pomodoros simultaneously

### 🏷️ Category System

8 vibrant categories to organize your tasks:
| Category | Color |
|----------|-------|
| 🌿 Growth | Emerald |
| 💜 Social | Purple |
| 💙 Design | Blue |
| 🌹 Wellness | Rose |
| 🔶 Work | Amber |
| 🧊 Study | Cyan |
| 💖 Creative | Pink |
| 💠 Personal | Indigo |

### 📱 Responsive Design

- **Desktop** - Full 3-column layout with sidebar, timeline, and task widget
- **Mobile** - Tab-based navigation for on-the-go productivity

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/focus-garden.git

# Navigate to project directory
cd focus-garden

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Drag & Drop**: @dnd-kit
- **State**: React Hooks + LocalStorage persistence

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main application page
│   └── globals.css       # Global styles & theme variables
├── components/
│   ├── Timeline.tsx      # Weekly/Daily/Monthly calendar view
│   ├── TaskWidget.tsx    # Right sidebar with today's tasks
│   ├── Sidebar.tsx       # Left navigation & theme controls
│   ├── Header.tsx        # Top navigation bar
│   ├── EditTaskModal.tsx # Task creation/editing modal
│   ├── pomodoro/         # Pomodoro timer components
│   └── timeline/         # Timeline sub-components
└── hooks/
    ├── useFocusGarden.ts # Core state management
    └── useTimeTheme.ts   # Time-based theme logic
```

---

## 🎯 Roadmap

- [ ] Cloud sync with user accounts
- [ ] Team collaboration features
- [ ] Statistics & analytics dashboard
- [ ] Custom theme creation
- [ ] Sound effects & notifications
- [ ] iOS/Android native apps

---

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

---

## 💝 Acknowledgments

Built with ❤️ by the Focus Garden team.

Inspired by:

- Google Calendar's intuitive interface
- Forest App's gamification approach
- Notion's beautiful design language

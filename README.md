# 🌱 Focus Garden

[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.en.md)

**일상의 할 일을 시각적인 정원 경험으로 변환하는 아름답고 게이미피케이션된 생산성 앱**

Focus Garden은 Google Calendar 스타일의 태스크 관리와 매력적인 게이미피케이션 요소를 결합하여, 하루 종일 집중력과 동기를 유지하도록 도와줍니다.

![Focus Garden - Day Theme](docs/screenshots/day-theme.png)
_Day 테마 - 생산적인 낮 시간을 위한 밝고 활기찬 디자인_

![Focus Garden - Sunrise Theme](docs/screenshots/sunrise-theme.png)
_Sunrise 테마 - 하루가 시작되는 따뜻하고 포근한 색감_

---

## ✨ 주요 기능

### 📅 스마트 타임라인 관리

- **주간 보기** - Google Calendar 스타일의 드래그 앤 드롭 인터페이스
- **일간/월간 보기** - 다양한 계획 수립을 위한 유연한 보기 옵션
- **실시간 동기화** - 라이브 시간 표시기가 현재 시간 위치를 보여줌
- **드래그 & 리사이즈** - 15분 단위 스냅핑으로 직관적인 태스크 배치

### 🎨 동적 테마 시스템

- **시간 기반 테마** - 하루 중 시간에 따라 UI가 자동으로 변경:
  - 🌅 **Sunrise** (오전 5-8시) - 부드러운 아침 색상
  - ☀️ **Day** (오전 8시 - 오후 5시) - 밝고 활기찬 색상
  - 🌇 **Sunset** (오후 5-8시) - 따뜻한 황금빛 톤
  - 🌙 **Night** (오후 8시 - 오전 5시) - 늦은 밤 집중을 위한 다크 모드
- **수동 전환** - 사이드바에서 언제든지 테마 변경 가능

### 🎮 게이미피케이션 시스템

- **XP & 레벨링** - 태스크 완료 시 50 XP 획득
- **레벨 진행** - 레벨업할수록 새로운 기능 해금
- **뽀모도로 타이머** - 일시정지/재개가 가능한 내장 집중 타이머
- **다중 타이머** - 여러 뽀모도로를 동시에 실행 가능

### 🏷️ 카테고리 시스템

태스크 정리를 위한 8가지 생동감 있는 카테고리:
| 카테고리 | 색상 |
|----------|------|
| 🌿 Growth | 에메랄드 |
| 💜 Social | 퍼플 |
| 💙 Design | 블루 |
| 🌹 Wellness | 로즈 |
| 🔶 Work | 앰버 |
| 🧊 Study | 시안 |
| 💖 Creative | 핑크 |
| 💠 Personal | 인디고 |

### 📱 반응형 디자인

- **데스크톱** - 사이드바, 타임라인, 태스크 위젯이 포함된 3단 레이아웃
- **모바일** - 이동 중 생산성을 위한 탭 기반 네비게이션

---

## 🚀 시작하기

### 필수 조건

- Node.js 18+
- npm 또는 yarn

### 설치

```bash
# 저장소 클론
git clone https://github.com/yourusername/focus-garden.git

# 프로젝트 디렉토리로 이동
cd focus-garden

# 의존성 설치
npm install

# 개발 서버 시작
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어주세요.

---

## 🛠️ 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **애니메이션**: Framer Motion
- **드래그 앤 드롭**: @dnd-kit
- **상태 관리**: React Hooks + LocalStorage 영속성

---

## 📁 프로젝트 구조

```
src/
├── app/
│   ├── page.tsx          # 메인 애플리케이션 페이지
│   └── globals.css       # 글로벌 스타일 & 테마 변수
├── components/
│   ├── Timeline.tsx      # 주간/일간/월간 캘린더 뷰
│   ├── TaskWidget.tsx    # 오늘의 태스크가 있는 오른쪽 사이드바
│   ├── Sidebar.tsx       # 왼쪽 네비게이션 & 테마 컨트롤
│   ├── Header.tsx        # 상단 네비게이션 바
│   ├── EditTaskModal.tsx # 태스크 생성/수정 모달
│   ├── pomodoro/         # 뽀모도로 타이머 컴포넌트
│   └── timeline/         # 타임라인 하위 컴포넌트
└── hooks/
    ├── useFocusGarden.ts # 핵심 상태 관리
    └── useTimeTheme.ts   # 시간 기반 테마 로직
```

---

## 🎯 로드맵

- [ ] 사용자 계정과 클라우드 동기화
- [ ] 팀 협업 기능
- [ ] 통계 & 분석 대시보드
- [ ] 커스텀 테마 생성
- [ ] 사운드 효과 & 알림
- [ ] iOS/Android 네이티브 앱

---

## 📄 라이선스

MIT 라이선스 - 이 프로젝트를 개인 또는 상업적 목적으로 자유롭게 사용하세요.

---

## 💝 Acknowledgments

Focus Garden 팀이 ❤️로 만들었습니다.

영감을 받은 곳:

- Google Calendar의 직관적인 인터페이스
- Forest App의 게이미피케이션 접근 방식
- Notion의 아름다운 디자인 언어

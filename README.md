# 🎭 캐릭터 알림 앱

주기적으로 캐릭터가 나타나 일을 상기시켜주는 **Electron 데스크톱 애플리케이션**

![license](https://img.shields.io/badge/license-MIT-green)
![version](https://img.shields.io/badge/version-1.0.0-blue)
![platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)

---

## ✨ 주요 기능

- 🖼️ **사용자 정의 GIF 캐릭터** - 좋아하는 이미지 선택 가능
- ⏱️ **알림 간격 설정** - 30분 ~ 4시간 범위에서 자유롭게 설정
- 👀 **이미지 노출시간 조절** - 5초 ~ 30초 범위에서 설정
- 💬 **알림 메시지 커스텀** - 최대 30글자의 맞춤 메시지
- 💾 **설정 자동 저장** - 앱 재시작 후에도 설정 유지
- 🖥️ **독립적인 데스크톱 앱** - 브라우저 필요 없음
- 🔔 **백그라운드 실행** - 창을 닫아도 계속 알림

---

## 🚀 빠른 시작

### 개발 환경에서 실행

```bash
# 1. 저장소 복제
git clone https://github.com/YOUR_USERNAME/character-notification-app.git
cd character-notification-app

# 2. 필요한 패키지 설치
npm install

# 3. 앱 실행
npm start
```

### 실행 프로그램 빌드

```bash
# 설치 파일 생성
npm run build

# dist 폴더에 생성됨:
# - Windows: .exe 파일
# - macOS: .dmg 파일
# - Linux: .AppImage 파일
```

---

## 📋 시스템 요구사항

| 항목 | 요구사항 |
|------|---------|
| **Node.js** | 14.0.0 이상 |
| **npm** | 6.0.0 이상 |
| **OS** | Windows 10+, macOS 10.13+, Linux |
| **메모리** | 최소 500MB |

---

## 📦 설치 방법

### 1. 실행 파일 다운로드 (가장 간단) ⭐

[Releases 페이지](https://github.com/YOUR_USERNAME/character-notification-app/releases)에서 최신 버전 다운로드

**Windows:**
```
캐릭터 알림 Setup 1.0.0.exe
```

**macOS:**
```
캐릭터 알림-1.0.0.dmg
```

**Linux:**
```
캐릭터 알림-1.0.0.AppImage
```

### 2. 소스 코드에서 빌드

```bash
git clone https://github.com/YOUR_USERNAME/character-notification-app.git
cd character-notification-app
npm install
npm run build
```

---

## 💻 사용 방법

### 기본 사용법

1. **앱 실행** - 설치된 앱을 실행
2. **캐릭터 선택** - GIF 파일 업로드 (또는 기본 캐릭터 사용)
3. **알림 설정**
   - 알림 간격: 30분 ~ 4시간
   - 노출시간: 5초 ~ 30초
   - 메시지: 자신만의 메시지 작성 (최대 30글자)
4. **저장 & 시작** - 설정 저장 및 알림 시작
5. **완료!** - 설정한 시간마다 캐릭터가 나타남

### 예시 시나리오

```
📌 업무 중 정기적으로 휴식 상기
- 알림 간격: 2시간
- 노출시간: 15초
- 메시지: "일어나서 스트레칭 하자! 💪"
```

---

## 🛠️ 기술 스택

| 기술 | 버전 |
|------|------|
| **Electron** | Latest |
| **Node.js** | 14+ |
| **HTML5** | - |
| **CSS3** | - |
| **JavaScript (Vanilla)** | ES6+ |

---

## 📁 프로젝트 구조

```
character-notification-app/
├── main.js                      # Electron 메인 프로세스
├── preload.js                   # Electron 프리로드 스크립트
├── index.html                   # 앱 UI (Electron용)
├── character_notification_app.html  # 웹 브라우저용
├── package.json                 # 프로젝트 설정
├── manifest.json                # 메타데이터
├── .gitignore                   # Git 무시 파일
├── README.md                    # 이 파일
└── dist/                        # 빌드된 실행 파일 (자동 생성)
```

---

## 🎨 커스터마이징

### 앱 아이콘 변경

1. `icon.png` 파일을 `256x256` 크기 이상의 PNG로 교체
2. Windows용으로 `icon.ico` 파일도 준비 (또는 PNG를 ICO로 변환)
3. `package.json`의 build 섹션 업데이트

### 색상 커스터마이징

`index.html`의 CSS 변수 수정:

```css
--color-primary: #667eea;    /* 주색 */
--color-secondary: #764ba2;  /* 보조색 */
```

### 앱 이름 변경

`package.json`에서 수정:

```json
{
  "name": "my-custom-app",
  "build": {
    "productName": "My Custom App"
  }
}
```

---

## 📝 설정 저장 위치

앱의 모든 설정은 로컬스토리지에 저장됩니다.

**Windows:**
```
C:\Users\YourName\AppData\Local\캐릭터 알림
```

**macOS:**
```
~/Library/Application Support/캐릭터 알림
```

**Linux:**
```
~/.config/캐릭터 알림
```

---

## 🐛 버그 리포트

버그를 발견하셨나요? [Issues 탭](https://github.com/YOUR_USERNAME/character-notification-app/issues)에서 리포트해주세요.

**포함할 정보:**
- OS 및 버전
- 앱 버전
- 상세한 재현 방법
- 스크린샷 (가능한 경우)

---

## 💡 기능 제안

새로운 기능을 제안하고 싶으신가요? [Discussions 탭](https://github.com/YOUR_USERNAME/character-notification-app/discussions)에서 공유해주세요!

**아이디어 예:**
- 다양한 알림음
- 알림 스타일 커스터마이징
- 요일별 다른 알림 설정
- 통계 기능

---

## 🤝 기여 (Contribution)

이 프로젝트에 기여하고 싶으신가요?

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 라이선스

이 프로젝트는 **MIT License** 하에 라이선스됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

## 🙏 감사

이 프로젝트는 다음 오픈소스 프로젝트들을 사용합니다:

- [Electron](https://www.electronjs.org/)
- [electron-builder](https://www.electron.build/)

---

## 🎉 마지막으로

```
Made with ❤️ using Electron
```

---

**Version:** 1.0.0  
**Last Updated:** 2026년 5월  
**Status:** Active Development 🚀

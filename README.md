# 🎭 Character Notification

주기적으로 화면에 나타나 일을 상기시켜주는 **데스크톱 애플리케이션**

---

## 🚀 빠른 시작

### 1️⃣ 프로그램 설치 (가장 간단한 방법)

[Releases](https://github.com/hello-pebble/character-notification-app/releases)에서 **Character Notification Setup 1.0.0.exe** 다운로드

더블클릭으로 실행 → 설치 완료 → 시작 메뉴에서 실행

### 2️⃣ 개발 환경에서 실행

```bash
# 저장소 복제
git clone https://github.com/hello-pebble/character-notification-app.git
cd character-notification-app

# 의존성 설치
npm install

# 앱 실행
npm start
```

### 3️⃣ 실행 파일 빌드

```bash
npm run build
```

`dist` 폴더에 설치 파일 생성

---

## 📋 사용 방법

1. **GIF/이미지 파일 선택** - 좋아하는 캐릭터 업로드
2. **알림 간격 설정** - 30분 ~ 4시간 범위에서 선택
3. **이미지 노출시간 설정** - 5초 ~ 30초 범위에서 선택
4. **알림 메시지 입력** - 최대 30글자 (선택사항)
5. **저장 & 시작 클릭** - 설정 완료!
6. **설정한 시간마다 캐릭터 알림 나타남**

---

## ✨ 주요 기능

- 🖼️ 사용자 정의 GIF/이미지 선택
- ⏱️ 알림 간격 자유롭게 설정
- 👀 이미지 표시 시간 조절
- 💬 알림 메시지 커스텀
- 💾 프로그램 종료 시 설정 초기화
- 🖥️ 독립적인 데스크톱 앱

---

## 🛠️ 기술 스택

- **Electron** - 데스크톱 앱 프레임워크
- **JavaScript** - 순수 JavaScript (라이브러리 없음)
- **HTML5/CSS3** - UI 구성

---

## 📦 시스템 요구사항

| 항목 | 요구사항 |
|------|---------|
| **OS** | Windows 10+, macOS 10.13+, Linux |
| **메모리** | 최소 500MB |
| **Node.js** | 14.0.0 이상 (개발 시에만) |

---

## 📁 프로젝트 구조

```
character-notification-app/
├── main.js                      # Electron 메인 프로세스
├── preload.js                   # 프리로드 스크립트
├── index.html                   # 앱 UI
├── notification.html            # 알림 창 UI
├── notification-preload.js      # 알림 창 프리로드
├── package.json                 # 프로젝트 설정
└── .gitignore                   # Git 무시 파일
```

---

## 🐛 문제 해결

### "프로그램이 실행되지 않아요"
1. Windows 10 이상 사용 확인
2. 방화벽 확인
3. 재부팅 후 다시 시도

### "알림이 안 나타나요"
1. GIF 파일이 선택되었는지 확인
2. "저장 & 시작" 버튼 클릭 확인
3. 설정한 시간이 지났는지 확인

---

## 📄 라이선스

MIT License

---

## 🤝 기여

버그 리포트나 기능 제안은 [Issues](https://github.com/hello-pebble/character-notification-app/issues)에서!

---

**Made with ❤️ using Electron**

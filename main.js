const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;
let notificationWindow;
let notificationTimer;
let notificationData = {};

// 앱 생성
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 500,
    height: 900,
    minWidth: 400,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.png')
  });

  mainWindow.loadFile('index.html');

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// 투명한 알림 창 생성
function createNotificationWindow() {
  if (notificationWindow) {
    notificationWindow.destroy();
  }

  notificationWindow = new BrowserWindow({
    width: 400,
    height: 400,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    focusable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'notification-preload.js')
    }
  });

  notificationWindow.loadFile('notification.html');

  notificationWindow.on('closed', () => {
    notificationWindow = null;
  });
}

// 앱 시작
app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC 이벤트: 알림 시작
ipcMain.on('start-notification', (event, config) => {
  notificationData = config;
  
  if (notificationTimer) {
    clearInterval(notificationTimer);
  }

  const interval = config.notificationInterval * 60 * 1000;

  showNotification();

  notificationTimer = setInterval(() => {
    showNotification();
  }, interval);
});

// IPC 이벤트: 알림 중지
ipcMain.on('stop-notification', () => {
  if (notificationTimer) {
    clearInterval(notificationTimer);
    notificationTimer = null;
  }
  if (notificationWindow) {
    notificationWindow.destroy();
    notificationWindow = null;
  }
});

// IPC 이벤트: 창 최소화
ipcMain.on('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

// IPC 이벤트: 알림 데이터 저장
ipcMain.on('save-notification-data', (event, data) => {
  notificationData = data;
});

// 알림 표시
function showNotification() {
  createNotificationWindow();
  
  if (notificationWindow) {
    setTimeout(() => {
      notificationWindow.webContents.send('show-notification', notificationData);
    }, 100);
  }
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

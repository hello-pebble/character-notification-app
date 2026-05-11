const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('notificationAPI', {
  onShowNotification: (callback) => ipcRenderer.on('show-notification', (event, data) => callback(data)),
  removeListener: () => ipcRenderer.removeAllListeners('show-notification')
});

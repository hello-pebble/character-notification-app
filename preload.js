const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  startNotification: (config) => ipcRenderer.send('start-notification', config),
  stopNotification: () => ipcRenderer.send('stop-notification'),
  onTriggerNotification: (callback) => ipcRenderer.on('trigger-notification', callback),
  removeNotificationListener: () => ipcRenderer.removeAllListeners('trigger-notification'),
  minimizeWindow: () => ipcRenderer.send('minimize-window')
});

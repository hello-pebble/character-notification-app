const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('widgetAPI', {
  onWidgetNotification: (callback) => ipcRenderer.on('trigger-widget-notification', callback),
  requestGifData: () => ipcRenderer.invoke('get-gif-data'),
  onRequestGifData: (callback) => ipcRenderer.on('request-gif-data', callback),
  sendGifData: (gifData) => ipcRenderer.send('send-gif-data', gifData)
});

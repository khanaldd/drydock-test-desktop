const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('notes', {
  all: () => ipcRenderer.invoke('notes'),
  add: text => ipcRenderer.invoke('add', String(text)),
});

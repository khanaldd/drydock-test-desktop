const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { addNote } = require('./notes');

const file = () => path.join(app.getPath('userData'), 'notes.json');
const read = () => { try { return JSON.parse(fs.readFileSync(file(), 'utf8')); } catch { return []; } };

app.whenReady().then(() => {
  ipcMain.handle('notes', () => read());
  ipcMain.handle('add', (_event, text) => {
    const notes = addNote(read(), text);
    fs.writeFileSync(file(), JSON.stringify(notes));
    return notes;
  });
  const win = new BrowserWindow({
    width: 720, height: 520, title: 'Desk notes',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true },
  });
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());

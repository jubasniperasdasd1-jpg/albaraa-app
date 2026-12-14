// تطبيق سطح المكتب (Electron) — © 2026 عبدالله العبدالله. جميع الحقوق محفوظة.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

if (!app.requestSingleInstanceLock()) { app.quit(); process.exit(0); }

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1366, height: 860, minWidth: 900, minHeight: 600,
    title: 'مكتب البراء للمقاولات',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    backgroundColor: '#020617',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
  // الروابط الخارجية (واتساب، بريد، هاتف) تُفتح في البرنامج الافتراضي وليس داخل التطبيق
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^(https?|mailto|tel):/i.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); if (/^(https?|mailto|tel):/i.test(url)) shell.openExternal(url); } });
  win.webContents.on('before-input-event', (e, i) => { if (i.key === 'F11' && i.type === 'keyDown') win.setFullScreen(!win.isFullScreen()); });
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

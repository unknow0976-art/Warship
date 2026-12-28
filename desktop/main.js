const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Lets the game play sound without waiting for a click.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ width: 1280, height: 720, backgroundColor: '#000000', show: false, webPreferences: { devTools: false } });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  // F11 toggles full screen.
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
});

app.on('window-all-closed', () => app.quit());

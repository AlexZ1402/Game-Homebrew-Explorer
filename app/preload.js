const { contextBridge, ipcRenderer: i } = require('electron');
contextBridge.exposeInMainWorld('native', {
  pick: t => i.invoke('pick', t), lang: l => i.invoke('lang', l), list: p => i.invoke('list', p), stat: p => i.invoke('stat', p),
  read: (p, o, l) => i.invoke('read', p, o, l), show: p => i.invoke('show', p)
});

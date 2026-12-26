# Game-Homebrew-Explorer

[Deutsch](#deutsch) · [English](#english)

![Game-Homebrew-Explorer](docs/screenshot.png)

*Alle Cover und Titel in den Bildern sind Platzhalter. / All covers and titles shown are placeholders.*

---

## Deutsch

Zeigt deine lokale Spiele- und Homebrew-Sammlung für PS5 und PS4 mit Covern an. Läuft komplett offline.

**Version 0.8a** (frühe Vorabversion) · [Download](https://github.com/AlexZ1402/Game-Homebrew-Explorer/releases)

### Funktionen

- Liest Titel, ID, Version und Cover direkt aus den Dateien
- Tabs für **Spiele**, **Updates** und **DLC**, mit Zuordnung zum passenden Spiel
- 2 bis 10 Cover pro Reihe, passt sich dem Bildschirm an
- Suche, Filter, Sortierung, eigene Cover und Namen
- Keine Netzwerkverbindung; deine Dateien werden nur gelesen, nie verändert

![Details](docs/details.png)

### Unterstützte Formate

| Format | Hinweis |
|---|---|
| Ordner mit `sce_sys` | PS5 und PS4 |
| `.pkg` | soweit Titel und Cover unverschlüsselt vorliegen |
| `.exfat` | |
| `.ffpkg` | UFS2 |
| `.ffpfs`, `.ffpfsc` | unsigniert und unverschlüsselt, auch mit verschachteltem Abbild |

PS5-Updates werden bisher nur am Datei- oder Ordnernamen erkannt, zum Beispiel `-patch` oder `Update`.
Falsch einsortierte Einträge lassen sich in den Details über „Art“ korrigieren.

### Starten

**AppImage (Linux, 64 Bit):**

```sh
chmod +x Game-Homebrew-Explorer-x86_64.AppImage
./Game-Homebrew-Explorer-x86_64.AppImage
```

**Ohne Installation:** `app/index.html` in Chrome oder Edge öffnen.

**Aus dem Quellcode:**

```sh
npm install
npm start        # starten
npm run build    # AppImage bauen, benötigt curl und squashfs-tools
```

### Was das Programm nicht tut

Game-Homebrew-Explorer erstellt, entschlüsselt, lädt oder verteilt keine Spiele und umgeht keinen Kopierschutz.
Es enthält keine Spieldaten, Schlüssel oder Cover. Bitte nur mit Homebrew und Inhalten verwenden, die du rechtmäßig nutzen darfst.

### Rechtliches

Dies ist ein unabhängiges Projekt und kein Produkt von Sony Interactive Entertainment. Es besteht keine Verbindung zu Sony.
„PlayStation“, „PS4“ und „PS5“ sind Marken der Sony Interactive Entertainment Inc. und werden hier nur zur Angabe der Kompatibilität genannt.

---

## English

Shows your local PS5 and PS4 game and homebrew collection with cover art. Runs entirely offline.

**Version 0.8a** (early preview) · [Download](https://github.com/AlexZ1402/Game-Homebrew-Explorer/releases)

The app's interface is currently in German only.

### Features

- Reads title, ID, version and cover directly from your files
- Tabs for **games** (Spiele), **updates** and **DLC**, each linked to the matching game
- 2 to 10 covers per row, adapts to your screen
- Search, filters, sorting, custom covers and names
- No network connection; your files are only read, never changed

### Supported formats

| Format | Notes |
|---|---|
| Folders containing `sce_sys` | PS5 and PS4 |
| `.pkg` | as long as title and cover are not encrypted |
| `.exfat` | |
| `.ffpkg` | UFS2 |
| `.ffpfs`, `.ffpfsc` | unsigned and unencrypted, including nested images |

PS5 updates are currently detected by file or folder name only, for example `-patch` or `Update`.
If an entry ends up in the wrong tab, open it and change its type under "Art".

### Getting started

**AppImage (Linux, 64-bit):**

```sh
chmod +x Game-Homebrew-Explorer-x86_64.AppImage
./Game-Homebrew-Explorer-x86_64.AppImage
```

**Without installing:** open `app/index.html` in Chrome or Edge.

**From source:**

```sh
npm install
npm start        # run
npm run build    # build the AppImage, needs curl and squashfs-tools
```

### What it does not do

Game-Homebrew-Explorer does not create, decrypt, download or distribute games, and it does not bypass copy protection.
It contains no game data, keys or cover art. Please use it only with homebrew and content you are legally entitled to use.

### Legal

This is an independent project. It is not a Sony Interactive Entertainment product and is not affiliated with Sony.
"PlayStation", "PS4" and "PS5" are trademarks of Sony Interactive Entertainment Inc. and are mentioned only to describe compatibility.

---

## Lizenz und Dank / License and credits

- Lizenz / License: [GPL-3.0-or-later](LICENSE)
- [MkPFS](https://github.com/PSBrew/MkPFS) (GPLv3): Referenz für den Aufbau der PFS- und PFSC-Abbilder / reference for the PFS and PFSC image layout
- [Electron](https://www.electronjs.org/) (MIT), [AppImage type2-runtime](https://github.com/AppImage/type2-runtime) (MIT)

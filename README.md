# Game-Homebrew-Explorer

[Deutsch](#deutsch) · [English](#english) · [Русский](#русский)

![Game-Homebrew-Explorer](docs/screenshot-en.png)

*Alle Cover und Titel in den Bildern sind Platzhalter. / All covers and titles shown are placeholders. / Все обложки и названия на изображениях вымышлены.*

---

## Deutsch

Zeigt deine lokale Spiele- und Homebrew-Sammlung für PS5 und PS4 mit Covern an. Läuft komplett offline.

**Version 0.9.1a** (frühe Vorabversion) · [Download](https://github.com/AlexZ1402/Game-Homebrew-Explorer/releases)

### Funktionen

- Liest Titel, ID, Version und Cover direkt aus den Dateien
- Tabs für **Spiele**, **Updates** und **DLC**, mit Zuordnung zum passenden Spiel
- 2 bis 10 Cover pro Reihe, passt sich dem Bildschirm an
- Suche, Filter, Sortierung, eigene Cover und Namen
- Oberfläche auf Deutsch, Englisch und Russisch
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

**Version 0.9.1a** (early preview) · [Download](https://github.com/AlexZ1402/Game-Homebrew-Explorer/releases)

### Features

- Reads title, ID, version and cover directly from your files
- Tabs for **games**, **updates** and **DLC**, each linked to the matching game
- 2 to 10 covers per row, adapts to your screen
- Search, filters, sorting, custom covers and names
- Interface in English, German and Russian
- No network connection; your files are only read, never changed

![Details](docs/details-en.png)

### Supported formats

| Format | Notes |
|---|---|
| Folders containing `sce_sys` | PS5 and PS4 |
| `.pkg` | as long as title and cover are not encrypted |
| `.exfat` | |
| `.ffpkg` | UFS2 |
| `.ffpfs`, `.ffpfsc` | unsigned and unencrypted, including nested images |

PS5 updates are currently detected by file or folder name only, for example `-patch` or `Update`.
If an entry ends up in the wrong tab, open it and change its "Type".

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

## Русский

Показывает вашу локальную коллекцию игр и homebrew для PS5 и PS4 с обложками. Работает полностью офлайн.

**Версия 0.9.1a** (ранняя предварительная версия) · [Скачать](https://github.com/AlexZ1402/Game-Homebrew-Explorer/releases)

### Возможности

- Читает название, ID, версию и обложку прямо из файлов
- Вкладки **Игры**, **Обновления** и **DLC** с привязкой к соответствующей игре
- От 2 до 10 обложек в ряду, подстраивается под размер экрана
- Поиск, фильтры, сортировка, свои обложки и названия
- Интерфейс на русском, немецком и английском языках
- Без подключения к сети; файлы только читаются и никогда не изменяются

![Подробности](docs/details-ru.png)

### Поддерживаемые форматы

| Формат | Примечание |
|---|---|
| Папки с `sce_sys` | PS5 и PS4 |
| `.pkg` | если название и обложка не зашифрованы |
| `.exfat` | |
| `.ffpkg` | UFS2 |
| `.ffpfs`, `.ffpfsc` | без подписи и шифрования, включая вложенные образы |

Обновления PS5 пока распознаются только по имени файла или папки, например `-patch` или `Update`.
Если запись попала не на ту вкладку, откройте её и измените «Тип».

### Запуск

**AppImage (Linux, 64 бит):**

```sh
chmod +x Game-Homebrew-Explorer-x86_64.AppImage
./Game-Homebrew-Explorer-x86_64.AppImage
```

**Без установки:** откройте `app/index.html` в Chrome или Edge.

**Из исходного кода:**

```sh
npm install
npm start        # запуск
npm run build    # сборка AppImage, нужны curl и squashfs-tools
```

### Чего программа не делает

Game-Homebrew-Explorer не создаёт, не расшифровывает, не скачивает и не распространяет игры и не обходит защиту от копирования.
В ней нет игровых данных, ключей и обложек. Используйте её только с homebrew и материалами, на использование которых у вас есть законное право.

### Правовая информация

Это независимый проект, а не продукт Sony Interactive Entertainment. Он никак не связан с Sony.
«PlayStation», «PS4» и «PS5» являются товарными знаками Sony Interactive Entertainment Inc. и упоминаются только для указания совместимости.

---

## Lizenz und Dank / License and credits / Лицензия и благодарности

- Lizenz / License: [GPL-3.0-or-later](LICENSE)
- [MkPFS](https://github.com/PSBrew/MkPFS) (GPLv3): Referenz für den Aufbau der PFS- und PFSC-Abbilder / reference for the PFS and PFSC image layout
- [Electron](https://www.electronjs.org/) (MIT), [AppImage type2-runtime](https://github.com/AppImage/type2-runtime) (MIT)

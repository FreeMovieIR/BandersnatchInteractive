<div align="center">

# Black Mirror: Bandersnatch — Interactive Player

**FreeMovie Edition** · Open-source HTML5 interactive player for the full `5:12:14` cut

[![FreeMovie](https://img.shields.io/badge/FreeMovie-Download%20Movie-f59e0b?style=for-the-badge)](https://freemovieir.github.io/movie/index.html?id=569547)
[![Live Repo](https://img.shields.io/badge/GitHub-BandersnatchInteractive-18181b?style=for-the-badge&logo=github)](https://github.com/FreeMovieIR/BandersnatchInteractive)
[![Android TV](https://img.shields.io/badge/Android%20TV-Native%20Support-1e293b?style=for-the-badge&logo=android)](https://github.com/FreeMovieIR/freemovie-android-tv)
[![License](https://img.shields.io/badge/License-Unlicense-27272a?style=for-the-badge)](LICENSE)

[**دانلود فیلم از فیری مووی**](https://freemovieir.github.io/movie/index.html?id=569547) · [**راهنمای فارسی**](#راهنمای-فارسی) · [**اکوسیستم فیری مووی**](#اکوسیستم-فیری-موی--freemovie-ecosystem)

</div>

---

## Overview

Play **Black Mirror: Bandersnatch** (`5:12:14`) interactively right inside your browser using your local video file. Every choice, branch memory, and subtitle track stays completely local on your device with zero uploads, zero ads, and zero logins.

### Preview

| Fullscreen mode | Player view |
| :---: | :---: |
| ![Fullscreen](screenshot/full-screen.png) | ![Windowed](screenshot/non-full-screen.png) |

---

## Key Features

- **Direct FreeMovie download link** on the launcher screen, player top bar, and shortcuts modal (`id=569547`).
- **Built-in custom player controls** with play/pause, clickable segment seekbar, volume/mute, playback speed (`0.5x` to `2x`), fullscreen toggle, and auto-hiding bars.
- **Direct subtitle switcher** inside the player control bar for **16 subtitle languages** (no right-click workaround needed).
- **Bilingual UI (Persian RTL / English LTR)** plus complete **Persian choice button translations** (`assets/choices/fa.js`) alongside English, French, and Russian.
- **Branch History Drawer** to review visited chapters and jump back to explore alternate endings.
- **Safer interactive engine** replacing `eval()` with a recursive AST precondition evaluator, wrapped `localStorage`, corrected ISO `srclang` codes across all 16 `<track>` elements, drag-and-drop visual feedback, file type validation, duration mismatch notice, and codec error recovery.
- **Upgraded phone keypad scene** (`20541`) with native `<button>` elements and physical keyboard `0–9` / `Backspace` input.
- **Keyboard accessibility** with visible `:focus-visible` outlines, `Escape` closing for modals/drawers, and an in-app reset confirmation modal.
- **Native Android & Android TV integration** inside [freemovie-android-tv](https://github.com/FreeMovieIR/freemovie-android-tv) (TV + Mobile ExoPlayer) and engine sync inside [freemovie-android](https://github.com/FreeMovieIR/freemovie-android).

---

## Quick Start (English)

1. Download the `5:12:14` interactive cut of **Black Mirror: Bandersnatch** from [FreeMovie](https://freemovieir.github.io/movie/index.html?id=569547).
2. Open `index.html` in **Google Chrome**, **Edge**, or another Chromium-based browser (Firefox codec support for MKV varies).
3. Drag and drop the video file onto the launcher zone (or click **Browse local file**).
4. Pick your **Subtitle language** and **Choice buttons language** (`FA / EN / FR / RU`) either before starting or anytime from the player bar.

### Tested releases

- `Black.Mirror.Bandersnatch.2018.720p.WEB-DL.x264.DUAL.mkv`
- `Black.Mirror.Bandersnatch.2018.MULTi.1080p.NF.WEB-DL.x264-NSP.mkv`
- `Black.Mirror.Bandersnatch.2018.MULTi.720p.NF.WEB-DL.x264-NSP.mkv`

---

## Supported Subtitles (16)

| Language | ISO | Language | ISO |
| :--- | :---: | :--- | :---: |
| **Persian (فارسی)** | `fa` | **English** | `en` |
| Arabic (العربية) | `ar` | Spanish (Español) | `es` |
| French (Français) | `fr` | French Forced | `fr` |
| German (Deutsch) | `de` | Greek (Ελληνικά) | `el` |
| Hebrew (עברית) | `he` | Hungarian (Magyar) | `hu` |
| Indonesian | `id` | Korean (한국어) | `ko` |
| Polish (Polski) | `pl` | Portuguese | `pt` |
| Russian (Русский) | `ru` | Turkish (Türkçe) | `tr` |

---

## Keyboard Shortcuts

| Key | Action |
| :---: | :--- |
| `Space` | Play / Pause |
| `F` | Toggle fullscreen |
| `M` | Mute / unmute audio |
| `R` | Restart film from initial segment |
| `←` / `→` | Jump to previous / next choice or segment |
| `↑` / `↓` | Adjust playback speed |
| `0–9` / `Backspace` | Enter digits in the phone keypad scene |
| `?` | Open shortcuts panel |
| `Esc` | Close active modal or history drawer |

---

## راهنمای فارسی

این نسخه از پخش‌کننده تعاملی **Black Mirror: Bandersnatch** برای کاربران **فیری مووی** بازطراحی و بهینه‌سازی شده است:

1. فایل ویدیویی کامل تعاملی (مدت `5:12:14`) را از [صفحه بندرسنچ در سایت فیری مووی](https://freemovieir.github.io/movie/index.html?id=569547) دانلود کنید.
2. صفحه `index.html` را در **Google Chrome**، **Edge** یا مرورگرهای مبتنی بر **Chromium** باز کنید.
3. فایل فیلم را داخل کادر آپلود بکشید و رها کنید (یا روی دکمه انتخاب فایل کلیک کنید).
4. زبان **زیرنویس** و زبان **دکمه‌های انتخاب** (**فارسی**، انگلیسی، فرانسوی یا روسی) را مستقیماً از صفحه اول یا نوار کنترل پایین پلیر انتخاب کنید.
5. تمام انتخاب‌ها و تاریخچه مسیر شما به‌صورت محلی در مرورگر ذخیره می‌شوند و هر زمان خواستید از کشوی **تاریخچه (History)** می‌توانید به صحنه‌های قبلی برگردید و پایان‌های دیگر را امتحان کنید.

> **پخش تعاملی روی تلویزیون و موبایل:** موتور تعاملی بندرسنچ (`BandersnatchEngine`) به‌صورت **Native و بدون WebView** به اپلیکیشن [FreeMovie Android TV](https://github.com/FreeMovieIR/freemovie-android-tv) (هر دو نسخه TV و Mobile) و مخزن [FreeMovie Android](https://github.com/FreeMovieIR/freemovie-android) اضافه شده است.

---

## اکوسیستم فیری مووی / FreeMovie Ecosystem

**FreeMovie** مجموعه‌ای آزاد، متن‌باز، بدون تبلیغ و رایگان برای جستجو، تماشا و مدیریت فیلم و سریال است:

| پروژه | توضیح | لینک |
| :--- | :--- | :--- |
| **FreeMovie Web** | وب‌سایت اصلی فیری مووی (دانلود فیلم و سریال) | [freemovieir.github.io](https://freemovieir.github.io) · [Repo](https://github.com/FreeMovieIR/freemovieir.github.io) |
| **FreeMovie Android TV** | اپلیکیشن نیتیو اندروید تی‌وی و موبایل (Kotlin + Compose + ExoPlayer) با پشتیبانی بومی پخش تعاملی بندرسنچ | [GitHub](https://github.com/FreeMovieIR/freemovie-android-tv) |
| **FreeMovie Android** | مخزن اپلیکیشن اندروید (مجهز به موتور تعاملی بندرسنچ) | [GitHub](https://github.com/FreeMovieIR/freemovie-android) |
| **FreeMovie TV Remote** | اپلیکیشن ریموت کنترل گوشی برای کنترل تلویزیون و ارسال زیرنویس | [GitHub](https://github.com/FreeMovieIR/freemovie-android-tv-remote) |
| **FreeMovie Chrome Extension** | افزونه مرورگر کروم برای دسترسی سریع به فیری مووی | [GitHub](https://github.com/FreeMovieIR/freemovie-extension-chrome) |
| **FreeMovie Telegram Bot** | ربات تلگرام فیری مووی برای جستجو و دریافت لینک | [GitHub](https://github.com/FreeMovieIR/freemovie-telegram-bot) |
| **FreeMovie Frontend Vue** | رابط وب جایگزین توسعه‌یافته با Vue | [GitHub](https://github.com/FreeMovieIR/freemovie-frontend-vue) |
| **Bandersnatch Interactive** | همین پروژه: پخش‌کننده تعاملی وب برای Black Mirror: Bandersnatch | [GitHub](https://github.com/FreeMovieIR/BandersnatchInteractive) |

---

## Credits

- Original interactive player concept & data: [joric/bandersnatch](https://github.com/joric/bandersnatch)
- HTML5 player & subtitle collection: [Mehotkhan](https://github.com/mehotkhan)
- Engine fixes & improvements: [CyberShadow](https://github.com/CyberShadow)
- FreeMovie Edition, Persian UI & choice translations, custom player & native Android/TV integration: [FreeMovieIR](https://github.com/FreeMovieIR)

---

## License

Released into the public domain under the [Unlicense](LICENSE).

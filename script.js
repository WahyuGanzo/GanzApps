/* =========================================================
   GANZAPPS — DATA SOFTWARE TERPUSAT & LOGIKA SEMUA HALAMAN
   Dipakai bersama oleh index.html dan katalog.html
   ========================================================= */

// Jumlah card yang ditampilkan di halaman beranda (index.html)
// Jika total SOFTWARE_DATA > HOME_SOFTWARE_LIMIT, tombol "Lihat selengkapnya" otomatis muncul
const HOME_SOFTWARE_LIMIT = 6;

// Ikon SVG Platform (Android, Linux, Windows, Apple)
const PLATFORM_ICONS = {
  windows: {
    label: 'Windows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5.5L10.8 4.4V11.5H3V5.5ZM11.9 4.2L21 3V11.5H11.9V4.2ZM3 12.6H10.8V19.7L3 18.6V12.6ZM11.9 12.6H21V21L11.9 19.8V12.6Z"/></svg>`
  },
  apple: {
    label: 'Apple (macOS / iOS)',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 12.6C16.5 10.3 18.4 9.1 18.5 9C17.4 7.4 15.7 7.2 15.1 7.1C13.7 7 12.3 8 11.6 8C10.9 8 9.8 7.1 8.6 7.1C7.1 7.1 5.7 8 4.9 9.4C3.3 12.2 4.5 16.3 6 18.5C6.8 19.6 7.7 20.8 8.9 20.8C10.1 20.8 10.5 20 11.9 20C13.3 20 13.7 20.8 14.9 20.8C16.2 20.8 17 19.7 17.7 18.6C18.6 17.3 19 16 19 15.9C19 15.8 16.5 14.9 16.5 12.6ZM14.2 5.4C14.8 4.6 15.3 3.5 15.2 2.4C14.2 2.4 13 3.1 12.4 3.8C11.8 4.5 11.3 5.6 11.4 6.7C12.5 6.8 13.6 6.2 14.2 5.4Z"/></svg>`
  },
  linux: {
    label: 'Linux',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C9.8 2 8.4 3.7 8.4 6.2C8.4 7.5 8.6 8.6 8.2 9.7C7.1 11.4 5.5 13.4 5.5 16.3C5.5 18.3 6.6 19.5 8.2 19.8C8.3 20.9 9.2 21.5 10.4 21.5H13.6C14.8 21.5 15.7 20.9 15.8 19.8C17.4 19.5 18.5 18.3 18.5 16.3C18.5 13.4 16.9 11.4 15.8 9.7C15.4 8.6 15.6 7.5 15.6 6.2C15.6 3.7 14.2 2 12 2ZM10.4 6.3C10.4 5.8 10.7 5.5 11.1 5.5C11.5 5.5 11.8 5.8 11.8 6.3C11.8 6.8 11.5 7.1 11.1 7.1C10.7 7.1 10.4 6.8 10.4 6.3ZM12.9 7.1C12.5 7.1 12.2 6.8 12.2 6.3C12.2 5.8 12.5 5.5 12.9 5.5C13.3 5.5 13.6 5.8 13.6 6.3C13.6 6.8 13.3 7.1 12.9 7.1ZM12 9.4C10.9 9.4 10.1 8.9 10.1 8.4C10.1 8 10.9 7.7 12 7.7C13.1 7.7 13.9 8 13.9 8.4C13.9 8.9 13.1 9.4 12 9.4ZM12 18.7C9.7 18.7 8.4 17.2 8.4 15.1C8.4 13.1 9.8 11.1 12 11.1C14.2 11.1 15.6 13.1 15.6 15.1C15.6 17.2 14.3 18.7 12 18.7Z"/></svg>`
  },
  android: {
    label: 'Android',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 9.5L19.4 6.4C19.6 6.1 19.5 5.7 19.2 5.5C18.9 5.3 18.5 5.4 18.3 5.7L16.5 8.9C15.1 8.3 13.6 8 12 8C10.4 8 8.9 8.3 7.5 8.9L5.7 5.7C5.5 5.4 5.1 5.3 4.8 5.5C4.5 5.7 4.4 6.1 4.6 6.4L6.4 9.5C3.9 10.9 2.3 13.4 2 16.5H22C21.7 13.4 20.1 10.9 17.6 9.5ZM8.5 13.8C7.9 13.8 7.4 13.3 7.4 12.7C7.4 12.1 7.9 11.6 8.5 11.6C9.1 11.6 9.6 12.1 9.6 12.7C9.6 13.3 9.1 13.8 8.5 13.8ZM15.5 13.8C14.9 13.8 14.4 13.3 14.4 12.7C14.4 12.1 14.9 11.6 15.5 11.6C16.1 11.6 16.6 12.1 16.6 12.7C16.6 13.3 16.1 13.8 15.5 13.8Z"/></svg>`
  }
};

/*
 * DATA SOFTWARE CONTOH
 * - Isi "logoUrl" dengan URL gambar logo (atau path lokal seperti "assets/logo.png").
 *   Jika "logoUrl" dikosongkan, website otomatis memakai "logoSvg" (atau inisial nama aplikasi).
 * - Periksa dan perbarui nomor versi, tautan rilis, dan lisensi langsung dari halaman GitHub masing-masing.
 */
const SOFTWARE_DATA = [
    {
    "id": "ArtCraft Launcher",
    "name": "ArtCraft Launcher",
    "developer": "storytold",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/storytold/craft-launcher/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.artcraft-launcher.png",
    "description": "ArtCraft Launcher adalah aplikasi native ringan yang menjadi satu tempat terpusat untuk memasang (install), memperbarui (update), dan membuka seluruh aplikasi dalam Craft App Suite (seperti PhotoCraft, LightCraft, FilmCraft, DesignCraft, VectorCraft, PdfCraft, EffectCraft, AniCraft, WordCraft, DeckCraft, GridCraft, CADCraft, SoundCraft, FigCraft, Craft Anything, TextureCraft, MaterialCraft, serta aplikasi komunitas SolidCraft, MailCraft, dan NoteCraft). Software ini memilihkan versi unduhan yang sesuai dengan sistem operasi serta prosesor pengguna, memverifikasi integritasnya, memberi notifikasi pembaruan, dan dapat berjalan di system tray atau menu bar.",
    "features": [
        "Instalasi satu klik (Install in one click) dengan pemilihan paket otomatis sesuai OS dan CPU serta verifikasi checksum SHA-256",
        "Pembaruan otomatis & pengecekan rilis GitHub disertai notifikasi (Stay up to date)",
        "Pembaruan mandiri untuk aplikasi launcher itu sendiri (Update and restart)",
        "Akses cepat dari satu jendela, system tray, atau menu bar (Always at hand)",
        "Craft Font Manager (jelajah koleksi Google Fonts/Noto, pratinjau, dan instalasi ke penyimpanan font bersama)",
        "Halaman Extensions (jelajah proyek publik di craft.ing untuk versi desktop)",
        "Katalog aplikasi, tautan unduhan platform, dan tautan craft.ing (untuk versi browser/web)",
        "Dukungan antarmuka multibahasa (15 bahasa termasuk Inggris, Jepang, Mandarin Sederhana/Tradisional, Jerman, Prancis, Spanyol, Rusia, dan lainnya)",
        "Pencatatan log otomatis (artcraft-launcher.log)"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "v0.21.1",
        "tech": "Rust",
        "license": "MIT",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/storytold/craft-launcher"
    },
    "downloadUrl": "https://getartcraft.com/",
    "repoUrl": "https://github.com/storytold/craft-launcher"
},
  {
    id: 'localsend',
    name: 'LocalSend',
    developer: 'Tien Do Nam',
    platforms: ['windows', 'apple', 'linux', 'android'],
    logoUrl: 'https://raw.githubusercontent.com/localsend/localsend/main/app/assets/img/logo-512.png',
    description:
      'LocalSend adalah alternatif AirDrop open-source lintas platform yang memungkinkan kamu berbagi file dan pesan ke perangkat terdekat melalui jaringan lokal tanpa koneksi internet maupun server eksternal.',
    features: [
      'Transfer file cepat via Wi-Fi lokal tanpa batas ukuran',
      'Enkripsi end-to-end otomatis menggunakan HTTPS',
      'Tidak memerlukan akun, login, atau koneksi internet',
      'Mendukung pengiriman teks, folder, dan banyak file sekaligus'
    ],
    compatibility: [
      { platform: 'windows', note: 'Windows 10 / 11 (64-bit)' },
      { platform: 'apple', note: 'macOS 11+ & iOS 13+' },
      { platform: 'linux', note: 'AppImage, Flatpak, DEB' },
      { platform: 'android', note: 'Android 7.0 atau terbaru' }
    ],
    details: {
      version: 'v1.17.0',
      tech: 'Flutter, Dart, Rust',
      license: 'MIT License',
      category: 'File Sharing / Utilitas',
      repo: 'github.com/localsend/localsend'
    },
    downloadUrl: 'https://github.com/localsend/localsend/releases',
    repoUrl: 'https://github.com/localsend/localsend'
  },
  {
    id: 'obs-lite',
    name: 'Obs Lite',
    developer: '25Dark25',
    platforms: ['windows', 'linux'],
    logoUrl: `https://raw.githubusercontent.com/25Dark25/ObsLite/8b0560f8caad98bc3ed68ba1b4d5978821a56c78/site/favicon.svg`,
    description:
      'Lightweight screen recorder for Windows and Linux (macOS experimental), a small alternative to OBS Studio for recording: on Windows a single ~8 MB .exe, on Linux a ~4 MB Flatpak, with no bundled browser. The interface follows OBS Studio, so OBS users find everything where they expect it.',
    features: [
      'Record the screen or a window, with desktop audio and microphone',
      'Hardware encoding (NVENC, Quick Sync, AMF, VA-API)',
      'Replay buffer',
      'Recording kept after a crash',
      'Microphone noise suppression',
      'Webcam',
      'Record only a region of the screen'
    ],
    compatibility: [
      { platform: 'windows', note: 'Windows 10 / 11 (64-bit)' },
      { platform: 'linux', note: 'Ubuntu, Flatpak, Wayland & X11' }
    ],
    details: {
      version: 'Lastest',
      tech: 'Rust, HTML, Other',
      license: 'GPL-2.0 License',
      category: 'Multimedia / Streaming',
      repo: 'https://github.com/25Dark25/ObsLite'
    },
    downloadUrl: 'https://github.com/25Dark25/ObsLite/releases',
    repoUrl: 'https://github.com/25Dark25/ObsLite'
  },
  {
    id: 'auvalys',
    name: 'Auvalys',
    developer: 'DAPZ.DEV',
    platforms: ['android'],
    logoUrl: `https://auvalys.id/assets/img/logo-tile.svg`,
    description:
      'Auvalys adalah aplikasi musik gratis untuk Android. Lirik yang tersinkron, chord gitar, Dynamic Island, poster dan video lirik untuk story, sampai impor playlist dari Spotify.',
    features: [
      'Lirik yang ikut jalan',
      'Dynamic Island di atas aplikasi lain',
      'Chord gitar yang pas dengan lagunya',
      'Bagikan lirik sebagai gambar atau video',
      'Bawa playlist dari Spotify',
      'Poster lagu yang bisa jadi video',
      'Recap dan streak',
      'Ekualiser yang mudah',
      'Speed up, slowed + reverb, 8D',
      'Kenali lagu',
      'Semua dari satu panel',
      '20 pilihan ikon',
      'Unduh untuk offline',
      'Terang atau gelap'
    ],
    compatibility: [
      { platform: 'android', note: 'Android 8.0+' }
    ],
    details: {
      version: 'Lastest',
      tech: '-',
      license: '-',
      category: 'Multimedia / Streaming',
      repo: 'https://auvalys.id/'
    },
    downloadUrl: 'https://auvalys.id/#unduh',
    repoUrl: 'https://auvalys.id/'
  },
  {
    "id": "mori",
    "name": "Mori",
    "developer": "coflyn",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/coflyn/Mori/main/assets/icon.png",
    "description": "Media downloader for Android and iOS. Paste a link from TikTok, Instagram, YouTube or 15 other.",
    "features": [
        "Quick Save opens from any share menu",
        "The download queue takes whole playlists",
        "Mori Tools compress and convert files",
        "The Mori CLI runs on macOS, Linux and Windows"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "CLIWindows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "CLIAppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "AAndroid 7.0ndroid 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "4.8.0",
        "tech": "TypeScript",
        "license": "GPL-3.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/coflyn/Mori"
    },
    "downloadUrl": "https://getmori.vercel.app/",
    "repoUrl": "https://github.com/coflyn/Mori"
},
{
    "id": "bitchord",
    "name": "BitChord",
    "developer": "kushagrasinghx",
    "platforms": [
        "android",
        "windows"
    ],
    "logoUrl": "https://raw.githubusercontent.com/kushagrasinghx/BitChord/7fea3d11b6e76d142ff78ce36fd24034c820cac0/app/src/main/assets/Logo.svg",
    "description": "A modern YouTube music client with clean aesthetics inspired from Apple Music",
    "features": [
        "Hi-Res lossless audio — FLAC/ALAC",
        "Gapless playback with true crossfade",
        "Automix [Beta]",
        "Offline downloads",
        "Local music library integration",
        "Background playback",
        "Apple-like lyrics animation",
        "Sign in with your Google account",
        "Spotify integration",
        "Discord Rich Presence"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "1.11.1",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/kushagrasinghx/BitChord"
    },
    "downloadUrl": "https://github.com/kushagrasinghx/BitChord/releases",
    "repoUrl": "https://github.com/kushagrasinghx/BitChord"
},
{
    "id": "metrolist",
    "name": "Metrolist",
    "developer": "metrolistgroup",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/MetrolistGroup/Metrolist/main/fastlane/metadata/android/en-US/images/icon.png",
    "description": "A free, open-source YouTube Music player for Android, iOS, Windows, macOS, and Linux. No ads, no clutter, just your music.",
    "features": [
        "Ad-free listening",
        "Synced lyrics",
        "Listen Together",
        "Casting",
        "Offline listening",
        "Audio controls"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "14.2.0",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/MetrolistGroup/Metrolist"
    },
    "downloadUrl": "https://metrolist.cc/",
    "repoUrl": "https://github.com/MetrolistGroup/Metrolist"
},
{
    "id": "convx",
    "name": "Convx",
    "developer": "cosmictaserdev-creator",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://github.com/cosmictaserdev-creator/Convx/blob/main/app_icons/icon-1024(10).png?raw=true",
    "description": "A free, open-source music player for Android with a Liquid Glass interface: real backdrop blur and refraction, synced lyrics, offline downloads and no telemetry at all. Built in Kotlin and Jetpack Compose. An iOS-inspired, Liquid Glass music player for Android. Real backdrop blur, springy motion, the whole YouTube Music catalogue, no ads, no telemetry, no account.",
    "features": [
        "Listen together",
        "Liquid glass",
        "Synced lyrics",
        "Offline downloads",
        "Lossless audio",
        "Auto-dj mixing",
        "Zero telemetry",
        "Material you"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "1.5.2",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/cosmictaserdev-creator/Convx"
    },
    "downloadUrl": "https://cosmictaser.de5.net/convx",
    "repoUrl": "https://github.com/cosmictaserdev-creator/Convx"
},
{
    "id": "archivetune",
    "name": "ArchiveTune",
    "developer": "rukamori",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/rukamori/IconPack/950d41259ef32b8f3ffef5651e6bf668c5790e15/previews/207115.png",
    "description": "The cutest music player\nfor Android.\nArchiveTune isn’t just another generic YouTube Music wrapper. It’s a fully custom-built player made with kotlin and jetpack compose, because we think your music should stay private, look clean, and work exactly the way you expect.",
    "features": [
        "Multiple account support with quick switching",
        "Ad-free playback with background listening",
        "Sponsor blocks support",
        "Support local file and local song playback",
        "Customizable player and notification interface",
        "Highly support android auto",
        "Fast startup and lightweight performance",
        "Live synced lyrics",
        "Lyrics translation, AI Lyrics translation and romanization",
        "Import playlist from spotify"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "16.1.0",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/rukamori/ArchiveTune"
    },
    "downloadUrl": "https://archivetune.miuka.moe/",
    "repoUrl": "https://github.com/rukamori/ArchiveTune"
},
{
    "id": "mochy-music",
    "name": "Mochy Music",
    "developer": "realidkroo",
    "platforms": [
        "android",
        "windows"
    ],
    "logoUrl": "https://raw.githubusercontent.com/realidkroo/Mochy-Music/refs/heads/main/assets/icon.png",
    "description": "A modern, cool, sleek music player. made with <3",
    "features": [
        "Login Spotify",
        "Customable Players",
        "Lossless Audio"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "10.4.0",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/realidkroo/Mochy-Music"
    },
    "downloadUrl": "https://mochy.fun/index.html",
    "repoUrl": "https://github.com/realidkroo/Mochy-Music"
},
{
    "id": "flow-tube",
    "name": "Flow",
    "developer": "A-EDev",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/Flow-Tube/Flow/refs/heads/main/Assets/logo.png",
    "description": "An open-source YouTube and YouTube Music client. No ads, no tracking, just a feed that learns on your device and nowhere else.",
    "features": [
        "SponsorBlock & DeArrow",
        "Return YouTube Dislike",
        "Background Play & PiP",
        "Floating Mini Player",
        "Downloads",
        "Casting",
        "Ambient Mode"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "Lastest",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/Flow-Tube/Flow"
    },
    "downloadUrl": "https://flow-tube.org/",
    "repoUrl": "https://github.com/Flow-Tube/Flow"
},
{
    "id": "mystralapp",
    "name": "MystralApp",
    "developer": "Lyy'Tzy Dev",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://mystral-download.my.id/logo.png",
    "description": "MystralApp adalah pemutar musik Android native yang dibangun dengan Kotlin dan Jetpack Compose. Putar lagu di latar belakang, atur suara dengan ekualiser, dan sinkronkan pustakamu ke semua perangkat.",
    "features": [
        "Pemutaran di latar belakang",
        "Ekualiser & bass boost",
        "Sinkron akun",
        "Tampilan kaca",
        "Cadangan & pulihkan",
        "Source terbuka"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "2.50.0",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/tratzy"
    },
    "downloadUrl": "https://mystral-download.my.id/",
    "repoUrl": "https://github.com/tratzy/lyytzy-music-android"
},
{
    "id": "aeri",
    "name": "Aeri",
    "developer": "grapedjuice",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/grapedjuice/ytm-rs/main/assets/icon/icon.png",
    "description": "Aeri is a native YouTube Music app for Windows, macOS and Linux, written in Rust. Word-by-word synced lyrics, romanization and 30 themes in a 14 MB download that draws nothing at all when you aren't looking.",
    "features": [
        "Your feed and library",
        "Even volume, quick skips",
        "Downloads for offline",
        "Upload your own files",
        "Feels like part of your desktop",
        "Updates itself",
        "Play on your speakers",
        "A mini player",
        "Reverb, transpose, A-B repeat",
        "Bring your Spotify library with you",
        "Lyrics that keep up with you",
        "27 community themes, rebuilt natively",
        "Find a theme, or make your own",
        "No Chromium anywhere in the player"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "0.5.0",
        "tech": "Rust",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/grapedjuice"
    },
    "downloadUrl": "https://aerimusic.app/",
    "repoUrl": "https://github.com/grapedjuice/ytm-rs"
},
{
    "id": "spatialflow",
    "name": "SpatialFlow",
    "developer": "MythicalSHUB",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/MythicalSHUB/SpatialFlow/master/app/src/main/res/mipmap-xxxhdpi/ic_launcher.webp",
    "description": "A modern, unified Android music player built with Jetpack Compose, Material Design 3 Expressive, and advanced audio processing for local libraries and online streaming.\nSpatialFlow delivers a next-generation music experience on Android, blending online streaming, high-fidelity local playback, intelligent audio processing, and Material 3 Expressive design into a fast, elegant, and immersive music ecosystem.",
    "features": [
        "Hybrid Streaming",
        "New Expressive UI",
        "Material You",
        "Dynamic Theming",
        "Volume Normalization",
        "Local Storage Library",
        "Online Streaming",
        "Unified Queue Management",
        "Custom Crossfade",
        "Built-in Equalizer & Effects"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "1.8.3.1",
        "tech": "Kotlin",
        "license": "Apache-2.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/MythicalSHUB"
    },
    "downloadUrl": "https://spatialflow.go.altare.global/",
    "repoUrl": "https://github.com/MythicalSHUB/SpatialFlow"
},
{
    "id": "net-merge",
    "name": "net-merge",
    "developer": "Rohit Mahto (@rohit267)",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/net-merge/net-merge/main/docs/icon.png",
    "description": "net-merge adalah perangkat lunak open-source gratis untuk menggabungkan seluruh koneksi internet yang tersedia pada perangkat secara bersamaan (Wi-Fi, Ethernet, data seluler, dan tethering/hotspot ponsel).\n\nSoftware ini bekerja menggunakan metode per-connection load balancing di tingkat sistem tanpa memerlukan akun, server perantara, VPN eksternal, maupun pengaturan proxy. Ketika aplikasi membuka banyak koneksi sekaligus—seperti unduhan game (Steam), browser, pembaruan sistem, cloud upload, download manager (IDM/ADM), atau torrent—net-merge menyebarkan koneksi tersebut ke semua adaptor jaringan agar total kecepatannya terakumulasi. Sebaliknya, satu koneksi tunggal tetap melewati satu jalur jaringan saja sehingga unduhan dengan satu koneksi tidak bertambah cepat.",
    "features": [
        "Penggabungan Multi-Adaptor Otomatis: Bekerja di tingkat sistem untuk semua aplikasi dengan dukungan protokol TCP, UDP, IPv4, dan IPv6 tanpa perlu konfigurasi proxy.",
        "Penyeimbangan Cerdas & Fail-Safe: Jalur yang lebih cepat otomatis mendapat lebih banyak koneksi, jalur yang terputus tidak akan dikirimi lalu lintas hingga pulih, dan koneksi internet tetap berjalan normal meskipun net-merge mengalami crash.",
        "Menu System Tray & Menu Bar: Menampilkan kecepatan real-time per adaptor dan total, ikon tipe adaptor (Wi-Fi, Ethernet, ponsel), deteksi nama ISP otomatis tanpa log (isp-api.net-merge.org), serta dukungan multibahasa (Inggris, Mandarin, Jepang, Prancis, Jerman, Spanyol).",
        "Pembatasan Kecepatan (Speed Limit): Mengatur batas kecepatan unduh dan unggah per adaptor (mulai dari 0,1 Mbit/s hingga 100 Mbit/s atau Unlimited) melalui menu tray atau CLI (net-merge limit).",
        "Game Mode: Memprioritaskan stabilitas dengan mengarahkan koneksi baru ke adaptor lain saat salah satu jalur sedang digunakan untuk bermain game atau panggilan.",
        "Optimasi Hotspot Ponsel (Cool Down Phone): Mengurangi beban radio pada hotspot iPhone/ponsel agar tidak cepat panas, dilengkapi opsi pembatasan kecepatan sementara (20 Mbit/s) setelah penggunaan intensif.",
        "Auto-Pause & Alias Adaptor: Otomatis menjeda penggabungan saat hanya ada satu koneksi aktif, serta mendukung pemberian nama kustom (alias) untuk setiap adaptor jaringan.",
        "Ringan & Kustomisasi Internet Check: Penggunaan sumber daya rendah (~0,18 core CPU per 100 Mbit/s), opsi pemeriksaan koneksi via DNS kustom (termasuk AliDNS atau DNS router), serta notifikasi pembaruan otomatis."
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "0.4.7",
        "tech": "Go / Golang (Go 1.27.4, golang.org/x/net)",
        "license": "MIT",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/net-merge/net-merge"
    },
    "downloadUrl": "https://net-merge.org/",
    "repoUrl": "https://github.com/net-merge/net-merge"
},
{
    "id": "upscayl",
    "name": "Upscayl",
    "developer": "Nayam Amarshe (@NayamAmarshe) dan TGS963 (@TGS963)",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/upscayl/upscayl/refs/heads/main/build/icon.png",
    "description": "Upscayl adalah perangkat lunak AI Image Upscaler gratis dan open-source untuk memperbesar serta meningkatkan kualitas gambar beresolusi rendah atau berpiksel menggunakan algoritma kecerdasan buatan. Software ini memanfaatkan model Real-ESRGAN dan arsitektur grafis Vulkan secara lokal di perangkat (bukan de-blur atau perbaikan fokus, melainkan merekonstruksi detail gambar resolusi rendah).",
    "features": [
        "AI Image Upscaling (peningkatan resolusi gambar berbasis AI)",
        "Batch Upscayl (pemrosesan banyak gambar sekaligus)",
        "Double Upscayl dan pengaturan skala/lebar kustom",
        "Pilihan model AI bawaan (High Fidelity, Ultrasharp, Ultramix Balanced, Remacri, dll.)",
        "Dukungan model AI kustom (Custom Models)",
        "Lens Viewer dan tampilan perbandingan Before/After",
        "Paste & Upscayl langsung dari clipboard",
        "TTA Mode",
        "Copy Metadata pada gambar hasil upscale",
        "Pemilihan GPU manual (GPU ID)",
        "Dukungan format gambar tambahan (termasuk JFIF)",
        "Dukungan antarmuka multibahasa (termasuk Bahasa Indonesia, Inggris, Jepang, Mandarin, Prancis, Spanyol, Rusia, Portugis, dan Vietnam)",
        "Panel statistik penggunaan dan informasi sistem (System Info & Logs)",
        "Versi Command Line Interface (upscayl-ncnn)"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "2.15.0",
        "tech": "TypeScript",
        "license": "GPL-3.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/upscayl/upscayl"
    },
    "downloadUrl": "https://upscayl.org/",
    "repoUrl": "https://github.com/upscayl/upscayl"
},
{
    "id": "appflowy",
    "name": "AppFlowy",
    "developer": "AppFlowy-IO",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/AppFlowy-IO/AppFlowy/refs/heads/main/frontend/resources/flowy_icons/40x/app_logo.svg",
    "description": "AppFlowy adalah aplikasi ruang kerja kolaboratif berbasis AI (AI collaborative workspace) yang bersifat open-source dan dikenal sebagai alternatif terbuka untuk Notion. Aplikasi ini menyatukan manajemen proyek, dokumen, wiki tim, basis data, dan fitur AI dengan fokus pada privasi serta kendali penuh pengguna atas data mereka sendiri, termasuk opsi self-hosting.",
    "features": [
        "Ruang kerja kolaboratif berbasis AI (Ask AI, ringkasan AI, dan transkripsi/catatan rapat AI)",
        "Editor dokumen berbasis blok untuk catatan dan laporan",
        "Basis data (Databases) untuk tugas dan proyek dengan berbagai tampilan (Kanban Board, Gallery, List, Feed, Timeline, Dashboard, dan Linked database views)",
        "Halaman baris basis data dengan komentar, riwayat, dan templat",
        "Wiki tim dan tautan blok/halaman (Block links & Link to page)",
        "Formulir (Forms) yang terhubung ke basis data",
        "Ekspor PDF dan HTML",
        "Pencarian lokal serta sinkronisasi cloud atau self-hosted",
        "Dukungan multibahasa dan antarmuka yang dapat dikustomisasi"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "0.15.3",
        "tech": "Dart",
        "license": "GPL-3.0",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/AppFlowy-IO/AppFlowy"
    },
    "downloadUrl": "https://appflowy.com/",
    "repoUrl": "https://github.com/AppFlowy-IO/AppFlowy"
},
{
    "id": "recordly",
    "name": "Recordly",
    "developer": "Young Yu Chen",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/webadderallorg/Recordly/main/docs/media/recordly-app-fade.png",
    "description": "Recordly adalah aplikasi perekam layar (screen recorder / screen studio) open-source untuk membuat video demo dan walkthrough yang rapi tanpa perlu keahlian video editing yang rumit. Setelah perekaman selesai, aplikasi ini secara otomatis menerapkan efek visual seperti zoom berbasis aktivitas kursor, latar belakang, serta efek kursor agar hasil rekaman tampak seperti video presentasi atau demo produk yang terpoles.",
    "features": [
        "Perekaman layar penuh, satu jendela, atau area tertentu (dengan opsi webcam, mikrofon, dan audio sistem)",
        "Auto-zoom otomatis berdasarkan pergerakan kursor serta zoom manual atau penanda hotkey saat merekam",
        "Efek kursor (penghalusan gerakan, motion blur, click bounce, loop cursor, serta efek klik ripple, spotlight, burst, dan rings)",
        "Kustomisasi latar belakang (wallpaper, gradien, warna solid, gambar, atau video), padding, sudut membulat, bayangan, serta webcam overlay",
        "Timeline editing (pemotongan klip, speed up/slow down, split clip, undo/redo, serta penyimpanan proyek .recordly)",
        "Anotasi teks, panah, gambar, dan efek blur",
        "Auto redact (deteksi otomatis email, nomor telepon, wajah, atau teks untuk penyamaran di macOS)",
        "Captions / takarir otomatis di perangkat dan pengaturan trek audio (mikrofon vs. audio sistem)",
        "Ekspor ke MP4 atau GIF serta pembuatan tautan berbagi (share links) dengan komentar"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "2.0.10",
        "tech": "TypeScript",
        "license": "GPL-3.0",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/webadderallorg/recordly"
    },
    "downloadUrl": "https://recordly.dev/",
    "repoUrl": "https://github.com/webadderallorg/recordly"
},
{
    "id": "MoneyPrinterTurbo",
    "name": "MoneyPrinterTurbo",
    "developer": "harry0703",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/harry0703/MoneyPrinterTurbo/refs/heads/main/desktop/ui/icon.png",
    "description": "MoneyPrinterTurbo adalah perangkat lunak open-source pembuat video pendek HD otomatis (all-in-one AI short video generator) berbasis AI dan alur kerja otomatisasi. Cukup dengan memasukkan topik atau kata kunci, aplikasi ini secara otomatis membuat naskah/skrip video menggunakan LLM, mencocokkan atau menghasilkan materi video, membuat sulih suara (voiceover), menghasilkan takarir/subtitle, menambahkan musik latar, lalu menggabungkannya menjadi video pendek siap pakai untuk TikTok, YouTube Shorts, maupun Instagram Reels.",
    "features": [
        "Pembuatan skrip video otomatis dengan dukungan banyak penyedia LLM (OpenAI, Claude, Gemini, DeepSeek, Kimi, dll.)",
        "Pencarian materi video otomatis dan integrasi AI text-to-video (Seedance, Wan, MiniMax, HiAPI, Modelflare, ImagineArt, dll.)",
        "Sulih suara otomatis (Text-to-Speech) dengan pencarian dan filter suara (voice picker)",
        "Pembuatan serta koreksi takarir/subtitle otomatis (berbasis Whisper & SRT) dengan kustomisasi font",
        "Penambahan musik latar dan penggabungan (rendering) video HD otomatis",
        "Pembuatan video secara massal (batch generation) dan pemantauan progres serta riwayat tugas (task history)",
        "Antarmuka fleksibel melalui WebUI, aplikasi Desktop, REST API, dan CLI"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "1.3.13",
        "tech": "Python",
        "license": "MIT",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/harry0703/MoneyPrinterTurbo"
    },
    "downloadUrl": "https://github.com/harry0703/MoneyPrinterTurbo/releases",
    "repoUrl": "https://github.com/harry0703/MoneyPrinterTurbo"
},
{
    "id": "iDroid",
    "name": "iDroid",
    "developer": "tiann",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/tiann/iDroid/main/assets/idroid-logo.svg",
    "description": "iDroid adalah perangkat lunak open-source untuk menjalankan sistem operasi iOS asli tanpa modifikasi secara native di perangkat Android di dalam sebuah aplikasi biasa. Aplikasi ini tidak memerlukan root, flashing, emulasi CPU, maupun hypervisor. Karena Android dan iPhone sama-sama menggunakan arsitektur arm64, iDroid hanya menggantikan kernel XNU milik Apple dengan komponen kecil bernama ikernel, sementara firmware iOS diunduh langsung dari server Apple oleh pengguna (iDroid tidak menyertakan perangkat lunak milik Apple).",
    "features": [
        "Menjalankan iOS secara native di dalam aplikasi Android biasa tanpa root, flashing, atau emulasi CPU",
        "Akselerasi grafis perangkat keras (Metal ke Vulkan) hingga 120 FPS dengan opsi fallback CPU rendering",
        "Tampilan layar penuh (edge-to-edge), gestur sentuh iOS, dukungan tombol volume Android, serta output audio",
        "Eksposur perangkat keras langsung untuk sensor gerak (akselerometer, giroskop, magnetometer), sensor cahaya sekitar, Night Shift, dan True Tone",
        "Berbagi koneksi internet dari perangkat Android",
        "Instalasi aplikasi .ipa dan .tipa yang tidak terenkripsi ke Home Screen (termasuk lewat iDroid Assistant)",
        "Berbagi dan menjelajahi folder Android dari aplikasi Files di iOS (eksperimental)",
        "Dukungan perangkat eksternal: hingga 8 keyboard fisik, 8 mouse, dan 4 game controller (termasuk Joy-Con, DualShock 4, dan DualSense)",
        "Unduhan firmware otomatis dari server Apple atau penggunaan file .ipsw lokal",
        "Dukungan build dan eksekusi ikernel pada kontainer Docker Linux arm64"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "0.11.0",
        "tech": "ikernel",
        "license": "GPL-3.0",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/tiann/iDroid"
    },
    "downloadUrl": "https://idroid.run/",
    "repoUrl": "https://github.com/tiann/iDroid"
},
{
    "id": "Concat",
    "name": "Concat",
    "developer": "jub0t",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://camo.githubusercontent.com/940388030d1dd7b988113ab75968a88b05c2ca49c207e9fda667a9fd2fb7b6e8/68747470733a2f2f63646e2e6a7364656c6976722e6e65742f67682f6a756230742f436f6e636174406d61696e2f6173736574732f636f6e6361742d6d61726b2d6461726b2e706e67",
    "description": "Concat adalah perangkat lunak editor video gratis, open-source, dan lintas platform yang dikembangkan sebagai alternatif terbuka untuk CapCut. Aplikasi ini berjalan 100% lokal (offline-first) tanpa watermark, tanpa akun, dan tanpa langganan—termasuk seluruh model AI bawaannya sehingga rekaman pengguna tidak pernah diunggah ke server. Selain pengeditan manual untuk konten seperti TikTok, Reels, Shorts, dan YouTube, Concat juga dilengkapi server MCP (Model Context Protocol) dan JSON-RPC API agar agen AI maupun skrip dapat mengedit video secara otomatis.",
    "features": [
        "Tanpa watermark, tanpa akun, tanpa paywall, dan 100% lokal (offline)",
        "Auto-captions (takarir otomatis di perangkat)",
        "Voice isolation (pemisahan suara dari musik/kebisingan)",
        "Text-to-speech dan voice cloning lokal (desktop)",
        "Background removal, chroma key, dan masks berlapis",
        "Animasi In, Out, dan Loop",
        "100+ efek, filter, transisi, dan 25 efek suara",
        "Keyframes dengan curve editor bawaan",
        "Speed ramps, freeze frames, dan reverse",
        "Enhance (hingga 2K) dan Stabilize video",
        "Multi-track & multi-timeline (split, trim, ripple, merge, magnetic timeline, dan proxies bawaan)",
        "Judul (titles) dan bentuk (shapes) dengan dukungan emoji warna serta preset multibahasa",
        "Voiceover, pembersihan audio otomatis (denoise, enhance, loudness), dan efek suara",
        "Ekspor H.264, HEVC, dan AV1 hingga 4K 60 FPS (warna 10-bit)",
        "Otomatisasi melalui server MCP bawaan (concat --mcp), JSON-RPC API, dan CLI",
        "Dukungan 27 bahasa antarmuka (termasuk Bahasa Indonesia)"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v0.2.14 (status Beta)",
        "tech": "Python",
        "license": "MIT",
        "category": [
            "Design"
        ],
        "repo": "https://github.com/jub0t/concat"
    },
    "downloadUrl": "https://concatapp.com/",
    "repoUrl": "https://github.com/jub0t/concat"
},
{
    "id": "NewPipe",
    "name": "NewPipe",
    "developer": "TeamNewPipe",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/TeamNewPipe/NewPipe/dev/assets/new_pipe_icon_5.png",
    "description": "NewPipe adalah aplikasi front-end streaming yang ringan, bebas (libre), dan open-source untuk Android. Aplikasi ini mendukung berbagai layanan video dan audio seperti YouTube, YouTube Music, PeerTube, Bandcamp, SoundCloud, dan media.ccc.de. NewPipe bekerja dengan mengambil data dari API resmi layanan terkait atau melakukan parsing situs web/API internal apabila API resminya dibatasi, sehingga pengguna tidak perlu masuk ke akun mana pun. Karena tidak menggunakan pustaka berpemilik seperti Google Play Services, NewPipe mengutamakan privasi dan dapat dijalankan pada perangkat atau custom ROM tanpa aplikasi Google.",
    "features": [
        "Menonton video hingga resolusi 4K",
        "Pemutaran audio di latar belakang (background playback)",
        "Mode Popup (pemutar mengambang / Picture-in-Picture)",
        "Menonton siaran langsung (live streams)",
        "Menampilkan/menyembunyikan takarir (subtitles/closed captions)",
        "Pencarian video, audio, kanal, playlist, dan album (dengan filter bahasa konten untuk YouTube)",
        "Antrean video (enqueue) dan pembuatan/pengelolaan playlist lokal maupun remote",
        "Berlangganan kanal tanpa akun serta notifikasi video baru",
        "Pembuatan grup kanal (channel groups) dan umpan video (feeds)",
        "Menampilkan/menyembunyikan deskripsi, tag, video terkait, dan komentar",
        "Melihat dan mencari riwayat tontonan (watch history)",
        "Mengunduh video, audio, dan takarir (subtitles)",
        "Membuka pemutaran di Kodi",
        "Opsi menonton atau memblokir konten dengan batasan usia",
        "Cadangkan dan pulihkan (backup & restore) basis data lokal (riwayat, langganan, dan playlist)"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v0.29.3 (status Beta)",
        "tech": "Java",
        "license": "GPL-3.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/teamnewpipe/newpipe"
    },
    "downloadUrl": "https://newpipe.net/",
    "repoUrl": "https://github.com/teamnewpipe/newpipe"
},
{
    "id": "Toolz",
    "name": "Toolz",
    "developer": "Frerox",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://camo.githubusercontent.com/985c58494dd12520ba9fdb8c0b6013bf7034327a50e52a10283c2a27a8a10903/68747470733a2f2f692e6962622e636f2f6a767437423243792f746f6f6c7a2d676c6173732d69636f6e2d6461726b2d62672e706e67",
    "description": "Toolz adalah aplikasi utilitas Android komprehensif dan sumber terbuka (open-source) yang menggabungkan 52 alat digital (51 alat di dasbor dalam 6 kategori + 1 layar Network Power Suite) ke dalam satu antarmuka grid dashboard yang responsif. Aplikasi ini dirancang untuk menggantikan berbagai aplikasi satu fungsi dengan prinsip privacy-by-default (alat yang tidak memerlukan jaringan berjalan secara offline di perangkat, tanpa iklan dan tanpa SDK analitik), serta mendukung integrasi sistem seperti Quick Settings tiles, Living Widgets, dan sistem Autofill.",
    "features": [
        "Waktu & Produktivitas: Timer, stopwatch, Pomodoro, jam dunia, kalender, daftar tugas (todo list), pengatur layar tetap menyala (caffeinate), dan pelacak fokus (focus flow).",
        "AI & Utilitas: Asisten AI (pakai API key sendiri), browser bawaan dengan pemblokir iklan/DNS kustom, catatan multimedia, serta pembuat APK/proyek Android Studio dari web (Web to App).",
        "Media & PDF: Pemutar musik, pengunduh media (YouTube, TikTok, Reels), perekam suara, konverter file (FFmpeg), pembaca PDF, penghapus latar belakang offline, Living Widgets animasi, pembersih file, dan pengukur kebisingan.",
        "Cahaya & Optik: Senter (mode strobo/SOS/disko), cahaya layar, kaca pembesar, pemindai QR/barcode, pembuat QR, dan pengukur intensitas cahaya (Lux).",
        "Sensor & Navigasi: Kompas, waterpass (bubble level), speedometer GPS, altimeter, penghitung langkah, penggaris layar, dan pendeteksi warna kamera.",
        "Matematika & Konversi: Kalkulator ilmiah, konverter 96 satuan, kalkulator tip, kalkulator BMI, dan pemecah persamaan.",
        "Keamanan & Privasi: Brankas kata sandi terenkripsi (Password Vault), pembuat kata sandi, riwayat clipboard, arsip notifikasi, enkripsi teks/file (AES-256), dan tangkapan layar yang kedaluwarsa otomatis (Purge Shot).",
        "Perangkat & Sistem: Info perangkat dan baterai, tabel periodik, lempar koin, serta alat diagnostik/optimasi jaringan (Network Tweaks & Network Power Suite).",
        "Komunikasi: Whisper, aplikasi pesan terenkripsi end-to-end (masih versi beta)."
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v1.1.8 (BETA)",
        "tech": "Kotlin 2.5.0, Jetpack Compose, Material 3 Expressive",
        "license": "GPL-3.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/freroxx/toolz"
    },
    "downloadUrl": "https://toolz-app.vercel.app/",
    "repoUrl": "https://github.com/freroxx/toolz"
},
{
    "id": "Handy",
    "name": "Handy",
    "developer": "cjpais",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/cjpais/Handy/refs/heads/main/src-tauri/icons/128x128.png",
    "description": "Handy adalah aplikasi speech-to-text (transkripsi suara ke teks) desktop yang gratis, sumber terbuka (open-source), dan dapat diperluas (extensible) serta berjalan sepenuhnya secara offline (lokal di komputer). Pengguna cukup menekan pintasan keyboard (shortcut) yang dapat dikonfigurasi, berbicara, dan hasil transkripsinya langsung dimasukkan ke kolom teks aplikasi aktif tanpa mengirim audio ke cloud.",
    "features": [
        "Transkripsi Offline & Privat: Memproses suara secara lokal tanpa mengirim data ke cloud.",
        "Deteksi Aktivitas Suara (VAD): Menyaring keheningan menggunakan Silero VAD.",
        "Pilihan Model Transkripsi: Mendukung model Whisper (Small, Medium, Turbo, Large) dengan akselerasi GPU bila tersedia, serta Parakeet V3 yang dioptimalkan untuk CPU dan deteksi bahasa otomatis.",
        "Pintasan Keyboard Fleksibel: Mode tahan-untuk-merekam, ketuk untuk toggle, khusus tahan (hold-only), atau khusus toggle (toggle-only).",
        "Penempelan Otomatis & Riwayat: Mengirim teks transkripsi ke kotak teks aktif dan menyimpan riwayat transkripsi.",
        "Ekstensi & Automasi: Mendukung transcription hook kustom (pada macOS dan Linux) untuk memproses teks sebelum ditempelkan, CLI flags lintas platform, debug mode, serta integrasi ekstensi Raycast."
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "v0.10.3",
        "tech": "Rust",
        "license": "MIT",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/cjpais/Handy"
    },
    "downloadUrl": "https://handy.computer/",
    "repoUrl": "https://github.com/cjpais/Handy"
},
{
    "id": "ImageToolbox",
    "name": "ImageToolbox",
    "developer": "T8RIN",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/T8RIN/ImageToolbox/master/fastlane/metadata/android/en-US/images/logo/logo.png",
    "description": "ImageToolbox adalah aplikasi manipulasi dan penyuntingan gambar sumber terbuka (open-source) untuk Android yang menawarkan puluhan fitur, mulai dari alat dasar seperti crop dan menggambar hingga rantai filter, OCR, penghapusan latar belakang, pengeditan metadata EXIF, pemrosesan batch, serta peningkatan gambar berbasis AI.",
    "features": [
        "Pemrosesan Batch & Rantai Filter",
        "Penyuntingan & Transformasi Dasar",
        "AI, Visi Komputer & Teks",
        "Alat SVG",
        "Metadata & Forensik/Analisis Gambar",
        "Kompatibilitas Format & Distribusi"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "4.3.0",
        "tech": "Kotlin",
        "license": "Apache-2.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/T8RIN/ImageToolbox"
    },
    "downloadUrl": "https://play.google.com/store/apps/details?id=ru.tech.imageresizershrinker",
    "repoUrl": "https://github.com/T8RIN/ImageToolbox"
},
{
    "id": "Scrib",
    "name": "Scrib",
    "developer": "23rd",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/23rd/Scrib/refs/heads/master/images/icon-max.png",
    "description": "Scrib adalah aplikasi transkripsi suara ke teks (speech-to-text) sumber terbuka (open-source) untuk Android yang berjalan secara on-device (offline) sehingga audio tidak keluar dari ponsel kecuali pengguna memilih untuk menggunakan layanan remote. Selain digunakan langsung untuk mentranskripsi file audio, Scrib juga dapat berjalan di latar belakang sebagai mesin transkripsi offline bagi aplikasi lain yang mendukungnya (seperti Forkgram).",
    "features": [
        "Transkripsi Audio Offline",
        "Layanan Transkripsi untuk Aplikasi Lain",
        "Dukungan Beragam Model Open-Source",
        "Pilihan Tiga Varian (Build)",
        "Mesin Tambahan Opsional (tinyasr)",
        "Transkripsi Remote Opsional"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "0.40",
        "tech": "C",
        "license": "GPL-3.0",
        "category": [],
        "repo": "https://github.com/23rd/Scrib"
    },
    "downloadUrl": "https://f-droid.org/packages/org.scrib.transcriber/",
    "repoUrl": "https://github.com/23rd/Scrib"
},
{
    "id": "PocketPal AI",
    "name": "PocketPal AI",
    "developer": "Asghar Ghorbani",
    "platforms": [
        "android",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/a-ghorbani/pocketpal-ai/main/src/assets/pocketpal-dark-v2.png",
    "description": "PocketPal AI adalah aplikasi asisten AI pribadi sumber terbuka (open-source) yang menjalankan model bahasa besar (Large Language Models / LLM) langsung di perangkat ponsel tanpa memerlukan akun, cloud, atau koneksi internet. Pengguna dapat mengunduh model secara langsung (termasuk dari Hugging Face atau penyimpanan lokal), mengobrol secara offline, menggunakan fitur suara, hingga membiarkan model menjalankan alat (tool use / Talents) secara lokal.",
    "features": [
        "Chat LLM Offline",
        "Integrasi Model & Hugging Face",
        "Akselerasi Hardware",
        "Pals & PalsHub",
        "Dukungan Suara (ASR & TTS)",
        "Tool Use (Talents)",
        "Benchmark Perangkat",
        "Server API Lokal",
        "Dukungan Multibahasa & Manajemen Memori"
    ],
    "compatibility": [
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v1.25.1",
        "tech": "TypeScript 5.9.3",
        "license": "MIT",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/a-ghorbani/pocketpal-ai"
    },
    "downloadUrl": "https://play.google.com/store/apps/details?id=com.pocketpalai",
    "repoUrl": "https://github.com/a-ghorbani/pocketpal-ai"
},
{
    "id": "Local Dream",
    "name": "Local Dream",
    "developer": "xororz",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/xororz/local-dream/master/assets/icon.png",
    "description": "Local Dream adalah aplikasi gratis dan sumber terbuka (open-source) untuk menjalankan model Stable Diffusion secara lokal di perangkat Android. Aplikasi ini memanfaatkan akselerasi Snapdragon NPU (selain juga mendukung inferensi CPU/GPU) dan saat ini berfokus pada model SD1.5 dan SDXL (dukungan SD2.1 sudah tidak dilanjutkan).",
    "features": [
        "Pembuatan & Penyuntingan Gambar AI",
        "Akselerasi Snapdragon NPU & CPU/GPU",
        "Dukungan Model DiT Teroptimasi",
        "Image Upscaling",
        "Pemotongan Gambar (Cropping)",
        "Filter Konten NSFW"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v2.8.1",
        "tech": "Kotlin",
        "license": "Other",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/xororz/local-dream"
    },
    "downloadUrl": "https://play.google.com/store/apps/details?id=io.github.xororz.localdream",
    "repoUrl": "https://github.com/xororz/local-dream"
},
{
    "id": "Aegis Authenticator",
    "name": "Aegis Authenticator",
    "developer": "Beem Development",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/beemdevelopment/Aegis/master/metadata/en-US/images/icon.png",
    "description": "Aegis Authenticator adalah aplikasi pengelola token autentikasi dua faktor (two-factor authentication / 2FA) untuk Android yang gratis, aman, dan sumber terbuka (open-source). Aplikasi ini mendukung algoritma standar industri HOTP dan TOTP, kompatibel dengan Google Authenticator, serta menawarkan enkripsi brankas (vault) yang kuat dan fitur pencadangan (backup).",
    "features": [
        "Keamanan & Enkripsi Vault",
        "Kompatibilitas Algoritma & Layanan",
        "Penambahan & Impor Akun",
        "Organisasi & Tampilan",
        "Ekspor & Backup Otomatis"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v3.4.3",
        "tech": "Java",
        "license": "GPL-3.0",
        "category": [
            "Security"
        ],
        "repo": "https://github.com/beemdevelopment/aegis"
    },
    "downloadUrl": "https://getaegis.app/",
    "repoUrl": "https://github.com/beemdevelopment/aegis"
},
{
    "id": "Organic Maps",
    "name": "Organic Maps",
    "developer": "MapsWithMe (MAPS.ME)",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/organicmaps/organicmaps/master/qt/res/logo.png",
    "description": "Organic Maps adalah aplikasi peta offline dan GPS yang mengutamakan privasi (privacy-first), gratis, dan sumber terbuka (open-source) untuk pelancong, turis, pendaki (hikers), dan pesepeda. Aplikasi ini menggunakan data OpenStreetMap, berjalan tanpa iklan maupun pelacakan/pengumpulan data, serta dirancang agar hemat baterai dan ruang penyimpanan.",
    "features": [
        "Peta Offline Detail",
        "Jalur Pendakian & Bersepeda",
        "Navigasi Turn-by-Turn",
        "Transportasi Publik",
        "Pencarian Offline",
        "Bookmark & Trek",
        "Dark Mode"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "2026.12.02-5-android",
        "tech": "C++",
        "license": "Apache-2.0",
        "category": [
            "Productivity"
        ],
        "repo": "https://github.com/organicmaps/organicmaps"
    },
    "downloadUrl": "https://organicmaps.app/id/",
    "repoUrl": "https://github.com/organicmaps/organicmaps"
},
{
    "id": "ZYX",
    "name": "ZYX",
    "developer": "Henry Wizzrd",
    "platforms": [
        "android",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/henrywizzrd/zyx/main/assets/icon.png",
    "description": "ZYX adalah aplikasi pemutar musik yang dapat dikustomisasi untuk iPhone dan Android yang menekankan tampilan visual sekaligus pemutaran audio, seperti pemutar piringan hitam (vinyl), tema bergerak, dock bergaya Apple Music yang menyesuaikan orientasi layar, lirik saat memutar lagu, serta unduhan luring (offline).",
    "features": [
        "Pemutar vinyl dengan curved time bar dan latar asap yang menyesuaikan warna sampul album",
        "Tema bergerak (live themes: Smoke, Snow, Sakura, Aurora, Rain, Neon, Starry, dan lainnya)",
        "Dock bergaya Apple Music (glass tab bar dengan sorotan geser, serta vertical dock dan pill mini player saat orientasi landscape)",
        "Tampilan lirik saat mendengarkan musik",
        "Unduhan luring (offline listening) satu ketukan untuk album atau playlist",
        "Pencatatan log bawaan (Settings › Log) untuk berbagi laporan bug",
        "Pembaruan di dalam aplikasi setelah instalasi awal"
    ],
    "compatibility": [
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v1.4.0",
        "tech": "TypeScript",
        "license": "MIT",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/henrywizzrd/zyx"
    },
    "downloadUrl": "https://github.com/henrywizzrd/zyx/releases/tag/v1.4.0",
    "repoUrl": "https://github.com/henrywizzrd/zyx"
},
{
    "id": "Obtainium",
    "name": "Obtainium",
    "developer": "ImranR98",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/ImranR98/Obtainium/main/assets/graphics/icon_small.png",
    "description": "Obtainium adalah aplikasi Android yang memungkinkan pengguna memasang (install) dan memperbarui (update) aplikasi secara langsung dari halaman rilis resminya (source), serta menerima notifikasi ketika rilis baru tersedia.",
    "features": [
        "Instalasi dan pembaruan aplikasi Android langsung dari halaman rilis sumber",
        "Notifikasi saat rilis aplikasi baru tersedia",
        "Dukungan sumber open source umum (GitHub, GitLab, Forgejo/Codeberg, F-Droid, repo F-Droid pihak ketiga, IzzyOnDroid, SourceHut)",
        "Dukungan sumber umum lainnya (APKPure, Aptoide, Uptodown, itch.io, Huawei AppGallery, Tencent App Store, vivo App Store (CN), RuStore, Farsroid, Samsung Galaxy Store, LiteAPKs, APK4Free, CoolApk, SourceForge, Jenkins Jobs)",
        "Dukungan mode Track-Only (APKMirror, RockMods)",
        "Dukungan sumber spesifik aplikasi (Telegram App, Neutron Code)",
        "Dukungan tautan APK langsung dan fallback halaman HTML",
        "Konfigurasi aplikasi crowdsourced melalui apps.obtainium.imranr.dev",
        "Integrasi verifikasi aplikasi (\"Verified Apps\") serta PGP public key untuk verifikasi hash APK",
        "Tema gelap (Dark Theme) dan Material You"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v1.7.6",
        "tech": "Dart",
        "license": "GPL-3.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/ImranR98/Obtainium"
    },
    "downloadUrl": "https://obtainium.imranr.dev/",
    "repoUrl": "https://github.com/ImranR98/Obtainium"
},
{
    "id": "Canta",
    "name": "Canta",
    "developer": "samolego",
    "platforms": [
        "android"
    ],
    "logoUrl": "https://raw.githubusercontent.com/samolego/Canta/master/androidApp/src/main/res/mipmap-xxxhdpi/ic_launcher.png",
    "description": "Canta adalah alat untuk mencopot pemasangan (uninstall) aplikasi bawaan maupun aplikasi pengguna di Android tanpa akses root dengan memanfaatkan Shizuku (atau langsung melalui browser dengan kabel data USB). Aplikasi ini terintegrasi dengan Universal Debloat List untuk membantu pengguna melakukan debloat perangkat Android.",
    "features": [
        "Uninstall aplikasi pengguna maupun pre-installed tanpa akses root (melalui Shizuku)",
        "Penggunaan langsung lewat browser (memerlukan kabel data USB dan browser berbasis Chromium)",
        "Integrasi dengan Universal Debloat List untuk rekomendasi keamanan",
        "Pencarian aplikasi dan tampilan deskripsi aplikasi",
        "Mendeteksi aplikasi yang sebelumnya sudah di-uninstall (termasuk lintas reinstall)",
        "Dukungan multi-user (pada web dan desktop)",
        "Verifikasi keaslian APK menggunakan SHA-256 certificate fingerprint",
        "Dukungan terjemahan komunitas melalui Crowdin"
    ],
    "compatibility": [
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v4.1.0",
        "tech": "Kotlin",
        "license": "GPL-3.0",
        "category": [
            "Utility"
        ],
        "repo": "https://github.com/samolego/Canta"
    },
    "downloadUrl": "https://samolego.github.io/Canta/",
    "repoUrl": "https://github.com/samolego/Canta"
},
{
    "id": "Riff",
    "name": "Riff",
    "developer": "rootscripts",
    "platforms": [
        "android",
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/rootscripts/riff/43ad858b7dd845faff76733230953ffbb7ed553f/assets/01-default.svg",
    "description": "Riff adalah aplikasi pemutar musik desktop open-source gratis yang dapat melakukan streaming tanpa iklan dari YouTube Music, YouTube, dan SoundCloud serta memutar file audio lokal (FLAC, WAV, MP3, OGG, M4A). Aplikasi ini tidak memerlukan akun atau langganan, tanpa backend eksternal maupun telemetri/pelacakan, dan dilengkapi visualisasi shader WebGL.",
    "features": [
        "Streaming YouTube Music, YouTube, dan SoundCloud tanpa iklan dengan fallback otomatis",
        "Pemutaran audio lokal (FLAC, WAV, MP3, OGG, M4A)",
        "Lirik tersinkronisasi per suku kata (syllable-synced) dan timestamp dengan dukungan .lrc, timing offset manual, serta terjemahan",
        "Editor audio & preset (10-band equalizer, kontrol kecepatan & pitch, reverb, bass boost, clear sound, volume normalizer, sleep timer, serta preset seperti slowed + reverb dan nightcore)",
        "Impor dan sinkronisasi playlist publik (Spotify, Apple Music, Deezer, VK Music, Yandex Music, YouTube Music, TikTok, dan YouTube)",
        "Visualizer audio WebGL dan Canvas (tipe wave, bars, swift)",
        "Kustomisasi antarmuka & tema (warna dinamis dari sampul album, editor CSS bawaan, pengaturan kecerahan, 20+ ikon serta ikon kustom)",
        "Discord Rich Presence (RPC)",
        "Last.fm scrobbler bawaan",
        "Sistem plugin dan tema .css kustom"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        },
        {
            "platform": "android",
            "note": "Android 7.0 atau terbaru"
        }
    ],
    "details": {
        "version": "v0.8.2",
        "tech": "JavaScript",
        "license": "GPL-3.0",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/rootscripts/riff"
    },
    "downloadUrl": "https://riff.hs.vc/",
    "repoUrl": "https://github.com/rootscripts/riff"
},
{
    "id": "RePixel",
    "name": "RePixel",
    "developer": "Sebastian Solano",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/juansebsol/re-pixel/main/docs/images/repixel-logo.svg",
    "description": "RePixel adalah aplikasi desktop open-source yang ditulis dalam bahasa Rust untuk memperbesar (upscaling), meningkatkan kualitas, dan merestorasi gambar menggunakan AI secara lokal di komputer pengguna—tanpa akun, langganan, atau cloud.",
    "features": [
        "Enam model upscaling (General, Photo, Web photo, Art, Text, dan Fine detail)",
        "Restorasi gambar (face restoration, perbaikan kompresi, denoise, dan sharpen)",
        "Pengaturan ukuran output bebas (berdasarkan faktor skala maupun lebar/tinggi tertentu)",
        "Pemrosesan massal (batch processing) dengan ekspor ke PNG atau JPEG tanpa menimpa file asli",
        "Tampilan perbandingan (Original, Enhanced, Split, dan Side by Side) dengan zoom dan pan",
        "Crop, rotate, flip, dan straighten sebelum memperbesar gambar",
        "Pemrosesan gambar besar dalam tile di latar belakang dengan indikator progres dan tombol Stop",
        "Antarmuka baris perintah (repixel-cli) untuk terminal atau skrip",
        "Berjalan sepenuhnya secara lokal/privat dan mendukung format PNG, JPEG, WebP, serta TIFF"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "v0.5.0",
        "tech": "Rust",
        "license": "MIT",
        "category": [
            "Design"
        ],
        "repo": "https://github.com/juansebsol/re-pixel"
    },
    "downloadUrl": "https://github.com/juansebsol/re-pixel/releases",
    "repoUrl": "https://github.com/juansebsol/re-pixel"
},
{
    "id": "Liner",
    "name": "Liner",
    "developer": "tryliner",
    "platforms": [
        "windows",
        "linux",
        "macos"
    ],
    "logoUrl": "https://raw.githubusercontent.com/tryliner/desktop/188cbe889f20bf2ea6b03e33db93008d095b6298/src/assets/logo.svg",
    "description": "Liner adalah aplikasi pemutar musik desktop modern yang memungkinkan pengguna menarik musik dan playlist dari platform lain ke dalam satu aplikasi yang bersih, tanpa iklan dan fitur yang berlebihan. Aplikasi ini terhubung ke backend API resmi Liner untuk katalog musik, pemutaran streaming, dan lirik tersinkronisasi per suku kata dengan visual dinamis reaktif.",
    "features": [
        "Menarik musik dan playlist dari platform lain ke satu aplikasi (termasuk fallback YouTube Music & SoundCloud)",
        "Lirik tersinkronisasi per suku kata (syllable-synced lyrics) dan tampilan lirik layar penuh",
        "Visual latar belakang dinamis reaktif (berbasis shader WebGL Kawarp)",
        "Impor dan pemutaran file audio lokal (protokol liner-local://)",
        "Jendela overlay pemutar mengambang (floating overlay player)",
        "Integrasi Discord Rich Presence",
        "Dukungan fitur My Wave, koleksi/pustaka, pencarian, pengaturan aksen warna, serta penyimpanan/pembersihan cache",
        "Dukungan terjemahan untuk 11 bahasa",
        "Pembaruan aplikasi otomatis (updates) dan deep links"
    ],
    "compatibility": [
        {
            "platform": "windows",
            "note": "Windows 10 / 11 (64-bit)"
        },
        {
            "platform": "apple",
            "note": "macOS 11+ & iOS 13+"
        },
        {
            "platform": "linux",
            "note": "AppImage, Flatpak, DEB"
        }
    ],
    "details": {
        "version": "2.2.0",
        "tech": "TypeScript",
        "license": "MIT",
        "category": [
            "Multimedia"
        ],
        "repo": "https://github.com/tryliner/desktop"
    },
    "downloadUrl": "https://tryliner.tech/",
    "repoUrl": "https://github.com/tryliner/desktop"
},

];

/* =========================================================
   ELEMENT REFERENCES & DETEKSI HALAMAN
   ========================================================= */
const softwareGrid = document.getElementById('software-grid');
const catalogMore = document.getElementById('catalog-more');
const allSoftwareGrid = document.getElementById('all-software-grid');
const catalogCount = document.getElementById('catalog-count');
const catalogEmpty = document.getElementById('catalog-empty');
const catalogSearchInput = document.getElementById('catalog-search');
const filterButtons = document.querySelectorAll('.filter-pill');
const resetFiltersBtn = document.getElementById('reset-filters');

const homeView = document.getElementById('home-view');
const detailView = document.getElementById('detail-view');
const detailContent = document.getElementById('detail-content');
const backToHomeBtn = document.getElementById('back-to-home');

const siteHeader = document.getElementById('site-header');
const hamburgerBtn = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('.nav-link');
const brandLinks = document.querySelectorAll('.brand');

const isHomePage = Boolean(homeView && detailView);
const isCatalogPage = Boolean(allSoftwareGrid);

let activePlatform = 'all';
let searchQuery = '';

/* =========================================================
   HELPER KEAMANAN & RENDER
   ========================================================= */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(url) {
  const trimmed = String(url ?? '').trim();
  if (!trimmed) return '#';
  if (/^(https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(trimmed)) {
    return trimmed;
  }
  // Terima path relatif sederhana (misal: assets/logo.png) jika tidak memakai skema berbahaya
  if (!/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return trimmed;
  }
  return '#';
}

function renderPlatformBadges(platforms = []) {
  return platforms
    .map((key) => {
      const platform = PLATFORM_ICONS[key];
      if (!platform) return '';
      const label = escapeHtml(platform.label);
      return `<span class="platform-icon" title="${label}" aria-label="${label}">${platform.svg}</span>`;
    })
    .join('');
}

function renderAppLogo(app) {
  const name = escapeHtml(app.name);
  const initial = app.name ? escapeHtml(app.name.charAt(0).toUpperCase()) : '?';
  const logoUrl = app.logoUrl ? safeUrl(app.logoUrl) : '';

  if (logoUrl && logoUrl !== '#') {
    return `
      <img
        src="${escapeHtml(logoUrl)}"
        alt="Logo ${name}"
        class="app-logo-img"
        data-initial="${initial}"
        loading="lazy"
      />
    `;
  }

  return app.logoSvg || `<span class="logo-fallback" aria-hidden="true">${initial}</span>`;
}

function bindLogoFallbacks(container) {
  container.querySelectorAll('img.app-logo-img').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        const fallback = document.createElement('span');
        fallback.className = 'logo-fallback';
        fallback.setAttribute('aria-hidden', 'true');
        fallback.textContent = img.dataset.initial || '?';
        img.replaceWith(fallback);
      },
      { once: true }
    );
  });
}

function createSoftwareCard(app, fromCatalog = false) {
  const encodedId = encodeURIComponent(app.id);
  const detailHref = fromCatalog
    ? `index.html?from=katalog#app/${encodedId}`
    : window.location.search
      ? `index.html#app/${encodedId}`
      : `#app/${encodedId}`;

  return `
    <article class="software-card">
      <div class="card-top">
        <div class="card-logo">
          ${renderAppLogo(app)}
        </div>
        <h3 class="card-name">${escapeHtml(app.name)}</h3>
        <p class="card-dev">oleh ${escapeHtml(app.developer)}</p>
      </div>

      <div class="card-bottom">
        <div class="platform-list" aria-label="Platform yang didukung">
          ${renderPlatformBadges(app.platforms)}
        </div>
        <a href="${detailHref}" class="btn btn-primary card-download-btn">
          Download
        </a>
      </div>
    </article>
  `;
}

/* =========================================================
   LOGIKA HALAMAN BERANDA (index.html)
   ========================================================= */
function renderSoftwareGrid() {
  if (!softwareGrid) return;

  const featuredApps = SOFTWARE_DATA.slice(0, HOME_SOFTWARE_LIMIT);
  softwareGrid.innerHTML = featuredApps
    .map((app) => createSoftwareCard(app, false))
    .join('');
  bindLogoFallbacks(softwareGrid);

  if (catalogMore) {
    catalogMore.hidden = SOFTWARE_DATA.length <= HOME_SOFTWARE_LIMIT;
  }
}

function isOpenedFromCatalog() {
  return new URLSearchParams(window.location.search).get('from') === 'katalog';
}

function renderDetailPage(appId) {
  if (!isHomePage || !detailContent) return;

  const app = SOFTWARE_DATA.find((item) => item.id === appId);
  if (!app) {
    showHomeView();
    return;
  }

  const downloadHref = escapeHtml(safeUrl(app.downloadUrl));
  const repoHref = escapeHtml(safeUrl(app.repoUrl));

  detailContent.innerHTML = `
    <header class="detail-header">
      <div class="detail-logo">
        ${renderAppLogo(app)}
      </div>
      <h1 class="detail-name">${escapeHtml(app.name)}</h1>
      <p class="detail-dev">Dikembangkan oleh ${escapeHtml(app.developer)}</p>
    </header>

    <section class="detail-block">
      <h2 class="detail-block-title">Penjelasan & Fitur Utama</h2>
      <p class="detail-summary">${escapeHtml(app.description)}</p>
      <ul class="feature-list">
        ${(app.features || []).map((feat) => `<li>${escapeHtml(feat)}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-block">
      <h2 class="detail-block-title">Kompatibilitas Platform</h2>
      <div class="compat-grid">
        ${(app.compatibility || [])
          .map((item) => {
            const p = PLATFORM_ICONS[item.platform];
            return `
              <div class="compat-item">
                <span class="platform-icon" aria-hidden="true">${p ? p.svg : ''}</span>
                <div>
                  <strong>${escapeHtml(p ? p.label : item.platform)}</strong>
                  <span>${escapeHtml(item.note)}</span>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="detail-block">
      <h2 class="detail-block-title">Detail Aplikasi</h2>
      <div class="spec-grid">
        <div class="spec-cell">
          <span class="spec-label">Versi</span>
          <span class="spec-value">${escapeHtml(app.details?.version || '-')}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Teknologi Digunakan</span>
          <span class="spec-value">${escapeHtml(app.details?.tech || '-')}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Lisensi</span>
          <span class="spec-value">${escapeHtml(app.details?.license || '-')}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Kategori</span>
          <span class="spec-value">${escapeHtml(app.details?.category || '-')}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Developer</span>
          <span class="spec-value">${escapeHtml(app.developer)}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Repositori GitHub</span>
          <span class="spec-value">
            <a href="${repoHref}" target="_blank" rel="noopener noreferrer" class="spec-link">
              ${escapeHtml(app.details?.repo || app.repoUrl)}
            </a>
          </span>
        </div>
      </div>
    </section>

    <div class="detail-cta">
      <a
        href="${downloadHref}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-primary detail-download-btn"
      >
        Download ${escapeHtml(app.name)} ↗
      </a>
      <a
        href="${repoHref}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-outline"
      >
        Lihat Kode Sumber di GitHub
      </a>
    </div>
  `;

  bindLogoFallbacks(detailContent);

  if (backToHomeBtn) {
    backToHomeBtn.textContent = isOpenedFromCatalog()
      ? '← Kembali ke Semua Software'
      : '← Kembali ke Daftar Software';
  }

  homeView.hidden = true;
  detailView.hidden = false;
  document.title = `${app.name} — Download di GanzApps`;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showHomeView(targetSectionId = null) {
  if (!isHomePage) return;

  detailView.hidden = true;
  homeView.hidden = false;
  document.title = 'GanzApps — Gudang Software Open-source Terbaik!';

  if (targetSectionId) {
    const el = document.getElementById(targetSectionId);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleRoute() {
  if (!isHomePage) return;

  const hash = window.location.hash;

  if (hash.startsWith('#app/')) {
    const rawId = hash.slice('#app/'.length).trim();
    let appId = rawId;
    try {
      appId = decodeURIComponent(rawId);
    } catch {
      appId = rawId;
    }
    renderDetailPage(appId);
    return;
  }

  if (hash && hash !== '#home') {
    const sectionId = hash.slice(1);
    showHomeView(sectionId);
    return;
  }

  showHomeView();
}

/* =========================================================
   LOGIKA HALAMAN SEMUA KATALOG (katalog.html)
   ========================================================= */
function renderAllCatalog() {
  if (!allSoftwareGrid) return;

  const query = searchQuery.trim().toLowerCase();

  const filteredApps = SOFTWARE_DATA.filter((app) => {
    const matchPlatform =
      activePlatform === 'all' || (app.platforms || []).includes(activePlatform);
    const matchQuery =
      !query ||
      (app.name || '').toLowerCase().includes(query) ||
      (app.developer || '').toLowerCase().includes(query) ||
      (app.details?.category || '').toLowerCase().includes(query);

    return matchPlatform && matchQuery;
  });

  if (catalogCount) {
    catalogCount.textContent = `Menampilkan ${filteredApps.length} dari ${SOFTWARE_DATA.length} software yang tersedia.`;
  }

  allSoftwareGrid.innerHTML = filteredApps
    .map((app) => createSoftwareCard(app, true))
    .join('');
  bindLogoFallbacks(allSoftwareGrid);

  if (catalogEmpty) {
    catalogEmpty.hidden = filteredApps.length > 0;
  }
}

function setActiveFilterPill(targetPlatform) {
  activePlatform = targetPlatform;
  filterButtons.forEach((btn) => {
    const active = btn.dataset.platform === targetPlatform;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

/* =========================================================
   MOBILE HAMBURGER MENU (BERLAKU DI SEMUA HALAMAN)
   ========================================================= */
function closeMobileMenu() {
  if (!mainNav || !hamburgerBtn) return;
  mainNav.classList.remove('is-open');
  hamburgerBtn.classList.remove('is-active');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  hamburgerBtn.setAttribute('aria-label', 'Buka menu navigasi');
}

if (hamburgerBtn && mainNav) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    hamburgerBtn.classList.toggle('is-active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
  });

  // Tutup menu jika pengguna menekan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      closeMobileMenu();
      hamburgerBtn.focus();
    }
  });

  // Tutup menu jika klik di luar header
  document.addEventListener('click', (e) => {
    if (
      mainNav.classList.contains('is-open') &&
      siteHeader &&
      !siteHeader.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMobileMenu();
  });
});

brandLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    closeMobileMenu();
    if (!isHomePage) return;

    if (window.location.search) {
      e.preventDefault();
      window.location.href = 'index.html';
      return;
    }

    e.preventDefault();
    window.location.hash = '#home';
    showHomeView();
  });
});

/* =========================================================
   FAQ ACCORDION (index.html)
   ========================================================= */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  if (!button || !answer) return;

  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove('is-open');
        const otherBtn = otherItem.querySelector('.faq-question');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAnswer) otherAnswer.hidden = true;
      }
    });

    button.setAttribute('aria-expanded', String(!isExpanded));
    answer.hidden = isExpanded;
    item.classList.toggle('is-open', !isExpanded);
  });
});

/* =========================================================
   INISIALISASI SESUAI HALAMAN
   ========================================================= */
if (isHomePage) {
  renderSoftwareGrid();
  handleRoute();
  window.addEventListener('hashchange', handleRoute);

  if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', () => {
      if (isOpenedFromCatalog()) {
        window.location.href = 'katalog.html';
      } else {
        window.location.hash = '#katalog';
      }
    });
  }
}

if (isCatalogPage) {
  renderAllCatalog();

  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderAllCatalog();
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFilterPill(btn.dataset.platform);
      renderAllCatalog();
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      if (catalogSearchInput) catalogSearchInput.value = '';
      setActiveFilterPill('all');
      renderAllCatalog();
    });
  }
}

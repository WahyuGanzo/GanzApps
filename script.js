/* =========================================================
   GANZAPPS — DATA SOFTWARE, ROUTING HALAMAN DETAIL & INTERAKSI
   ========================================================= */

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

// Daftar Software Open-Source dari GitHub
const SOFTWARE_DATA = [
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

];

/* =========================================================
   ELEMENT REFERENCES
   ========================================================= */

const softwareGrid = document.getElementById('software-grid');
const homeView = document.getElementById('home-view');
const detailView = document.getElementById('detail-view');
const detailContent = document.getElementById('detail-content');
const backToHomeBtn = document.getElementById('back-to-home');

const hamburgerBtn = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('.nav-link');
const brandLinks = document.querySelectorAll('.brand');

/* =========================================================
   RENDER KATALOG SOFTWARE (HALAMAN UTAMA)
   ========================================================= */

function renderPlatformBadges(platforms) {
  return platforms
    .map((key) => {
      const platform = PLATFORM_ICONS[key];
      if (!platform) return '';
      return `<span class="platform-icon" title="${platform.label}" aria-label="${platform.label}">${platform.svg}</span>`;
    })
    .join('');
}

function renderAppLogo(app) {
  const initial = app.name.charAt(0).toUpperCase();
  return `
    <img
      src="${app.logoUrl}"
      alt="Logo ${app.name}"
      class="app-logo-img"
      loading="lazy"
      onerror="this.replaceWith(Object.assign(document.createElement('span'), { className: 'logo-fallback', textContent: '${initial}' }))"
    />
  `;
}


function renderSoftwareGrid() {
  softwareGrid.innerHTML = SOFTWARE_DATA.map(
    (app) => `
      <article class="software-card">
        <div class="card-top">
          <div class="card-logo" aria-hidden="true">
            ${renderAppLogo(app)}
          </div>
          <h3 class="card-name">${app.name}</h3>
          <p class="card-dev">oleh ${app.developer}</p>
        </div>

        <div class="card-bottom">
          <div class="platform-list" aria-label="Platform yang didukung">
            ${renderPlatformBadges(app.platforms)}
          </div>
          <a href="#app/${app.id}" class="btn btn-primary card-download-btn">
            Download
          </a>
        </div>
      </article>
    `
  ).join('');
}

/* =========================================================
   RENDER HALAMAN DETAIL & DOWNLOAD SOFTWARE
   ========================================================= */

function renderDetailPage(appId) {
  const app = SOFTWARE_DATA.find((item) => item.id === appId);

  if (!app) {
    showHomeView();
    return;
  }

  detailContent.innerHTML = `
    <header class="detail-header">
      <div class="detail-logo" aria-hidden="true">
        ${renderAppLogo(app)}
      </div>
      <h1 class="detail-name">${app.name}</h1>
      <p class="detail-dev">Dikembangkan oleh ${app.developer}</p>
    </header>

    <section class="detail-block">
      <h2 class="detail-block-title">Penjelasan & Fitur Utama</h2>
      <p class="detail-summary">${app.description}</p>
      <ul class="feature-list">
        ${app.features.map((feat) => `<li>${feat}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-block">
      <h2 class="detail-block-title">Kompatibilitas Platform</h2>
      <div class="compat-grid">
        ${app.compatibility
          .map((item) => {
            const p = PLATFORM_ICONS[item.platform];
            return `
              <div class="compat-item">
                <span class="platform-icon" aria-hidden="true">${p ? p.svg : ''}</span>
                <div>
                  <strong>${p ? p.label : item.platform}</strong>
                  <span>${item.note}</span>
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
          <span class="spec-label">Versi Terbaru</span>
          <span class="spec-value">${app.details.version}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Teknologi Digunakan</span>
          <span class="spec-value">${app.details.tech}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Lisensi</span>
          <span class="spec-value">${app.details.license}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Kategori</span>
          <span class="spec-value">${app.details.category}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Developer</span>
          <span class="spec-value">${app.developer}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Repositori GitHub</span>
          <span class="spec-value">${app.details.repo}</span>
        </div>
      </div>
    </section>

    <div class="detail-cta">
      <a
        href="${app.downloadUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-primary detail-download-btn"
      >
        Download ${app.name} (${app.details.version}) ↗
      </a>
      <a
        href="${app.repoUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-outline"
      >
        Lihat Kode Sumber di GitHub
      </a>
    </div>
  `;

  homeView.hidden = true;
  detailView.hidden = false;
  document.title = `${app.name} — Download di GanzApps`;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showHomeView(targetSectionId = null) {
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

/* =========================================================
   HASH ROUTER
   ========================================================= */

function handleRoute() {
  const hash = window.location.hash;

  if (hash.startsWith('#app/')) {
    const appId = hash.replace('#app/', '').trim();
    renderDetailPage(appId);
    return;
  }

  if (hash && hash !== '#home') {
    const sectionId = hash.replace('#', '');
    showHomeView(sectionId);
    return;
  }

  showHomeView();
}

window.addEventListener('hashchange', handleRoute);

backToHomeBtn.addEventListener('click', () => {
  window.location.hash = '#katalog';
});

brandLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileMenu();
    history.pushState(null, '', '#home');
    showHomeView();
  });
});

/* =========================================================
   MOBILE HAMBURGER MENU
   ========================================================= */

function closeMobileMenu() {
  mainNav.classList.remove('is-open');
  hamburgerBtn.classList.remove('is-active');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  hamburgerBtn.classList.toggle('is-active', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMobileMenu();
  });
});

/* =========================================================
   FAQ ACCORDION
   ========================================================= */

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';

    // Tutup item lain agar tampilan tetap rapi
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove('is-open');
        otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        otherItem.querySelector('.faq-answer').hidden = true;
      }
    });

    button.setAttribute('aria-expanded', String(!isExpanded));
    answer.hidden = isExpanded;
    item.classList.toggle('is-open', !isExpanded);
  });
});

/* =========================================================
   INISIALISASI
   ========================================================= */

renderSoftwareGrid();
handleRoute();

/**
 * ZAMINHH DIGITAL EXPERIENCE — CONFIGURATION CENTER
 * Chỉnh sửa thông tin cá nhân, danh sách nhạc và hình nền tại đây.
 */
const SITE_CONFIG = {
  PROFILE: {
    name: "NextGenSudo",
    username: "nextgen",
    verified: true,
    location: "Vietnam",
    timezone: "Asia/Ho_Chi_Minh",
    occupation: "Software Developer & Automation Engineer",
    greetingPrefix: "Welcome to my digital sanctuary",
    description: "Xây dựng các hệ thống tự động hóa, công cụ tùy biến hiệu năng cao và không gian âm nhạc cá nhân.",
    // Thay bằng đường dẫn ảnh thật của bạn (ví dụ: './assets/avatar.jpg')
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
    avatarDecoration: "✦", // Ký tự trang trí góc không che khuôn mặt
    discord: {
      username: "nextgen",
      status: "online", // 'online' | 'idle' | 'dnd' | 'offline'
      activity: "Crafting Digital Experiences",
      fallbackText: "Available for collaborations"
    }
  },

  DOSSIER: [
    { label: "HANDLE", value: "@nextgen" },
    { label: "ROLE", value: "Systems & Tweak Dev" },
    { label: "ENVIRONMENT", value: "macOS / Linux / iOS" },
    { label: "FOCUS", value: "Automation & Low-level" }
  ],

  SKILLS: [
    {
      id: "python",
      title: "Python & Scripting",
      tag: "CORE",
      items: [
        "Automation & Workflow Bots",
        "Custom CLI & Internal Tools",
        "Data Processing Pipelines",
        "High-speed Utility Scripts"
      ]
    },
    {
      id: "nodejs",
      title: "Node.js & Backend",
      tag: "RUNTIME",
      items: [
        "RESTful & GraphQL API Development",
        "Scalable Backend Services",
        "Realtime WebSocket Systems"
      ]
    },
    {
      id: "lua",
      title: "Lua Scripting",
      tag: "EMBEDDED",
      items: [
        "Game Scripts & Logic Hooks",
        "Custom Lightweight Modules",
        "Memory & Performance Optimization"
      ]
    },
    {
      id: "theos",
      title: "Theos (iOS JB)",
      tag: "NATIVE",
      items: [
        "Custom iOS Tweaks (Logos)",
        "Objective-C & Runtime Hooking",
        "Jailbreak Environment Development"
      ]
    }
  ],

  SOCIAL: [
    {
      id: "github",
      name: "GitHub",
      handle: "@nextgen",
      url: "https://github.com",
      description: "Open-source repositories & scripts",
      available: true
    },
    {
      id: "discord",
      name: "Discord",
      handle: "nextgen",
      url: "https://discord.com",
      description: "Direct communication & community",
      available: true
    },
    {
      id: "website",
      name: "Digital Sanctuary",
      handle: "nextgen.dev",
      url: window.location.href,
      description: "Personal hub & interactive archive",
      available: true
    }
  ],

  MEDIA: {
    // Danh sách ảnh nền tự động xoay vòng mỗi 60 giây (Mục XVIII)
    backgrounds: [
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=85",
        ambientColor: "rgba(99, 102, 241, 0.22)"
      },
      {
        url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1920&q=85",
        ambientColor: "rgba(16, 185, 129, 0.20)"
      },
      {
        url: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1920&q=85",
        ambientColor: "rgba(236, 72, 153, 0.20)"
      }
    ],

    // Đủ 5 bài nhạc với fallback URLs chuẩn CORS để Web Audio API phân tích tần số thực tế (Mục XX & XXVIII)
    playlist: [
      {
        title: "Nocturnal Frequency",
        artist: "NEXTGEN Archive 01",
        code: "TRK // 01",
        symbol: "✦",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      },
      {
        title: "Silicon Rain",
        artist: "NEXTGEN Archive 02",
        code: "TRK // 02",
        symbol: "⟡",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
      },
      {
        title: "Midnight Compiler",
        artist: "NEXTGEN Archive 03",
        code: "TRK // 03",
        symbol: "⌬",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
      },
      {
        title: "Subroutine Echo",
        artist: "NEXTGEN Archive 04",
        code: "TRK // 04",
        symbol: "⌁",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
      },
      {
        title: "Ethereal Kernel",
        artist: "NEXTGEN Archive 05",
        code: "TRK // 05",
        symbol: "⊹",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
      }
    ]
  },

  SETTINGS: {
    backgroundRotationInterval: 60000, // 60 giây
    animationsEnabled: true,
    defaultVolume: 0.65,
    maxParticles: 16 // Giới hạn số hạt tối ưu cho thiết bị cấu hình thấp
  }
};

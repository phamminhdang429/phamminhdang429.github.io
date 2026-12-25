/*
 * NỘI DUNG WEBSITE — chỉ cần sửa file này để cập nhật portfolio.
 * Mọi nội dung riêng tư (tên, email, mạng xã hội, dự án) đều nằm ở đây.
 * Nội dung song ngữ: { vi: "...", en: "..." }.
 */
window.SITE_CONTENT = {
  site: {
    url: "https://phamminhdang429.github.io/",
    displayUrl: "phamminhdang429.github.io",
    name: { vi: "Phạm Minh Đăng", en: "Pham Minh Dang" },
    shortName: { vi: "Đăng", en: "Dang" },
    handle: "denispham",
    githubUser: "phamminhdang429",
    email: "phamminhdang429@gmail.com",
    github: "https://github.com/phamminhdang429",
    socials: [
      { id: "facebook", label: "Facebook", handle: "Dang Pham", url: "https://www.facebook.com/dang.pham.869766/" },
      { id: "instagram", label: "Instagram", handle: "@mdawgn_", url: "https://www.instagram.com/mdawgn_/" },
      { id: "threads", label: "Threads", handle: "@phamminhdang429", url: "https://www.threads.com/@phamminhdang429" },
    ],
    repo: "https://github.com/phamminhdang429/phamminhdang429.github.io",
    avatar: "assets/img/avatar.webp",
    avatarFallback: "assets/img/avatar.jpg",
    qrImage: "assets/qr/qr.svg",
    qrFile: "assets/qr/qr.png",
    year: "2026",
  },

  ui: {
    vi: {
      metaTitle: "Phạm Minh Đăng — Học sinh đam mê lập trình",
      metaDescription:
        "Portfolio cá nhân của Phạm Minh Đăng (denispham): giới thiệu bản thân, các dự án đang thực hiện và cách liên hệ.",
      skip: "Chuyển đến nội dung chính",
      navLabel: "Điều hướng chính",
      nav: { about: "Giới thiệu", projects: "Dự án", contact: "Liên hệ" },
      menuOpen: "Mở menu",
      menuClose: "Đóng menu",
      mobileNavLabel: "Điều hướng di động",
      themeToggle: "Chuyển giao diện sáng/tối",
      themeToLight: "Chuyển sang giao diện sáng",
      themeToDark: "Chuyển sang giao diện tối",
      langToggle: "Switch to English",
      langCurrent: "VI",
      langOther: "EN",
      langSwitchLong: "Tiếng Anh",
      status: { ongoing: "Đang thực hiện", completed: "Đã hoàn thành" },
      filters: { all: "Tất cả", ongoing: "Đang thực hiện", completed: "Đã hoàn thành" },
      filterLabel: "Lọc dự án theo trạng thái",
      projectsEmpty: "Chưa có dự án nào trong mục này — nhưng sẽ sớm có!",
      highlightsLabel: "Điểm nổi bật",
      stackLabel: "Công nghệ sử dụng",
      opensInNewTab: "mở trong tab mới",
      copied: "Đã sao chép email!",
      copyFail: "Không thể sao chép tự động. Bạn hãy bôi đen email để sao chép nhé.",
      emailSubject: "Xin chào Đăng!",
      skipTo: "Chuyển đến",
    },
    en: {
      metaTitle: "Pham Minh Dang — Student & builder",
      metaDescription:
        "Personal portfolio of Pham Minh Dang (denispham): about me, current and past projects, and ways to get in touch.",
      skip: "Skip to main content",
      navLabel: "Main navigation",
      nav: { about: "About", projects: "Projects", contact: "Contact" },
      menuOpen: "Open menu",
      menuClose: "Close menu",
      mobileNavLabel: "Mobile navigation",
      themeToggle: "Toggle light/dark theme",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      langToggle: "Chuyển sang tiếng Việt",
      langCurrent: "EN",
      langOther: "VI",
      langSwitchLong: "Tiếng Việt",
      status: { ongoing: "In progress", completed: "Completed" },
      filters: { all: "All", ongoing: "In progress", completed: "Completed" },
      filterLabel: "Filter projects by status",
      projectsEmpty: "No projects here yet — but there will be soon!",
      highlightsLabel: "Highlights",
      stackLabel: "Tech stack",
      opensInNewTab: "opens in a new tab",
      copied: "Email copied!",
      copyFail: "Couldn't copy automatically. Please select the email to copy it.",
      emailSubject: "Hello Dang!",
      skipTo: "Skip to",
    },
  },

  hero: {
    badge: { vi: "Xin chào, mình là Đăng", en: "Hi, I'm Dang" },
    titleLines: {
      vi: ["Lập trình để", "giải quyết", "vấn đề thật."],
      en: ["I code to", "solve", "real problems."],
    },
    description: {
      vi: "Mình là Phạm Minh Đăng — một học sinh đam mê lập trình. Mình thích biến những vấn đề nhỏ trong cuộc sống thành công cụ gọn gàng, dễ dùng và thực sự có ích.",
      en: "I'm Pham Minh Dang — a student who loves to code. I enjoy turning small everyday problems into clean, useful tools that people actually want to use.",
    },
    ctaPrimary: { vi: "Xem dự án của mình", en: "See my projects" },
    ctaSecondary: { vi: "Kết nối với mình", en: "Get in touch" },
    nowLabel: { vi: "Đang xây dựng", en: "Currently building" },
    nowText: {
      vi: "VoxLens — biến ảnh chữ tiếng Việt thành giọng nói",
      en: "VoxLens — turning Vietnamese text images into speech",
    },
    cardMeta: { vi: "Hồ sơ cá nhân — 2026", en: "Personal profile — 2026" },
    cardChip: "PORTFOLIO",
    cardRole: { vi: "Học sinh · Người làm sản phẩm", en: "Student · Builder" },
    cardNote: {
      vi: "Thích code. Thích làm ra thứ dùng được.",
      en: "Loves to code. Loves shipping useful things.",
    },
    badgeText: {
      vi: "LẬP TRÌNH · HỌC HỎI · SÁNG TẠO · ",
      en: "CODING · LEARNING · BUILDING · ",
    },
    floatA: { vi: "Sạch sẽ. Gọn gàng. Hữu ích.", en: "Clean. Simple. Useful." },
    floatB: { vi: "VoxLens v1.1.0 đã phát hành", en: "VoxLens v1.1.0 is out" },
    cardAlt: {
      vi: "Ảnh đại diện minh họa của Phạm Minh Đăng",
      en: "Illustrated avatar of Pham Minh Dang",
    },
    scroll: { vi: "Cuộn xuống để khám phá", en: "Scroll to explore" },
    footNote: "PORTFOLIO — 2026",
  },

  ticker: ["JavaScript", "Python", "Java", "Node.js", "Android", "OCR", "Text-to-Speech", "UI/UX"],
  tickerLabel: { vi: "Công nghệ và lĩnh vực mình quan tâm", en: "Technologies and topics I work with" },

  about: {
    index: "01",
    label: { vi: "Giới thiệu", en: "About" },
    title: { vi: "Học bằng cách", en: "Learning by" },
    titleAccent: { vi: "làm thật.", en: "building." },
    lead: {
      vi: "Mình tin cách học tốt nhất là bắt tay vào làm. Từ một vấn đề nhỏ, mình thích tự tìm hiểu, thử nghiệm và hoàn thiện cho đến khi sản phẩm thật sự hữu ích với người dùng.",
      en: "I believe the best way to learn is to start building. Give me a small problem and I'll happily dig in, experiment and refine until the result is genuinely useful.",
    },
    body: {
      vi: "Hiện tại, mình dành phần lớn thời gian cho VoxLens — dự án giúp đọc văn bản tiếng Việt trong ảnh thành giọng nói, chạy được cả trên web lẫn Android.",
      en: "Right now, most of my time goes into VoxLens — a project that reads Vietnamese text from images out loud, on both the web and Android.",
    },
    quote: {
      vi: "Mình không cố viết thật nhiều code — mình cố làm ra thứ thật sự dùng được.",
      en: "I don't try to write the most code — I try to build something people can actually use.",
    },
    link: { vi: "Có điều gì muốn trao đổi? Nhắn mình nhé", en: "Got something to discuss? Drop me a line" },
    cards: [
      {
        icon: "compass",
        label: { vi: "Hiện tại", en: "Right now" },
        title: { vi: "Học sinh & người làm sản phẩm", en: "Student & builder" },
        text: {
          vi: "Vừa học, vừa tự xây những dự án của riêng mình.",
          en: "Studying, and building my own projects alongside.",
        },
      },
      {
        icon: "cpu",
        label: { vi: "Đang tập trung", en: "Focus" },
        title: { vi: "Web · Android · AI ứng dụng", en: "Web · Android · Applied AI" },
        text: {
          vi: "Đặc biệt hứng thú với OCR, chuyển văn bản thành giọng nói và những giao diện đơn giản, dễ dùng.",
          en: "Especially curious about OCR, text-to-speech and interfaces that stay simple and easy to use.",
        },
      },
      {
        icon: "code",
        label: { vi: "Công cụ quen tay", en: "Tools I reach for" },
        title: { vi: "JavaScript · Python · Java", en: "JavaScript · Python · Java" },
        text: {
          vi: "Node.js cho web, Python cho xử lý AI, Java cho ứng dụng Android.",
          en: "Node.js for the web, Python for AI pipelines, Java for native Android.",
        },
      },
      {
        icon: "layers",
        label: { vi: "Nguyên tắc làm việc", en: "How I work" },
        title: { vi: "Đơn giản trước, hoàn thiện sau", en: "Simple first, polish later" },
        text: {
          vi: "Bắt đầu từ thứ chạy được, rồi cải thiện dần bằng trải nghiệm thật.",
          en: "Start with something that works, then improve it with real feedback.",
        },
      },
    ],
  },

  projects: {
    index: "02",
    label: { vi: "Dự án", en: "Projects" },
    title: { vi: "Những thứ mình", en: "Things I'm" },
    titleAccent: { vi: "đang & đã làm.", en: "building & have built." },
    intro: {
      vi: "Mỗi dự án bắt đầu từ một vấn đề mình gặp phải hoặc một câu hỏi mình muốn tự trả lời. Dưới đây là những gì mình đang làm và đã hoàn thiện.",
      en: "Every project starts with a problem I ran into or a question I wanted to answer myself. Here's what I'm working on — and what I've shipped.",
    },
  },

  items: [
    {
      id: "voxlens",
      status: "ongoing",
      year: "2026",
      featured: true,
      kicker: { vi: "Dự án tâm huyết", en: "Featured project" },
      title: "VoxLens",
      subtitle: { vi: "Đọc ảnh tiếng Việt thành giọng nói", en: "Turn Vietnamese images into speech" },
      description: {
        vi: "VoxLens biến ảnh chụp văn bản tiếng Việt — đề thi, ghi chú, trang sách — thành giọng nói. Ứng dụng kết hợp OCR cục bộ (RapidOCR + VietOCR) với giọng đọc nơ-ron (VieNeu-TTS), hoạt động như một web app trên máy tính và một app Android ngoại tuyến.",
        en: "VoxLens turns photos of Vietnamese text — exam papers, notes, book pages — into speech. It combines local OCR (RapidOCR + VietOCR) with neural voices (VieNeu-TTS), and runs as a desktop web app and an offline native Android app.",
      },
      highlights: [
        {
          vi: "Nhận dạng chữ tiếng Việt với RapidOCR + VietOCR, ưu tiên độ chính xác dấu trên ảnh thật.",
          en: "Vietnamese OCR with RapidOCR + VietOCR, tuned for accurate diacritics on real photos.",
        },
        {
          vi: "Giọng đọc nơ-ron cục bộ (VieNeu-TTS), không phụ thuộc Microsoft hay Google.",
          en: "Local neural voices via VieNeu-TTS — no Microsoft or Google dependency.",
        },
        {
          vi: "Phát dần theo câu, tạm dừng / tiếp tục và tô sáng câu đang đọc.",
          en: "Streams sentence by sentence with pause/resume and live sentence highlighting.",
        },
        {
          vi: "App Android native: dùng ngoại tuyến, nghe nền và điều khiển từ thanh thông báo.",
          en: "Native Android app: fully offline, background playback and notification controls.",
        },
      ],
      stack: ["JavaScript", "Python", "Java", "Node.js", "Android", "OCR", "TTS"],
      stats: [
        { value: "v1.1.0", label: { vi: "Phiên bản mới nhất", en: "Latest release" } },
        { value: "Web + Android", label: { vi: "Nền tảng", en: "Platforms" } },
        { value: "MIT", label: { vi: "Giấy phép", en: "License" } },
      ],
      image: "assets/img/voxlens-web.webp",
      imageAlt: {
        vi: "Giao diện VoxLens: ảnh đề Văn 12 ở bên trái, phần chữ nhận dạng được và các nút Đọc to, Tạm dừng, Tải MP3 ở bên phải.",
        en: "VoxLens interface: a Vietnamese exam paper on the left, recognised text and Read, Pause and Download MP3 buttons on the right.",
      },
      previewUrl: "127.0.0.1:8787 — VoxLens",
      previewTag: "Web app",
      sticker: "v1.1.0",
      links: [
        {
          label: { vi: "Mã nguồn", en: "Source code" },
          url: "https://github.com/phamminhdang429/vox-lens",
          icon: "github",
          external: true,
          primary: false,
        },
        {
          label: { vi: "Tải APK v1.1.0", en: "Download APK v1.1.0" },
          url: "https://github.com/phamminhdang429/vox-lens/releases/latest",
          icon: "download",
          external: true,
          primary: true,
        },
      ],
    },
    {
      id: "portfolio",
      status: "completed",
      year: "2026",
      featured: false,
      kicker: { vi: "Vừa hoàn thành", en: "Just shipped" },
      title: { vi: "Website cá nhân", en: "Personal website" },
      subtitle: {
        vi: "Một góc nhỏ trên internet, hoàn toàn là mình",
        en: "A small corner of the internet, all about me",
      },
      description: {
        vi: "Chính là trang web bạn đang xem: một portfolio tĩnh, song ngữ Việt – Anh, có mã QR để mở nhanh trên điện thoại. Viết bằng HTML, CSS và JavaScript thuần, không cần bước build.",
        en: "This is the site you're looking at: a bilingual, static portfolio with a QR code for quick access on mobile. Built with plain HTML, CSS and JavaScript — no build step required.",
      },
      highlights: [
        {
          vi: "Song ngữ Việt – Anh, chuyển đổi tức thì và ghi nhớ lựa chọn.",
          en: "Instant Vietnamese–English switching that remembers your choice.",
        },
        {
          vi: "Giao diện sáng / tối, responsive từ điện thoại đến màn hình lớn.",
          en: "Light and dark themes, responsive from phones to large screens.",
        },
        {
          vi: "Mã QR trỏ thẳng về trang, sẵn sàng chia sẻ hoặc in lên danh thiếp.",
          en: "A QR code pointing straight here — ready to share or print on a card.",
        },
      ],
      stack: ["HTML", "CSS", "JavaScript"],
      stats: [
        { value: "2026", label: { vi: "Hoàn thành", en: "Completed" } },
        { value: "HTML · CSS · JS", label: { vi: "Công nghệ", en: "Stack" } },
        { value: "0", label: { vi: "Bước build", en: "Build steps" } },
      ],
      image: "assets/img/portfolio-preview.webp",
      imageAlt: {
        vi: "Ảnh chụp giao diện website cá nhân của Phạm Minh Đăng.",
        en: "Screenshot of Pham Minh Dang's personal website.",
      },
      previewUrl: "phamminhdang429.github.io",
      previewTag: "Portfolio",
      links: [
        {
          label: { vi: "Mã nguồn", en: "Source code" },
          url: "https://github.com/phamminhdang429/phamminhdang429.github.io",
          icon: "github",
          external: true,
          primary: false,
        },
        {
          label: { vi: "Mở website", en: "Visit website" },
          url: "https://phamminhdang429.github.io/",
          icon: "external",
          external: true,
          primary: true,
        },
      ],
    },
  ],

  contact: {
    index: "03",
    label: { vi: "Liên hệ", en: "Contact" },
    title: { vi: "Có điều gì muốn", en: "Got something on" },
    titleAccent: { vi: "trao đổi?", en: "your mind?" },
    lead: {
      vi: "Mình luôn sẵn sàng trò chuyện về một dự án mới, một ý tưởng thú vị — hoặc đơn giản chỉ là một lời chào. Chọn cách thuận tiện nhất với bạn nhé.",
      en: "I'm always happy to talk about a new project, an interesting idea — or simply to say hi. Pick whatever is easiest for you.",
    },
    emailLabel: "Email",
    emailHint: { vi: "Cách nhanh nhất để liên lạc", en: "The quickest way to reach me" },
    emailCta: { vi: "Gửi email cho mình", en: "Send me an email" },
    copyLabel: { vi: "Sao chép", en: "Copy" },
    copied: { vi: "Đã sao chép", en: "Copied" },
    copyAria: { vi: "Sao chép địa chỉ email", en: "Copy email address" },
    githubLabel: "GitHub",
    githubText: {
      vi: "Xem mã nguồn, các dự án và những gì mình đang học.",
      en: "Browse source code, projects and what I'm learning.",
    },
    githubCta: { vi: "Mở GitHub", en: "Open GitHub" },
    socialsLabel: { vi: "Mạng xã hội", en: "Socials" },
    qrLabel: { vi: "Mã QR", en: "QR code" },
    qrStatus: { vi: "Quét để mở", en: "Scan to open" },
    qrTitle: { vi: "Mở trang này trên điện thoại", en: "Open this site on your phone" },
    qrText: {
      vi: "Dùng camera quét mã để mang portfolio theo bên mình — không cần gõ link.",
      en: "Point your camera here to take this portfolio with you — no typing needed.",
    },
    qrAlt: {
      vi: "Mã QR dẫn đến https://phamminhdang429.github.io/",
      en: "QR code linking to https://phamminhdang429.github.io/",
    },
    qrDownload: { vi: "Tải mã QR", en: "Download QR" },
    qrDownloadAria: { vi: "Tải mã QR về máy", en: "Download the QR code" },
  },

  footer: {
    tagline: {
      vi: "Được thiết kế & xây dựng với sự tò mò.",
      en: "Designed & built with curiosity.",
    },
    built: { vi: "HTML · CSS · JavaScript thuần", en: "Plain HTML · CSS · JavaScript" },
    copy: { vi: "© 2026 Phạm Minh Đăng.", en: "© 2026 Pham Minh Dang." },
    backTop: { vi: "Lên đầu trang", en: "Back to top" },
    navLabel: { vi: "Điều hướng chân trang", en: "Footer navigation" },
  },
};

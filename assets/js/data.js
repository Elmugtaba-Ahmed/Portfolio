/* ============================================================
   كل محتوى الموقع هنا. عدّل النصوص أو أضف مشاريع وروابط
   من غير ما تلمس index.html أو style.css.
   Every piece of site content lives here.
   ============================================================ */
window.SITE = {
  name: { en: "Elmugtaba Ahmed", ar: "المجتبى أحمد" },
  role: { en: "IT Support Specialist", ar: "أخصائي دعم فني لتقنية المعلومات" },
  tagline: {
    en: "Practical IT support that keeps business systems running.",
    ar: "دعم فني عملي يُبقي أنظمة العمل شغّالة."
  },
  location: { en: "Khobar, Saudi Arabia", ar: "الخبر، المملكة العربية السعودية" },
  photo: "assets/img/photo.webp",

  /* أرقام حقيقية من خبرتك: عدّلها أو احذف أي سطر */
  stats: [
    { n: "16", label: { en: "employees supported", ar: "موظفاً أدعمهم" } },
    { n: "2",  label: { en: "branches", ar: "فرعان" } },
    { n: "4",  label: { en: "business systems integrated", ar: "أنظمة أعمال مترابطة" } },
    { n: "45", label: { en: "students trained", ar: "طالباً دربتهم" } }
  ],
  systems: ["Odoo", "Foodics POS", "Salla", "MyFatoorah", "AWS", "Cloudflare"],

  about: {
    en: "IT Support Specialist with hands-on experience in Odoo and Foodics POS, cashier hardware, and troubleshooting integrations between Salla, Foodics and MyFatoorah. I set up cloud and web infrastructure (AWS, DNS, Cloudflare) and coordinate with developers on the company's e-commerce site and mobile app. I also know cross-platform development (React Native, Flutter, Python), which helps me talk to developers and trace problems faster. Currently completing ISO/IEC 27001 Lead Auditor training.",
    ar: "أخصائي دعم فني بخبرة عملية في Odoo وFoodics POS وأجهزة الكاشير، وفي حل مشكلات الربط بين Salla وFoodics وMyFatoorah. أُعدّ البنية السحابية وبنية الويب (AWS وDNS وCloudflare)، وأتنسّق مع المطورين حول متجر الشركة الإلكتروني وتطبيق الجوال. ولدي معرفة بالتطوير متعدد المنصات (React Native وFlutter وPython) تساعدني على التواصل مع المطورين وتتبّع المشكلات بسرعة. أُكمل حالياً دورة ISO/IEC 27001 Lead Auditor."
  },

  /* ---------- روابط التواصل: أضف سطراً لأي حساب جديد ---------- */
  social: [
    { label: "LinkedIn", url: "https://linkedin.com/in/mugtab-ahmed-127b1224a" },
    { label: { en: "Email", ar: "البريد" }, url: "mailto:mog.v97@gmail.com" },
    { label: "WhatsApp", url: "https://wa.me/966542587013" }
    // { label: "GitHub",    url: "https://github.com/USERNAME" },
    // { label: "Instagram", url: "https://instagram.com/USERNAME" },
    // { label: "X",         url: "https://x.com/USERNAME" },
  ],

  /* ---------- الخبرات (من الأحدث للأقدم) ---------- */
  experience: [
    {
      role: { en: "IT Support Specialist", ar: "أخصائي دعم فني" },
      org: "The White Cottage Flowers",
      place: { en: "Khobar", ar: "الخبر" },
      period: { en: "Jan 2025 – Present", ar: "يناير 2025 – الآن" },
      points: {
        en: [
          "Provide day-to-day IT support to 16 employees across 2 branches: hardware, software, network and system issues.",
          "Troubleshoot integration issues between the Salla ordering platform and Foodics POS so online orders keep flowing into branch operations.",
          "Investigated MyFatoorah payment issues that stopped order statuses updating in the dashboard, worked with developers to find the cause and confirm the fix.",
          "Set up and connect AWS, DNS and Cloudflare for the company website, e-commerce platform and mobile app.",
          "Support POS hardware at both branches: cashier devices, printers and barcode scanners.",
          "Follow up with developers on bugs and updates for the Athena Flowers app (Google Play and App Store)."
        ],
        ar: [
          "تقديم الدعم الفني اليومي لـ16 موظفاً في فرعين: الأجهزة والبرامج والشبكات والأنظمة.",
          "حل مشكلات الربط بين منصة الطلبات Salla ونظام Foodics POS لضمان وصول الطلبات الإلكترونية إلى الفروع.",
          "تتبّع مشكلات الدفع في MyFatoorah التي منعت تحديث حالة الطلبات في لوحة التحكم، والعمل مع المطورين لتحديد السبب والتأكد من الإصلاح.",
          "إعداد وربط AWS وDNS وCloudflare لموقع الشركة ومتجرها الإلكتروني وتطبيق الجوال.",
          "دعم أجهزة نقاط البيع في الفرعين: أجهزة الكاشير والطابعات وقارئات الباركود.",
          "متابعة المطورين في أخطاء وتحديثات تطبيق Athena Flowers (Google Play وApp Store)."
        ]
      }
    },
    {
      role: { en: "Computer Trainer", ar: "مدرّب حاسوب" },
      org: "Daroob Al-Najah Institute",
      place: { en: "Taif", ar: "الطائف" },
      period: { en: "Feb 2024 – Aug 2024", ar: "فبراير 2024 – أغسطس 2024" },
      points: {
        en: ["Trained 45 students in computer fundamentals, data entry and word processing over a 6-month course."],
        ar: ["تدريب 45 طالباً على أساسيات الحاسوب وإدخال البيانات ومعالجة النصوص خلال دورة مدتها 6 أشهر."]
      }
    },
    {
      role: { en: "Mobile Application Developer (Freelance)", ar: "مطوّر تطبيقات جوال (عمل حر)" },
      org: { en: "Remote", ar: "عن بُعد" },
      period: { en: "Jan 2023 – Dec 2024", ar: "يناير 2023 – ديسمبر 2024" },
      points: {
        en: ["Designed and developed mobile application solutions focused on user needs and productivity."],
        ar: ["تصميم وتطوير حلول تطبيقات جوال تركّز على احتياجات المستخدم والإنتاجية."]
      }
    },
    {
      role: { en: "Technical Support Trainee", ar: "متدرّب دعم فني" },
      org: "Sudani Telecom",
      place: { en: "Khartoum", ar: "الخرطوم" },
      period: { en: "Dec 2022 – Apr 2023", ar: "ديسمبر 2022 – أبريل 2023" },
      points: {
        en: ["Training placement in customer-facing technical support: device and software troubleshooting and communicating with users."],
        ar: ["تدريب في الدعم الفني المباشر مع العملاء: حل مشكلات الأجهزة والبرامج والتواصل مع المستخدمين."]
      }
    }
  ],

  /* ---------- المهارات ---------- */
  skills: [
    { title: { en: "IT Support", ar: "الدعم الفني" },
      items: ["IT Troubleshooting", "Hardware & Software Support", "Network Troubleshooting", "User Support", "Incident Handling"] },
    { title: { en: "Business Systems", ar: "أنظمة الأعمال" },
      items: ["Odoo", "Foodics POS", "Salla", "MyFatoorah", "Payment Gateways", "APIs", "E-commerce Support"] },
    { title: { en: "Infrastructure", ar: "البنية التحتية" },
      items: ["AWS", "Cloudflare", "DNS & Domains", "System Administration"] },
    { title: { en: "Development (working knowledge)", ar: "التطوير (معرفة عملية)" },
      items: ["React Native", "Flutter", "Dart", "Python", "Mobile App Support"], level: "working" }
  ],

  /* ---------- المشاريع: انسخ كتلة واحدة وغيّرها لإضافة مشروع ---------- */
  projects: [
    {
      title: "Athena Flowers",
      desc: {
        en: "Mobile app for the company's flower shop, available on Google Play and the App Store. I coordinate with the developers on bugs, updates and the services behind it.",
        ar: "تطبيق جوال لمتجر الورد الخاص بالشركة، متوفر على Google Play وApp Store. أتنسّق مع المطورين في الأخطاء والتحديثات والخدمات التي يقوم عليها."
      },
      tags: ["Mobile App", "AWS", "Cloudflare"],
      links: [
        // { label: { en: "Google Play", ar: "Google Play" }, url: "ضع الرابط هنا" },
        // { label: { en: "App Store",  ar: "App Store"  }, url: "ضع الرابط هنا" }
      ]
    }
    /* مثال لمشروع جديد (احذف علامات التعليق):
    ,{
      title: "اسم المشروع",
      image: "project1.jpg",           // اختياري: صورة داخل نفس المجلد
      desc: { en: "Short description.", ar: "وصف قصير." },
      tags: ["Flutter", "Dart"],
      links: [ { label: { en: "Code", ar: "الكود" }, url: "https://github.com/USERNAME/REPO" } ]
    }
    */
  ],

  /* ---------- الشهادات والتعليم واللغات ---------- */
  certs: [
    { title: { en: "React Native, Meta (Coursera)", ar: "React Native من Meta (Coursera)" },
      date: { en: "April 2025", ar: "أبريل 2025" },
      url: "https://coursera.org/verify/OX22J1VRTEK4",
      link: { en: "Verify", ar: "تحقق" } },
    { title: { en: "Computer Trainer Experience Certificate, Daroob Al-Najah Institute", ar: "شهادة خبرة مدرّب حاسوب، معهد دروب النجاح" },
      date: { en: "August 2024", ar: "أغسطس 2024" },
      url: "https://drive.google.com/file/d/1T5AdDL1TGUvcYx2e58Xl6cRFSKRQl0bq/view?usp=sharing",
      link: { en: "Verify", ar: "تحقق" } },
    { title: { en: "ISO/IEC 27001 Lead Auditor, The Knowledge Academy", ar: "ISO/IEC 27001 Lead Auditor، The Knowledge Academy" },
      date: { en: "In progress", ar: "قيد الدراسة" } }
  ],
  education: {
    title: { en: "Bachelor of Information Technology", ar: "بكالوريوس تقنية المعلومات" },
    org: { en: "Dar Al Uloom and Technology, Khartoum", ar: "جامعة دار العلوم والتكنولوجيا، الخرطوم" },
    date: { en: "Nov 2022", ar: "نوفمبر 2022" }
  },
  languages: { en: "Arabic (native), English (intermediate)", ar: "العربية (اللغة الأم)، الإنجليزية (متوسط)" },

  /* ---------- نصوص الواجهة ---------- */
  ui: {
    en: { nav: ["About", "Experience", "Skills", "Projects", "Credentials", "Contact"],
          cta1: "View projects", cta2: "Get in touch", about: "About", experience: "Experience",
          skills: "Skills", statusTitle: "Systems I keep running", projects: "Projects", noProjects: "Projects will appear here.",
          credentials: "Credentials", education: "Education", languages: "Languages",
          contact: "Contact", contactText: "Have a support need or an idea? Reach me on any of these.",
          switch: "العربية", lang: "ar" },
    ar: { nav: ["نبذة", "الخبرات", "المهارات", "المشاريع", "الشهادات", "التواصل"],
          cta1: "شاهد المشاريع", cta2: "تواصل معي", about: "نبذة عني", experience: "الخبرات",
          skills: "المهارات", statusTitle: "الأنظمة التي أُبقيها شغّالة", projects: "المشاريع", noProjects: "ستظهر المشاريع هنا.",
          credentials: "الشهادات", education: "التعليم", languages: "اللغات",
          contact: "التواصل", contactText: "عندك احتياج دعم فني أو فكرة؟ تواصل معي عبر أي من هذه القنوات.",
          switch: "English", lang: "en" }
  }
};

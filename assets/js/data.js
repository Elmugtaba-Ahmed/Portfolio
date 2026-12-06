/* ============================================================
   كل محتوى الموقع هنا. عدّل النصوص أو أضف مشاريع وروابط
   من غير ما تلمس index.html أو style.css.
   Every piece of site content lives here.
   ============================================================ */
window.SITE = {
  name: { en: "Elmugtaba Ahmed", ar: "المجتبى أحمد" },
  role: { en: "IT Specialist", ar: "أخصائي تقنية معلومات" },
  focus: {
    en: "IT Operations  |  Technical Support  |  Cloud & Business Systems",
    ar: "عمليات تقنية المعلومات  |  الدعم الفني  |  الأنظمة السحابية وأنظمة الأعمال"
  },
  tagline: {
    en: "Keeping IT operations, business systems, and digital infrastructure running smoothly.",
    ar: "أُبقي عمليات تقنية المعلومات وأنظمة الأعمال والبنية الرقمية تعمل بسلاسة."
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
    en: "IT Specialist working across IT support, technical operations, and business systems. Experienced in troubleshooting hardware, software, and network issues, supporting ERP and POS systems, and resolving integrations between e-commerce platforms and payment services.\n\nHands-on experience with AWS, DNS, Cloudflare, and digital infrastructure, alongside coordinating with development teams to maintain and improve business applications. Familiar with system administration, API integrations, and mobile application support.\n\nFocused on keeping technology reliable and supporting day-to-day business operations.",
    ar: "أخصائي تقنية معلومات أعمل في مجالات الدعم الفني والعمليات التقنية وأنظمة الأعمال. لدي خبرة في حل مشكلات الأجهزة والبرامج والشبكات، ودعم أنظمة ERP ونقاط البيع، ومعالجة مشكلات الربط بين منصات التجارة الإلكترونية وخدمات الدفع.\n\nأمتلك خبرة عملية في AWS وDNS وCloudflare والبنية الرقمية، وأتنسّق مع فرق التطوير لصيانة تطبيقات الأعمال وتحسينها. وأعرف إدارة الأنظمة والربط عبر الـ API ودعم تطبيقات الجوال.\n\nأركّز على إبقاء التقنية موثوقة ودعم العمليات اليومية للأعمال."
  },

  /* ---------- روابط التواصل: أضف سطراً لأي حساب جديد ---------- */
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mugtaba-ahmed-127b1224a/" },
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
          "Delivered day-to-day IT support to 16 employees across two branches, resolving hardware, software, network, and business system issues.",
          "Troubleshot Salla and Foodics POS integration issues to maintain reliable online order processing across branch operations.",
          "Investigated MyFatoorah payment synchronization issues, collaborated with developers to identify the root cause, and verified the implemented fix.",
          "Configured and maintained AWS, DNS, and Cloudflare services supporting the company's website, e-commerce platform, and mobile application.",
          "Maintained POS hardware, receipt printers, and barcode scanners.",
          "Coordinated with developers on Athena Flowers mobile app updates, bug fixes, and release-related issues for Google Play and the App Store."
        ],
        ar: [
          "تقديم الدعم الفني اليومي لـ16 موظفاً في فرعين، وحل مشكلات الأجهزة والبرامج والشبكات وأنظمة الأعمال.",
          "حل مشكلات الربط بين Salla وFoodics POS للحفاظ على موثوقية معالجة الطلبات الإلكترونية في عمليات الفروع.",
          "تتبّع مشكلات مزامنة الدفع في MyFatoorah، والعمل مع المطورين لتحديد السبب الجذري والتحقق من الإصلاح.",
          "إعداد وصيانة خدمات AWS وDNS وCloudflare التي تدعم موقع الشركة ومتجرها الإلكتروني وتطبيق الجوال.",
          "صيانة أجهزة نقاط البيع وطابعات الإيصالات وقارئات الباركود.",
          "التنسيق مع المطورين في تحديثات تطبيق Athena Flowers وإصلاح الأخطاء ومسائل الإصدار على Google Play وApp Store."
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
    { title: { en: "Systems & ERP", ar: "الأنظمة وERP" },
      items: ["Odoo", "Foodics POS", "Salla", "MyFatoorah", "APIs", "E-commerce Systems"] },
    { title: { en: "Infrastructure", ar: "البنية التحتية" },
      items: ["AWS", "DNS", "Cloudflare", "Domain Management", "System Administration"] },
    { title: { en: "Development Knowledge", ar: "معرفة بالتطوير" },
      level: "working",
      items: ["React Native", "Python", "Mobile Application Support"
        // لإظهار Flutter و Dart أضفهما هنا: , "Flutter", "Dart"
      ] }
  ],

  /* ---------- المشاريع: انسخ كتلة واحدة وغيّرها لإضافة مشروع ---------- */
  projects: [
    {
      num: "01",
      title: { en: "Athena Flowers Digital Infrastructure", ar: "البنية الرقمية لـ Athena Flowers" },
      desc: {
        en: "Supported the technical infrastructure behind Athena Flowers' website, e-commerce platform, and mobile application.",
        ar: "دعم البنية التقنية التي يقوم عليها موقع Athena Flowers ومتجرها الإلكتروني وتطبيق الجوال."
      },
      points: {
        en: ["AWS infrastructure configuration and support.", "DNS and domain management.", "Cloudflare configuration.", "Mobile application updates and technical coordination with developers."],
        ar: ["إعداد ودعم بنية AWS.", "إدارة DNS والدومينات.", "إعداد Cloudflare.", "تحديثات تطبيق الجوال والتنسيق التقني مع المطورين."]
      },
      tags: ["AWS", "DNS", "Cloudflare", "Mobile Applications"],
      links: [
        // { label: { en: "Google Play", ar: "Google Play" }, url: "ضع الرابط هنا" },
        // { label: { en: "App Store",  ar: "App Store"  }, url: "ضع الرابط هنا" }
      ]
    },
    {
      num: "02",
      title: { en: "E-commerce & POS Integration", ar: "التجارة الإلكترونية وربط نقاط البيع" },
      desc: {
        en: "Worked on maintaining integrations between the company's online ordering platform, POS system, and payment services.",
        ar: "العمل على صيانة الربط بين منصة الطلبات الإلكترونية ونظام نقاط البيع وخدمات الدفع."
      },
      points: {
        en: ["Troubleshot Salla and Foodics POS integration issues.", "Investigated order synchronization problems.", "Supported MyFatoorah payment troubleshooting.", "Coordinated with developers to identify and resolve integration issues."],
        ar: ["حل مشكلات الربط بين Salla وFoodics POS.", "فحص مشكلات مزامنة الطلبات.", "دعم تتبّع مشكلات الدفع في MyFatoorah.", "التنسيق مع المطورين لتحديد مشكلات الربط وحلها."]
      },
      tags: ["Salla", "Foodics POS", "MyFatoorah", "APIs"],
      links: []
    },
    {
      num: "03",
      title: { en: "IT Operations & Business Systems", ar: "عمليات تقنية المعلومات وأنظمة الأعمال" },
      desc: {
        en: "Provided technical support and maintained business technology operations across two branches.",
        ar: "تقديم الدعم الفني وصيانة العمليات التقنية للأعمال في فرعين."
      },
      points: {
        en: ["Supported 16 employees across two branches.", "Troubleshot hardware, software, and network issues.", "Supported POS terminals, printers, and barcode scanners.", "Assisted with ERP and business application issues.", "Coordinated technical updates and application maintenance."],
        ar: ["دعم 16 موظفاً في فرعين.", "حل مشكلات الأجهزة والبرامج والشبكات.", "دعم أجهزة نقاط البيع والطابعات وقارئات الباركود.", "المساعدة في مشكلات ERP وتطبيقات الأعمال.", "التنسيق في التحديثات التقنية وصيانة التطبيقات."]
      },
      tags: ["Odoo", "Foodics POS", "Hardware", "Networking"],
      links: []
    }
    /* لإضافة مشروع جديد انسخ كتلة من الكتل فوق وغيّر محتواها (وأضف قبلها فاصلة).
       يمكنك إضافة image: "assets/img/اسم-الصورة.jpg" لعرض صورة للمشروع. */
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
          contact: "Contact", contactText: "Interested in working together or discussing an IT opportunity? Feel free to get in touch.",
          switch: "العربية", lang: "ar" },
    ar: { nav: ["نبذة", "الخبرات", "المهارات", "المشاريع", "الشهادات", "التواصل"],
          cta1: "شاهد المشاريع", cta2: "تواصل معي", about: "نبذة عني", experience: "الخبرات",
          skills: "المهارات", statusTitle: "الأنظمة التي أُبقيها شغّالة", projects: "المشاريع", noProjects: "ستظهر المشاريع هنا.",
          credentials: "الشهادات", education: "التعليم", languages: "اللغات",
          contact: "التواصل", contactText: "مهتم بالتعاون أو بمناقشة فرصة في مجال تقنية المعلومات؟ يسعدني تواصلك.",
          switch: "English", lang: "en" }
  }
};

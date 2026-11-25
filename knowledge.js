
const knowledge = [

    // ======================
    // Greetings
    // ======================

    {
        keywords: [
            "hi", "hello", "hey", "hiya", "howdy", "yo", "sup",
            "what's up", "whats up", "good morning", "good afternoon",
            "good evening", "good night", "greetings", "nice to meet you",
            "how are you", "how are u", "how's it going", "how is it going",
            "how are things", "how have you been",

            "مرحبا", "مرحبًا", "اهلا", "أهلاً", "اهلين", "أهلين",
            "هلا", "هلا والله", "هاي", "هيلو", "هلو", "سلام",
            "السلام", "السلام عليكم", "وعليكم السلام", "صباح الخير",
            "صباح النور", "صباح الفل", "صباح الورد", "مساء الخير",
            "مساء النور", "مساء الفل", "مساء الورد", "ازيك", "إزيك",
            "عامل ايه", "عامل إيه", "عامل اي", "عامل إزاي", "اخبارك",
            "أخبارك", "كيف حالك", "كيفك", "شلونك", "شخبارك",
            "وش أخبارك", "وش اخبارك", "وينك", "منور", "نورت",
            "يسعد صباحك", "يسعد مساك"
        ],

        answer_en: [
            "👋 Hello! How can I help you today?",
            "Hi! Welcome to PixelNest AI. 😊",
            "Welcome! Feel free to ask me anything.",
            "Hello there! What can I do for you?",
            "Hi! I'm here to help you.",
            "Nice to meet you! How can I assist you?",
            "Welcome aboard! Ask me anything about PixelNest.",
            "Hello! Hope you're having a great day. ☀️",
            "Hey! I'm ready whenever you are."
        ],

        answer_ar: [
            "👋 اهلاََ انا هنا لمساعدتك  ما هي المشكله؟",
            "اهلا انا جاهز للاجابه علي اي سؤال لديك",
            "مرحباً بك! أتمنى أن يكون يومك رائعاً. ☀️",
            "يسعدني التحدث معك، كيف أستطيع مساعدتك؟",
            "تشرفت بوجودك! 😊 ماذا تريد أن تعرف؟",
            "PixelNest اسألني أي شيء يخص ! Hi",
            "مرحباً! يسعدني وجودك 😊"
        ]
    },

    // ======================
    // Assistant Identity
    // ======================

    {
        keywords: [
            "what is your name", "what's your name", "whats your name",
            "who are you", "who r you", "your name", "name",
            "what should i call you", "introduce yourself",
            "tell me your name", "are you ai", "are you an ai",
            "what are you", "who made you", "who created you",
            "who built you",

            "اسمك", "ما اسمك", "ما هو اسمك", "ايه اسمك", "إيه اسمك",
            "اسمك ايه", "اسمك إيه", "من انت", "من أنت", "مين انت",
            "مين أنت", "انت مين", "أنت مين", "عرفني بنفسك",
            "عرف نفسك", "من تكون", "ما أنت", "انت ذكاء اصطناعي",
            "أنت ذكاء اصطناعي", "هل انت ذكاء اصطناعي",
            "هل أنت ذكاء اصطناعي", "هل انت روبوت", "هل أنت روبوت",
            "هل انت بوت", "هل أنت بوت", "من صنعك", "من عملك",
            "من برمجك", "مين صنعك", "مين برمجك"
        ],

        answer_en: [
            "My name is PixelNest AI. 😊",
            "I'm PixelNest AI, the official assistant for PixelNest.",
            "You can call me PixelNest AI.",
            "I'm PixelNest AI, here to help you with anything related to the website.",
            "I'm an AI assistant created for PixelNest."
        ],

        answer_ar: [
            "PixelNest AI اسمي . 😊",
            "PixelNest AI أنا ،PixelNest المساعد الذكي الرسمي لموقع",
            "يمكنك مناداتي PixelNest AIبـ ",
            "أنا مساعد ذكاء اصطناعي تم تطويره لمساعدة PixelNest AIمستخدمي",
            "أنا PixelNest AI، وجدت للإجابة على أسئلتك ومساعدتك."
        ]
    },

    // ======================
    // Website Information
    // ======================

    {
        keywords: [
            // ======================
            // English
            // ======================

            "website", "site", "web", "homepage", "home page",
            "about", "about website", "about site", "about this website",
            "about this site", "tell me about", "tell me about the website",
            "tell me about the site", "tell me about PixelNest",
            "what is this", "what is this website", "what is this site",
            "what does this website do", "what does this site do",
            "what is PixelNest", "what can this website do",
            "what can i do here", "what can i use this website for",
            "what is this platform", "platform", "purpose", "goal",
            "mission", "services", "features", "functions", "information",
            "website info", "website information", "details", "overview",
            "describe the website", "describe PixelNest",
            "explain the website", "explain PixelNest",
            "how does this website work", "how do i use this website",
            "how can i use this website", "what is available",
            "available features", "website features", "website services",
            "what do you offer", "what do you provide",
            "why should i use this website", "why PixelNest",
            "who is this website for", "who can use this website",
            "help me", "website help", "support", "guide", "tutorial",
            "how to use", "how to start", "getting started",
            "introduction", "learn about PixelNest",

            // ======================
            // العربية
            // ======================

            "الموقع", "الموقع ده", "الموقع دا", "هذا الموقع",
            "الموقع الإلكتروني", "عن الموقع", "عن هذا الموقع",
            "عن موقعكم", "عن PixelNest", "عن PixelNest",
            "ما هو الموقع", "ما هذا الموقع", "ما هو هذا الموقع",
            "ما هو موقعكم", "ما هو PixelNest", "ما هي PixelNest",
            "ايه الموقع", "إيه الموقع", "ايه ده", "إيه ده",
            "الموقع بيعمل ايه", "الموقع بيعمل إيه",
            "الموقع ده بيعمل ايه", "الموقع ده بيعمل إيه",
            "PixelNest", "PixelNest", "PixelNest", "PixelNest",
            "اشرح الموقع", "اشرحلي الموقع", "اشرح لي الموقع",
            "عرفني بالموقع", "عرفني على الموقع", "احكيلي عن الموقع",
            "احكي لي عن الموقع", "قولي عن الموقع", "قول لي عن الموقع",
            "ايه فكرة الموقع", "إيه فكرة الموقع", "هدف الموقع",
            "الغرض من الموقع", "فائدة الموقع", "الموقع فائدته ايه",
            "الموقع فائدته إيه", "استخدام الموقع", "استخدامات الموقع",
            "ازاي استخدم الموقع", "إزاي أستخدم الموقع",
            "كيف استخدم الموقع", "كيف أستخدم الموقع",
            "كيف يعمل الموقع", "طريقة استخدام الموقع",
            "كيفية الاستخدام", "كيفية استخدام الموقع", "كيفية البدء",
            "ابدأ ازاي", "ابدأ إزاي", "كيف أبدأ", "كيف ابدا",
            "ماذا يقدم الموقع", "ما الذي يقدمه الموقع", "الخدمات",
            "الخدمة", "خدمات الموقع", "مميزات الموقع", "مميزات",
            "المزايا", "الخصائص", "الوظائف", "المعلومات",
            "تفاصيل الموقع", "كلمني عن الموقع", "حدثني عن الموقع",
            "ساعدني في الموقع", "مساعدة", "الدعم", "الدعم الفني",
            "شرح", "شرح الموقع", "معلومات عن الموقع",
            "معلومات عن PixelNest", "ما الذي أستطيع فعله هنا",
            "ماذا يمكنني أن أفعل هنا", "ايه اللي اقدر اعمله هنا",
            "إيه اللي أقدر أعمله هنا", "ما الذي يمكنني فعله",
            "وظيفة الموقع", "الغرض من الموقع", "ليه استخدم الموقع",
            "لماذا استخدم الموقع", "ليه استخدم PixelNest",
            "لماذا استخدم PixelNest", "الموقع مناسب لمين",
            "الموقع لمين", "مين يقدر يستخدم الموقع",
            "من يمكنه استخدام الموقع", "هل الموقع مجاني",
            "هل استخدام الموقع مجاني", "هل يوجد رسوم",
            "هل احتاج حساب", "هل يجب ان اسجل", "هل يجب أن أسجل",
            "ازاي اسجل", "كيف اسجل", "كيفية التسجيل",
            "كيف أنشئ حساب", "انشاء حساب", "إنشاء حساب"
        ],

        answer_ar: [
            "يُعد PixelNest موقعًا مخصصًا لمنشئي المحتوى واليوتيوبرز، حيث يوفر آلاف الصور المجانية عالية الجودة، بما في ذلك الصور بدون خلفية، ولوجوهات منصات التواصل الاجتماعي، وصور الاستيكمان، وخلفيات هواتف سامسونج وآيفون، بالإضافة إلى العديد من الموارد الأخرى. يمكنك تحميل جميع الملفات مباشرةً دون الحاجة إلى إنشاء حساب أو تسجيل الدخول. كما يوفر الموقع أداة لتغيير أبعاد الصور إلى المقاسات الشائعة مثل ١٦:٩ و٩:١٦ و١:١ و٣:٤، إلى جانب العديد من الخدمات والأدوات المفيدة. وإذا أردت التواصل مع صاحب الموقع، فيمكنك ذلك من خلال رابط حساب إنستغرام الموجود في أسفل الصفحة. إذا كان لديك أي سؤال يتعلق بموقع PixelNest، فسأكون سعيدًا بمساعدتك."
        ],

        answer_en: [
            "PixelNest is a website specially designed for content creators and YouTubers. It offers thousands of high-quality free resources, including transparent PNG images, YouTube, Instagram, and other social media logos, Stickman images, and wallpapers for Samsung and iPhone devices. All resources can be downloaded instantly without creating an account or signing in. The website also includes an image resizing tool that allows you to convert images to popular formats such as 16:9, 9:16, 1:1, and 3:4. In addition, PixelNest provides many other useful tools and services to help content creators. If you need any assistance or would like to contact the website owner, you can do so through the Instagram link available at the bottom of the page. Thank you for your question, and feel free to ask me anything else about PixelNest or its features."
        ]
    }

];

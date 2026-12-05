export type QuizQuestion = { category:string; q:{ar:string;en:string}; options:{ar:string[];en:string[]}; correct:number; explanation:{ar:string;en:string} };
export const quizBank: QuizQuestion[] = [
  {
    "category": "science",
    "q": {
      "ar": "ما أكبر كوكب في المجموعة الشمسية؟",
      "en": "Which is the largest planet in our solar system?"
    },
    "options": {
      "ar": [
        "الأرض",
        "المشتري",
        "زحل",
        "المريخ"
      ],
      "en": [
        "Earth",
        "Jupiter",
        "Saturn",
        "Mars"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "المشتري هو الأكبر حجماً بين كواكب المجموعة الشمسية.",
      "en": "Jupiter is the largest planet in our solar system."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الغاز الذي تمتصه النباتات من الهواء؟",
      "en": "Which gas do plants absorb from the air?"
    },
    "options": {
      "ar": [
        "الأكسجين",
        "النيتروجين",
        "ثاني أكسيد الكربون",
        "الهيدروجين"
      ],
      "en": [
        "Oxygen",
        "Nitrogen",
        "Carbon dioxide",
        "Hydrogen"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تستخدم النباتات ثاني أكسيد الكربون في عملية البناء الضوئي.",
      "en": "Plants use carbon dioxide during photosynthesis."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "كم عدد عظام جسم الإنسان البالغ تقريباً؟",
      "en": "About how many bones are in an adult human body?"
    },
    "options": {
      "ar": [
        "106",
        "206",
        "306",
        "406"
      ],
      "en": [
        "106",
        "206",
        "306",
        "406"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يحتوي جسم الإنسان البالغ عادةً على 206 عظمات.",
      "en": "An adult human typically has 206 bones."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما أقرب نجم إلى الأرض؟",
      "en": "What is the closest star to Earth?"
    },
    "options": {
      "ar": [
        "الشمس",
        "الشعرى اليمانية",
        "النجم القطبي",
        "النسر الواقع"
      ],
      "en": [
        "The Sun",
        "Sirius",
        "Polaris",
        "Vega"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "الشمس هي أقرب نجم إلى كوكب الأرض.",
      "en": "The Sun is the closest star to Earth."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما وحدة قياس شدة التيار الكهربائي؟",
      "en": "What is the unit of electric current?"
    },
    "options": {
      "ar": [
        "الفولت",
        "الأوم",
        "الأمبير",
        "الواط"
      ],
      "en": [
        "Volt",
        "Ohm",
        "Ampere",
        "Watt"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يقاس التيار الكهربائي بوحدة الأمبير.",
      "en": "Electric current is measured in amperes."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة اليابان؟",
      "en": "What is the capital of Japan?"
    },
    "options": {
      "ar": [
        "كيوتو",
        "طوكيو",
        "أوساكا",
        "ناغويا"
      ],
      "en": [
        "Kyoto",
        "Tokyo",
        "Osaka",
        "Nagoya"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "طوكيو هي عاصمة اليابان وأكبر مدنها.",
      "en": "Tokyo is Japan's capital and largest city."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما أكبر محيط على الأرض؟",
      "en": "What is the largest ocean on Earth?"
    },
    "options": {
      "ar": [
        "الأطلسي",
        "الهندي",
        "المتجمد الشمالي",
        "الهادئ"
      ],
      "en": [
        "Atlantic",
        "Indian",
        "Arctic",
        "Pacific"
      ]
    },
    "correct": 3,
    "explanation": {
      "ar": "المحيط الهادئ هو الأكبر مساحةً.",
      "en": "The Pacific Ocean is the largest by area."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "في أي قارة تقع دولة البرازيل؟",
      "en": "On which continent is Brazil located?"
    },
    "options": {
      "ar": [
        "أفريقيا",
        "أمريكا الجنوبية",
        "آسيا",
        "أوروبا"
      ],
      "en": [
        "Africa",
        "South America",
        "Asia",
        "Europe"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع البرازيل في أمريكا الجنوبية.",
      "en": "Brazil is located in South America."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما العملة الرسمية في المملكة العربية السعودية؟",
      "en": "What is the official currency of Saudi Arabia?"
    },
    "options": {
      "ar": [
        "الدرهم",
        "الدينار",
        "الريال السعودي",
        "الجنيه"
      ],
      "en": [
        "Dirham",
        "Dinar",
        "Saudi riyal",
        "Pound"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "الريال السعودي هو العملة الرسمية للمملكة.",
      "en": "The Saudi riyal is the Kingdom's official currency."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما أعلى جبل في العالم فوق مستوى سطح البحر؟",
      "en": "What is the world's highest mountain above sea level?"
    },
    "options": {
      "ar": [
        "كي 2",
        "إيفرست",
        "كليمنجارو",
        "مون بلان"
      ],
      "en": [
        "K2",
        "Everest",
        "Kilimanjaro",
        "Mont Blanc"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "قمة إيفرست هي الأعلى فوق مستوى سطح البحر.",
      "en": "Mount Everest is the highest above sea level."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ماذا تعني الأحرف AI؟",
      "en": "What does AI stand for?"
    },
    "options": {
      "ar": [
        "التصميم الآلي",
        "الذكاء الاصطناعي",
        "واجهة التطبيقات",
        "الإنترنت المتقدم"
      ],
      "en": [
        "Automated Interface",
        "Artificial Intelligence",
        "App Integration",
        "Advanced Internet"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "AI اختصار لعبارة Artificial Intelligence.",
      "en": "AI stands for Artificial Intelligence."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي مما يلي يُستخدم لتخزين الملفات عبر الإنترنت؟",
      "en": "Which service is used to store files online?"
    },
    "options": {
      "ar": [
        "التخزين السحابي",
        "لوحة المفاتيح",
        "المعالج",
        "الشاشة"
      ],
      "en": [
        "Cloud storage",
        "Keyboard",
        "Processor",
        "Monitor"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "التخزين السحابي يتيح حفظ الملفات والوصول إليها عبر الإنترنت.",
      "en": "Cloud storage keeps files accessible over the internet."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة نظام GPS الأساسية؟",
      "en": "What is the primary purpose of GPS?"
    },
    "options": {
      "ar": [
        "تحرير الصور",
        "تحديد الموقع",
        "زيادة سرعة الإنترنت",
        "ضغط الملفات"
      ],
      "en": [
        "Photo editing",
        "Location positioning",
        "Boosting internet speed",
        "File compression"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يساعد GPS على تحديد المواقع والملاحة.",
      "en": "GPS helps determine location and navigate."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي كلمة مرور تُعد أقوى عادةً؟",
      "en": "Which password is generally stronger?"
    },
    "options": {
      "ar": [
        "12345678",
        "password",
        "M7!qR2#vL9",
        "تاريخ الميلاد"
      ],
      "en": [
        "12345678",
        "password",
        "M7!qR2#vL9",
        "Date of birth"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "كلمة المرور الطويلة والفريدة والمتنوعة أصعب في التخمين.",
      "en": "A long, unique password with varied characters is harder to guess."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما الاسم الشائع للشبكة العالمية للصفحات المترابطة؟",
      "en": "What is the common name for the global system of linked web pages?"
    },
    "options": {
      "ar": [
        "Bluetooth",
        "World Wide Web",
        "USB",
        "PDF"
      ],
      "en": [
        "Bluetooth",
        "World Wide Web",
        "USB",
        "PDF"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الشبكة العنكبوتية العالمية تُعرف اختصاراً بـ WWW.",
      "en": "The World Wide Web is commonly abbreviated as WWW."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أين بُنيت الأهرامات الشهيرة في الجيزة؟",
      "en": "Where were the famous Giza pyramids built?"
    },
    "options": {
      "ar": [
        "المغرب",
        "مصر",
        "العراق",
        "اليونان"
      ],
      "en": [
        "Morocco",
        "Egypt",
        "Iraq",
        "Greece"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع أهرامات الجيزة في مصر قرب القاهرة.",
      "en": "The Giza pyramids are in Egypt, near Cairo."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما الحضارة القديمة التي اشتهرت بالكتابة المسمارية؟",
      "en": "Which ancient civilization is known for cuneiform writing?"
    },
    "options": {
      "ar": [
        "السومرية",
        "الرومانية",
        "الإغريقية",
        "المايا"
      ],
      "en": [
        "Sumerian",
        "Roman",
        "Greek",
        "Maya"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "طوّر السومريون واحدة من أقدم نظم الكتابة المعروفة.",
      "en": "The Sumerians developed one of the earliest known writing systems."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي عام انتهت الحرب العالمية الثانية؟",
      "en": "In which year did World War II end?"
    },
    "options": {
      "ar": [
        "1918",
        "1939",
        "1945",
        "1955"
      ],
      "en": [
        "1918",
        "1939",
        "1945",
        "1955"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "انتهت الحرب العالمية الثانية عام 1945.",
      "en": "World War II ended in 1945."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما المدينة التي كانت مركزاً مهماً للحضارة الرومانية؟",
      "en": "Which city was a major center of Roman civilization?"
    },
    "options": {
      "ar": [
        "روما",
        "بكين",
        "مراكش",
        "دلهي"
      ],
      "en": [
        "Rome",
        "Beijing",
        "Marrakesh",
        "Delhi"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "كانت روما عاصمة الإمبراطورية الرومانية ومركزها.",
      "en": "Rome was the capital and center of the Roman Empire."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "على أي مادة كُتبت كثير من النصوص المصرية القديمة؟",
      "en": "On what material were many ancient Egyptian texts written?"
    },
    "options": {
      "ar": [
        "الحرير",
        "ورق البردي",
        "البلاستيك",
        "الألومنيوم"
      ],
      "en": [
        "Silk",
        "Papyrus",
        "Plastic",
        "Aluminum"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "استخدم المصريون القدماء ورق البردي للكتابة.",
      "en": "Ancient Egyptians used papyrus as a writing material."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم لاعباً من فريق واحد يكون داخل الملعب في كرة القدم؟",
      "en": "How many players from one team are on the field in football (soccer)?"
    },
    "options": {
      "ar": [
        "9",
        "10",
        "11",
        "12"
      ],
      "en": [
        "9",
        "10",
        "11",
        "12"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يتكون فريق كرة القدم من 11 لاعباً داخل الملعب.",
      "en": "A football team has 11 players on the field."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم حلقة يتكون منها شعار الألعاب الأولمبية؟",
      "en": "How many rings are in the Olympic symbol?"
    },
    "options": {
      "ar": [
        "4",
        "5",
        "6",
        "7"
      ],
      "en": [
        "4",
        "5",
        "6",
        "7"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يتكون الرمز الأولمبي من خمس حلقات مترابطة.",
      "en": "The Olympic symbol has five interlocking rings."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم الكرة الصفراء الصغيرة والمضرب؟",
      "en": "In which sport is a small yellow ball hit with a racket?"
    },
    "options": {
      "ar": [
        "التنس",
        "السباحة",
        "الملاكمة",
        "الجمباز"
      ],
      "en": [
        "Tennis",
        "Swimming",
        "Boxing",
        "Gymnastics"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "التنس رياضة تُلعب بمضرب وكرة صغيرة.",
      "en": "Tennis is played with a racket and a small ball."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم نقطة تُحتسب للتسديدة من خارج قوس الثلاث نقاط في كرة السلة؟",
      "en": "How many points is a shot worth from beyond the three-point line in basketball?"
    },
    "options": {
      "ar": [
        "1",
        "2",
        "3",
        "4"
      ],
      "en": [
        "1",
        "2",
        "3",
        "4"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تُحتسب ثلاث نقاط للتسديدة الناجحة من خارج القوس.",
      "en": "A successful shot from beyond the arc is worth three points."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما العنصر الكيميائي الذي رمزه O؟",
      "en": "Which chemical element has the symbol O?"
    },
    "options": {
      "ar": [
        "الذهب",
        "الأكسجين",
        "الحديد",
        "الكربون"
      ],
      "en": [
        "Gold",
        "Oxygen",
        "Iron",
        "Carbon"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "رمز O يعبّر عن الأكسجين.",
      "en": "O is the symbol for oxygen."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الجزء المسؤول عن ضخ الدم في جسم الإنسان؟",
      "en": "Which organ pumps blood through the human body?"
    },
    "options": {
      "ar": [
        "الرئتان",
        "الكبد",
        "القلب",
        "الكليتان"
      ],
      "en": [
        "Lungs",
        "Liver",
        "Heart",
        "Kidneys"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "القلب يضخ الدم عبر الأوعية الدموية.",
      "en": "The heart pumps blood through blood vessels."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم تحول الماء من سائل إلى غاز؟",
      "en": "What is the change from liquid water to gas called?"
    },
    "options": {
      "ar": [
        "التجمد",
        "التبخر",
        "التكاثف",
        "الانصهار"
      ],
      "en": [
        "Freezing",
        "Evaporation",
        "Condensation",
        "Melting"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "التبخر يحول السائل إلى بخار.",
      "en": "Evaporation changes a liquid into vapor."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي كوكب يشتهر بحلقاته الواضحة؟",
      "en": "Which planet is famous for its prominent rings?"
    },
    "options": {
      "ar": [
        "عطارد",
        "الزهرة",
        "زحل",
        "الأرض"
      ],
      "en": [
        "Mercury",
        "Venus",
        "Saturn",
        "Earth"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "زحل محاط بنظام حلقات واسع.",
      "en": "Saturn is surrounded by an extensive ring system."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما أقسى مادة طبيعية معروفة؟",
      "en": "What is the hardest naturally occurring material?"
    },
    "options": {
      "ar": [
        "الكوارتز",
        "الألماس",
        "الحديد",
        "الجرانيت"
      ],
      "en": [
        "Quartz",
        "Diamond",
        "Iron",
        "Granite"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الألماس هو الأقسى على مقياس موهس.",
      "en": "Diamond is the hardest on the Mohs scale."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم العملية التي تصنع بها النباتات غذاءها باستخدام الضوء؟",
      "en": "What process lets plants make food using light?"
    },
    "options": {
      "ar": [
        "التنفس",
        "التخمّر",
        "البناء الضوئي",
        "الهضم"
      ],
      "en": [
        "Respiration",
        "Fermentation",
        "Photosynthesis",
        "Digestion"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "البناء الضوئي يحول الطاقة الضوئية إلى طاقة كيميائية.",
      "en": "Photosynthesis converts light energy into chemical energy."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الغاز الأكثر وفرة في الغلاف الجوي للأرض؟",
      "en": "Which gas is most abundant in Earth's atmosphere?"
    },
    "options": {
      "ar": [
        "الأكسجين",
        "النيتروجين",
        "ثاني أكسيد الكربون",
        "الأرجون"
      ],
      "en": [
        "Oxygen",
        "Nitrogen",
        "Carbon dioxide",
        "Argon"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يشكل النيتروجين نحو 78 بالمئة من الهواء الجاف.",
      "en": "Nitrogen makes up about 78 percent of dry air."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما وحدة قياس القوة في النظام الدولي؟",
      "en": "What is the SI unit of force?"
    },
    "options": {
      "ar": [
        "الجول",
        "النيوتن",
        "الباسكال",
        "الفولت"
      ],
      "en": [
        "Joule",
        "Newton",
        "Pascal",
        "Volt"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقاس القوة بالنيوتن.",
      "en": "Force is measured in newtons."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي جزء من الخلية يحتوي عادةً على المادة الوراثية؟",
      "en": "Which part of a cell usually contains genetic material?"
    },
    "options": {
      "ar": [
        "النواة",
        "الغشاء",
        "الجدار الخلوي",
        "الفجوة"
      ],
      "en": [
        "Nucleus",
        "Membrane",
        "Cell wall",
        "Vacuole"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "توجد معظم المادة الوراثية في نواة الخلية حقيقية النواة.",
      "en": "Most genetic material in a eukaryotic cell is in its nucleus."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما أقرب طبقات الغلاف الجوي إلى سطح الأرض؟",
      "en": "Which atmospheric layer is closest to Earth's surface?"
    },
    "options": {
      "ar": [
        "الستراتوسفير",
        "الميزوسفير",
        "التروبوسفير",
        "الثرموسفير"
      ],
      "en": [
        "Stratosphere",
        "Mesosphere",
        "Troposphere",
        "Thermosphere"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "التروبوسفير هي الطبقة السفلى التي نعيش فيها.",
      "en": "The troposphere is the lowest layer where we live."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة كندا؟",
      "en": "What is the capital of Canada?"
    },
    "options": {
      "ar": [
        "تورونتو",
        "أوتاوا",
        "فانكوفر",
        "مونتريال"
      ],
      "en": [
        "Toronto",
        "Ottawa",
        "Vancouver",
        "Montreal"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أوتاوا هي العاصمة الاتحادية لكندا.",
      "en": "Ottawa is Canada's federal capital."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي نهر يمر بمدينة بغداد؟",
      "en": "Which river flows through Baghdad?"
    },
    "options": {
      "ar": [
        "النيل",
        "الفرات",
        "دجلة",
        "الأردن"
      ],
      "en": [
        "Nile",
        "Euphrates",
        "Tigris",
        "Jordan"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تقع بغداد على ضفتي نهر دجلة.",
      "en": "Baghdad lies on the banks of the Tigris."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما أكبر دولة في العالم من حيث المساحة؟",
      "en": "What is the world's largest country by area?"
    },
    "options": {
      "ar": [
        "كندا",
        "الصين",
        "روسيا",
        "الولايات المتحدة"
      ],
      "en": [
        "Canada",
        "China",
        "Russia",
        "United States"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "روسيا هي الأكبر مساحةً بين دول العالم.",
      "en": "Russia is the largest country by area."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "في أي قارة تقع صحراء أتاكاما؟",
      "en": "On which continent is the Atacama Desert?"
    },
    "options": {
      "ar": [
        "أفريقيا",
        "أمريكا الجنوبية",
        "آسيا",
        "أستراليا"
      ],
      "en": [
        "Africa",
        "South America",
        "Asia",
        "Australia"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع صحراء أتاكاما في تشيلي بأمريكا الجنوبية.",
      "en": "The Atacama Desert is in Chile, South America."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما المضيق الذي يفصل بين آسيا وأمريكا الشمالية؟",
      "en": "Which strait separates Asia from North America?"
    },
    "options": {
      "ar": [
        "جبل طارق",
        "بيرينغ",
        "هرمز",
        "ملقا"
      ],
      "en": [
        "Gibraltar",
        "Bering",
        "Hormuz",
        "Malacca"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يفصل مضيق بيرينغ بين روسيا وألاسكا.",
      "en": "The Bering Strait separates Russia and Alaska."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة أستراليا؟",
      "en": "What is the capital of Australia?"
    },
    "options": {
      "ar": [
        "سيدني",
        "ملبورن",
        "كانبيرا",
        "بيرث"
      ],
      "en": [
        "Sydney",
        "Melbourne",
        "Canberra",
        "Perth"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "كانبيرا هي العاصمة وليست سيدني.",
      "en": "Canberra is the capital, not Sydney."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي دولة تُعرف بأرض الشمس المشرقة؟",
      "en": "Which country is known as the Land of the Rising Sun?"
    },
    "options": {
      "ar": [
        "الصين",
        "اليابان",
        "تايلاند",
        "كوريا الجنوبية"
      ],
      "en": [
        "China",
        "Japan",
        "Thailand",
        "South Korea"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "هذا اللقب يُستخدم لليابان.",
      "en": "This nickname is used for Japan."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما أعلى شلالات العالم؟",
      "en": "What are the world's tallest waterfalls?"
    },
    "options": {
      "ar": [
        "نياجارا",
        "فيكتوريا",
        "آنجل",
        "إيغوازو"
      ],
      "en": [
        "Niagara",
        "Victoria",
        "Angel",
        "Iguazu"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "شلالات آنجل في فنزويلا هي الأعلى.",
      "en": "Angel Falls in Venezuela are the tallest."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي بحر يقع بين السعودية والسودان؟",
      "en": "Which sea lies between Saudi Arabia and Sudan?"
    },
    "options": {
      "ar": [
        "بحر العرب",
        "البحر الأحمر",
        "بحر قزوين",
        "البحر الأسود"
      ],
      "en": [
        "Arabian Sea",
        "Red Sea",
        "Caspian Sea",
        "Black Sea"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يفصل البحر الأحمر شبه الجزيرة العربية عن شمال شرق أفريقيا.",
      "en": "The Red Sea separates the Arabian Peninsula from northeast Africa."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة المغرب؟",
      "en": "What is the capital of Morocco?"
    },
    "options": {
      "ar": [
        "الدار البيضاء",
        "مراكش",
        "الرباط",
        "فاس"
      ],
      "en": [
        "Casablanca",
        "Marrakesh",
        "Rabat",
        "Fez"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "الرباط هي العاصمة الإدارية للمغرب.",
      "en": "Rabat is Morocco's administrative capital."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما الشركة التي طورت نظام تشغيل أندرويد أساساً؟",
      "en": "Which company originally developed the Android operating system?"
    },
    "options": {
      "ar": [
        "نوكيا",
        "Android Inc. ثم Google",
        "IBM",
        "مايكروسوفت"
      ],
      "en": [
        "Nokia",
        "Android Inc., later Google",
        "IBM",
        "Microsoft"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "استحوذت Google على Android Inc. عام 2005.",
      "en": "Google acquired Android Inc. in 2005."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة ذاكرة RAM في الحاسوب؟",
      "en": "What is the function of RAM in a computer?"
    },
    "options": {
      "ar": [
        "التخزين الدائم",
        "حفظ البيانات المؤقتة أثناء التشغيل",
        "عرض الصور",
        "توصيل الإنترنت"
      ],
      "en": [
        "Permanent storage",
        "Temporary working data",
        "Displaying images",
        "Connecting to the internet"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تحتفظ RAM بالبيانات التي يحتاجها الجهاز بسرعة أثناء العمل.",
      "en": "RAM holds data the computer needs quickly while running."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي بروتوكول يُستخدم عادةً لتصفح مواقع الويب الآمنة؟",
      "en": "Which protocol is commonly used for secure website browsing?"
    },
    "options": {
      "ar": [
        "FTP",
        "HTTP فقط",
        "HTTPS",
        "SMTP"
      ],
      "en": [
        "FTP",
        "HTTP only",
        "HTTPS",
        "SMTP"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "HTTPS يضيف تشفير TLS لاتصال الويب.",
      "en": "HTTPS adds TLS encryption to web connections."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالتصيد الإلكتروني؟",
      "en": "What is phishing?"
    },
    "options": {
      "ar": [
        "ضغط الملفات",
        "خداع المستخدم لسرقة بياناته",
        "تحديث النظام",
        "نسخ احتياطي"
      ],
      "en": [
        "File compression",
        "Tricking users into revealing information",
        "System update",
        "Backup"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "التصيد يحاول الحصول على كلمات المرور أو البيانات الحساسة بالخداع.",
      "en": "Phishing tricks people into revealing passwords or sensitive data."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي امتداد يرتبط غالباً بملفات الصور بصيغة مضغوطة؟",
      "en": "Which extension is commonly associated with compressed image files?"
    },
    "options": {
      "ar": [
        ".jpg",
        ".exe",
        ".mp3",
        ".txt"
      ],
      "en": [
        ".jpg",
        ".exe",
        ".mp3",
        ".txt"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "JPEG صيغة شائعة لضغط الصور الفوتوغرافية.",
      "en": "JPEG is a common format for compressing photographs."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما الاسم الشائع للرمز الذي يقرأه الهاتف بالكاميرا لفتح رابط؟",
      "en": "What is the common name for a code scanned by a phone camera to open a link?"
    },
    "options": {
      "ar": [
        "باركود QR",
        "ملف ZIP",
        "عنوان IP",
        "ملف BIOS"
      ],
      "en": [
        "QR code",
        "ZIP file",
        "IP address",
        "BIOS file"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "رمز QR يخزن بيانات يمكن قراءتها بالكاميرا.",
      "en": "A QR code stores data readable by a camera."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة محرك البحث؟",
      "en": "What is the purpose of a search engine?"
    },
    "options": {
      "ar": [
        "إصلاح الشاشة",
        "العثور على معلومات الويب",
        "زيادة سعة RAM",
        "شحن البطارية"
      ],
      "en": [
        "Repairing a screen",
        "Finding information on the web",
        "Increasing RAM",
        "Charging the battery"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "محركات البحث تفهرس صفحات الويب وتساعد في العثور عليها.",
      "en": "Search engines index web pages and help users find them."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي تقنية تتيح اتصالاً لاسلكياً قصير المدى بين الأجهزة؟",
      "en": "Which technology enables short-range wireless connections between devices?"
    },
    "options": {
      "ar": [
        "Bluetooth",
        "HDMI",
        "Ethernet",
        "VGA"
      ],
      "en": [
        "Bluetooth",
        "HDMI",
        "Ethernet",
        "VGA"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "Bluetooth مصمم للاتصالات اللاسلكية قصيرة المدى.",
      "en": "Bluetooth is designed for short-range wireless communication."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ماذا يعني الاختصار URL؟",
      "en": "What does URL stand for?"
    },
    "options": {
      "ar": [
        "Uniform Resource Locator",
        "Universal Radio Link",
        "User Record List",
        "Unified Router Language"
      ],
      "en": [
        "Uniform Resource Locator",
        "Universal Radio Link",
        "User Record List",
        "Unified Router Language"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "URL هو عنوان مورد على الإنترنت.",
      "en": "A URL is the address of a resource on the internet."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالمصادقة الثنائية؟",
      "en": "What is two-factor authentication?"
    },
    "options": {
      "ar": [
        "استخدام كلمتي مرور متطابقتين",
        "التحقق باستخدام عاملين مختلفين",
        "تسجيل الخروج مرتين",
        "تشفير الصور"
      ],
      "en": [
        "Using two identical passwords",
        "Verifying identity with two different factors",
        "Logging out twice",
        "Encrypting images"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تضيف المصادقة الثنائية خطوة تحقق ثانية إلى كلمة المرور.",
      "en": "Two-factor authentication adds a second verification step beyond a password."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي حضارة بنت مدينة ماتشو بيتشو؟",
      "en": "Which civilization built the city of Machu Picchu?"
    },
    "options": {
      "ar": [
        "المايا",
        "الإنكا",
        "الرومان",
        "الفينيقيون"
      ],
      "en": [
        "Maya",
        "Inca",
        "Romans",
        "Phoenicians"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "بنى الإنكا ماتشو بيتشو في جبال الأنديز.",
      "en": "The Inca built Machu Picchu in the Andes."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من ارتبط اسمه باختراع الطباعة بالحروف المتحركة في أوروبا؟",
      "en": "Who is associated with movable-type printing in Europe?"
    },
    "options": {
      "ar": [
        "يوهان غوتنبرغ",
        "ليوناردو دافنشي",
        "غاليلو",
        "إسحاق نيوتن"
      ],
      "en": [
        "Johannes Gutenberg",
        "Leonardo da Vinci",
        "Galileo",
        "Isaac Newton"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "أسهم غوتنبرغ في نشر الطباعة بالحروف المعدنية المتحركة في أوروبا.",
      "en": "Gutenberg helped popularize movable metal-type printing in Europe."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي دولة بدأت الألعاب الأولمبية القديمة؟",
      "en": "In which country did the ancient Olympic Games begin?"
    },
    "options": {
      "ar": [
        "مصر",
        "اليونان",
        "إيطاليا",
        "تركيا"
      ],
      "en": [
        "Egypt",
        "Greece",
        "Italy",
        "Turkey"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أقيمت الألعاب الأولمبية القديمة في أولمبيا باليونان.",
      "en": "The ancient Olympic Games were held at Olympia in Greece."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم السفينة التي حملت الحجاج الإنجليز إلى أمريكا عام 1620؟",
      "en": "What was the ship that carried English Pilgrims to America in 1620?"
    },
    "options": {
      "ar": [
        "سانتا ماريا",
        "ماي فلاور",
        "إنديفور",
        "فيكتوريا"
      ],
      "en": [
        "Santa Maria",
        "Mayflower",
        "Endeavour",
        "Victoria"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "وصل ركاب ماي فلاور إلى أمريكا الشمالية عام 1620.",
      "en": "The Mayflower's passengers reached North America in 1620."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي جدار تاريخي قُسّم به جزء من برلين خلال الحرب الباردة؟",
      "en": "Which historic wall divided part of Berlin during the Cold War?"
    },
    "options": {
      "ar": [
        "سور الصين",
        "جدار برلين",
        "جدار هادريان",
        "الجدار الغربي"
      ],
      "en": [
        "Great Wall",
        "Berlin Wall",
        "Hadrian's Wall",
        "Western Wall"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كان جدار برلين رمزاً لانقسام المدينة وأوروبا.",
      "en": "The Berlin Wall symbolized the division of the city and Europe."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من كان أول إمبراطور روماني؟",
      "en": "Who was the first Roman emperor?"
    },
    "options": {
      "ar": [
        "يوليوس قيصر",
        "أغسطس",
        "نيرون",
        "قسطنطين"
      ],
      "en": [
        "Julius Caesar",
        "Augustus",
        "Nero",
        "Constantine"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "حكم أغسطس بوصفه أول إمبراطور روماني.",
      "en": "Augustus ruled as the first Roman emperor."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم الطريق التجاري القديم الذي ربط الصين بمناطق غرب آسيا وأوروبا؟",
      "en": "What was the ancient trade network linking China with western Asia and Europe called?"
    },
    "options": {
      "ar": [
        "طريق البخور",
        "طريق الحرير",
        "طريق الذهب",
        "طريق التوابل فقط"
      ],
      "en": [
        "Incense Route",
        "Silk Road",
        "Gold Road",
        "Spice Route only"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كان طريق الحرير شبكة طرق تجارية برية وبحرية.",
      "en": "The Silk Road was a network of overland and maritime trade routes."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي عام سقط جدار برلين؟",
      "en": "In what year did the Berlin Wall fall?"
    },
    "options": {
      "ar": [
        "1975",
        "1989",
        "1991",
        "2001"
      ],
      "en": [
        "1975",
        "1989",
        "1991",
        "2001"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "سقط جدار برلين عام 1989.",
      "en": "The Berlin Wall fell in 1989."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي ملكة مصرية قديمة ارتبطت بعلاقتها بيوليوس قيصر ومارك أنطوني؟",
      "en": "Which ancient Egyptian queen was associated with Julius Caesar and Mark Antony?"
    },
    "options": {
      "ar": [
        "حتشبسوت",
        "نفرتيتي",
        "كليوباترا السابعة",
        "تي"
      ],
      "en": [
        "Hatshepsut",
        "Nefertiti",
        "Cleopatra VII",
        "Tiye"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "كليوباترا السابعة كانت آخر حكام الأسرة البطلمية.",
      "en": "Cleopatra VII was the last ruler of the Ptolemaic dynasty."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما الحضارة التي شيدت مدينة البتراء؟",
      "en": "Which civilization built the city of Petra?"
    },
    "options": {
      "ar": [
        "النبطية",
        "الأكدية",
        "الآشورية",
        "البيزنطية"
      ],
      "en": [
        "Nabataean",
        "Akkadian",
        "Assyrian",
        "Byzantine"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "ازدهرت البتراء بوصفها مركزاً نبطياً في الأردن.",
      "en": "Petra flourished as a Nabataean center in Jordan."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد لاعبي فريق كرة السلة داخل الملعب؟",
      "en": "How many players from one basketball team are on court?"
    },
    "options": {
      "ar": [
        "4",
        "5",
        "6",
        "7"
      ],
      "en": [
        "4",
        "5",
        "6",
        "7"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يلعب خمسة لاعبين من كل فريق داخل الملعب.",
      "en": "Five players from each team are on the court."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم الريشة؟",
      "en": "In which sport is a shuttlecock used?"
    },
    "options": {
      "ar": [
        "التنس",
        "الريشة الطائرة",
        "الاسكواش",
        "كرة الطاولة"
      ],
      "en": [
        "Tennis",
        "Badminton",
        "Squash",
        "Table tennis"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تُستخدم الريشة في لعبة الريشة الطائرة.",
      "en": "A shuttlecock is used in badminton."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم مدة مباراة كرة القدم العادية دون الوقت بدل الضائع؟",
      "en": "How long is a standard football match, excluding stoppage time?"
    },
    "options": {
      "ar": [
        "60 دقيقة",
        "80 دقيقة",
        "90 دقيقة",
        "100 دقيقة"
      ],
      "en": [
        "60 minutes",
        "80 minutes",
        "90 minutes",
        "100 minutes"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تتكون المباراة عادةً من شوطين مدة كل منهما 45 دقيقة.",
      "en": "A match normally has two 45-minute halves."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما الدولة التي فازت بأول كأس عالم لكرة القدم عام 1930؟",
      "en": "Which country won the first FIFA World Cup in 1930?"
    },
    "options": {
      "ar": [
        "البرازيل",
        "إيطاليا",
        "الأوروغواي",
        "الأرجنتين"
      ],
      "en": [
        "Brazil",
        "Italy",
        "Uruguay",
        "Argentina"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "فازت الأوروغواي بالنسخة الأولى التي استضافتها.",
      "en": "Uruguay won the inaugural tournament, which it hosted."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في التنس، ماذا تعني نتيجة 40-40؟",
      "en": "In tennis, what does a score of 40–40 mean?"
    },
    "options": {
      "ar": [
        "مباراة انتهت",
        "تعادل Deuce",
        "نقطة حاسمة",
        "استراحة"
      ],
      "en": [
        "Match over",
        "Deuce",
        "Match point",
        "Break"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تسمى حالة التعادل عند 40-40 بـ Deuce.",
      "en": "A 40–40 tie is called deuce."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "أي رياضة يُعرف فيها مصطلح ضربة الإرسال الساحقة Ace؟",
      "en": "In which sport is a winning serve called an ace?"
    },
    "options": {
      "ar": [
        "التنس",
        "كرة القدم",
        "الجولف",
        "الكريكيت"
      ],
      "en": [
        "Tennis",
        "Football",
        "Golf",
        "Cricket"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "الـ Ace إرسال لا يتمكن المنافس من إرجاعه.",
      "en": "An ace is a serve the opponent cannot return."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم حفرة قياسية في جولة الجولف الكاملة؟",
      "en": "How many holes are in a standard full round of golf?"
    },
    "options": {
      "ar": [
        "9",
        "12",
        "18",
        "21"
      ],
      "en": [
        "9",
        "12",
        "18",
        "21"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "الجولة القياسية في الجولف تتكون من 18 حفرة.",
      "en": "A standard round of golf consists of 18 holes."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما لون القميص الذي يرتديه متصدر التصنيف العام في طواف فرنسا؟",
      "en": "What color jersey does the overall leader wear in the Tour de France?"
    },
    "options": {
      "ar": [
        "الأخضر",
        "الأصفر",
        "الأبيض",
        "الأحمر"
      ],
      "en": [
        "Green",
        "Yellow",
        "White",
        "Red"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "القميص الأصفر يميز متصدر الترتيب العام.",
      "en": "The yellow jersey identifies the overall race leader."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم أداة تُسمى المضرب الخشبي أو Bat؟",
      "en": "In which sport is an implement called a bat used?"
    },
    "options": {
      "ar": [
        "البيسبول",
        "السباحة",
        "المصارعة",
        "كرة اليد"
      ],
      "en": [
        "Baseball",
        "Swimming",
        "Wrestling",
        "Handball"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يستخدم اللاعبون المضرب لضرب الكرة في البيسبول.",
      "en": "Players use a bat to hit the ball in baseball."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما وحدة قياس شدة التيار الكهربائي؟",
      "en": "What is the SI unit of electric current?"
    },
    "options": {
      "ar": [
        "الأوم",
        "الأمبير",
        "الفولت",
        "الواط"
      ],
      "en": [
        "Ohm",
        "Ampere",
        "Volt",
        "Watt"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقاس شدة التيار الكهربائي بالأمبير.",
      "en": "Electric current is measured in amperes."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم أقرب نجم إلى الأرض بعد الشمس؟",
      "en": "What is the nearest star to Earth after the Sun?"
    },
    "options": {
      "ar": [
        "الشعرى اليمانية",
        "بروكسيما قنطورس",
        "النسر الواقع",
        "منكب الجوزاء"
      ],
      "en": [
        "Sirius",
        "Proxima Centauri",
        "Vega",
        "Betelgeuse"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "بروكسيما قنطورس أقرب نجم معروف بعد الشمس.",
      "en": "Proxima Centauri is the nearest known star after the Sun."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي فيتامين ينتجه الجلد عند تعرضه لأشعة الشمس؟",
      "en": "Which vitamin can the skin produce through sunlight exposure?"
    },
    "options": {
      "ar": [
        "فيتامين A",
        "فيتامين B12",
        "فيتامين C",
        "فيتامين D"
      ],
      "en": [
        "Vitamin A",
        "Vitamin B12",
        "Vitamin C",
        "Vitamin D"
      ]
    },
    "correct": 3,
    "explanation": {
      "ar": "يساعد التعرض للأشعة فوق البنفسجية B على تصنيع فيتامين D.",
      "en": "UVB exposure helps the skin synthesize vitamin D."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما المعدن السائل في درجة حرارة الغرفة؟",
      "en": "Which metal is liquid at room temperature?"
    },
    "options": {
      "ar": [
        "النحاس",
        "الزئبق",
        "الألومنيوم",
        "الفضة"
      ],
      "en": [
        "Copper",
        "Mercury",
        "Aluminum",
        "Silver"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الزئبق معدن سائل في الظروف المعتادة لدرجة حرارة الغرفة.",
      "en": "Mercury is liquid under ordinary room-temperature conditions."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم مركز الذرة؟",
      "en": "What is the center of an atom called?"
    },
    "options": {
      "ar": [
        "الإلكترون",
        "النواة",
        "الغلاف",
        "الجزيء"
      ],
      "en": [
        "Electron",
        "Nucleus",
        "Shell",
        "Molecule"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تتركز البروتونات والنيوترونات في نواة الذرة.",
      "en": "Protons and neutrons are concentrated in the atomic nucleus."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي عضو في جسم الإنسان ينتج الإنسولين؟",
      "en": "Which human organ produces insulin?"
    },
    "options": {
      "ar": [
        "المعدة",
        "البنكرياس",
        "الطحال",
        "الرئة"
      ],
      "en": [
        "Stomach",
        "Pancreas",
        "Spleen",
        "Lung"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تنتج خلايا بيتا في البنكرياس هرمون الإنسولين.",
      "en": "Beta cells in the pancreas produce insulin."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما سرعة الضوء التقريبية في الفراغ؟",
      "en": "What is the approximate speed of light in a vacuum?"
    },
    "options": {
      "ar": [
        "30 ألف كم/ث",
        "300 ألف كم/ث",
        "3 ملايين كم/ث",
        "150 ألف كم/ث"
      ],
      "en": [
        "30,000 km/s",
        "300,000 km/s",
        "3 million km/s",
        "150,000 km/s"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "سرعة الضوء تقارب 299,792 كيلومتراً في الثانية.",
      "en": "The speed of light is about 299,792 kilometers per second."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم تحول الغاز إلى سائل؟",
      "en": "What is the change from gas to liquid called?"
    },
    "options": {
      "ar": [
        "التكاثف",
        "التسامي",
        "التبخر",
        "الانصهار"
      ],
      "en": [
        "Condensation",
        "Sublimation",
        "Evaporation",
        "Melting"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "التكاثف هو تحول بخار أو غاز إلى سائل.",
      "en": "Condensation changes a vapor or gas into a liquid."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي كوكب هو الأكبر في المجموعة الشمسية؟",
      "en": "Which is the largest planet in the Solar System?"
    },
    "options": {
      "ar": [
        "زحل",
        "الأرض",
        "المشتري",
        "نبتون"
      ],
      "en": [
        "Saturn",
        "Earth",
        "Jupiter",
        "Neptune"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "المشتري أكبر كواكب المجموعة الشمسية.",
      "en": "Jupiter is the largest planet in the Solar System."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم العلم الذي يدرس الزلازل؟",
      "en": "What is the science of earthquakes called?"
    },
    "options": {
      "ar": [
        "الأرصاد",
        "علم الزلازل",
        "علم المحيطات",
        "الفلك"
      ],
      "en": [
        "Meteorology",
        "Seismology",
        "Oceanography",
        "Astronomy"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "علم الزلازل يدرس الهزات الأرضية وموجاتها.",
      "en": "Seismology studies earthquakes and their waves."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "في أي قارة تقع دولة سورينام؟",
      "en": "On which continent is Suriname?"
    },
    "options": {
      "ar": [
        "أفريقيا",
        "أمريكا الجنوبية",
        "أوروبا",
        "آسيا"
      ],
      "en": [
        "Africa",
        "South America",
        "Europe",
        "Asia"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع سورينام على الساحل الشمالي لأمريكا الجنوبية.",
      "en": "Suriname lies on the northern coast of South America."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة النرويج؟",
      "en": "What is the capital of Norway?"
    },
    "options": {
      "ar": [
        "ستوكهولم",
        "أوسلو",
        "هلسنكي",
        "كوبنهاغن"
      ],
      "en": [
        "Stockholm",
        "Oslo",
        "Helsinki",
        "Copenhagen"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أوسلو هي عاصمة النرويج.",
      "en": "Oslo is the capital of Norway."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي نهر يمر عبر القاهرة؟",
      "en": "Which river flows through Cairo?"
    },
    "options": {
      "ar": [
        "الكونغو",
        "النيل",
        "السنغال",
        "النيجر"
      ],
      "en": [
        "Congo",
        "Nile",
        "Senegal",
        "Niger"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع القاهرة على نهر النيل.",
      "en": "Cairo is situated on the Nile."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما الدولة التي تضم مدينة إسطنبول؟",
      "en": "Which country is home to the city of Istanbul?"
    },
    "options": {
      "ar": [
        "اليونان",
        "تركيا",
        "بلغاريا",
        "قبرص"
      ],
      "en": [
        "Greece",
        "Turkey",
        "Bulgaria",
        "Cyprus"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع إسطنبول في تركيا على جانبي البوسفور.",
      "en": "Istanbul is in Turkey, on both sides of the Bosporus."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما أعلى قمة جبلية في أفريقيا؟",
      "en": "What is the highest mountain peak in Africa?"
    },
    "options": {
      "ar": [
        "جبل كينيا",
        "كليمنجارو",
        "أطلس",
        "رأس الرجاء الصالح"
      ],
      "en": [
        "Mount Kenya",
        "Kilimanjaro",
        "Atlas",
        "Cape of Good Hope"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "قمة أوهورو في جبل كليمنجارو هي الأعلى في أفريقيا.",
      "en": "Uhuru Peak on Kilimanjaro is Africa's highest."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي دولة أوروبية تشتهر بقنوات مدينة أمستردام؟",
      "en": "Which European country is known for Amsterdam's canals?"
    },
    "options": {
      "ar": [
        "بلجيكا",
        "هولندا",
        "سويسرا",
        "النمسا"
      ],
      "en": [
        "Belgium",
        "Netherlands",
        "Switzerland",
        "Austria"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أمستردام هي عاصمة هولندا.",
      "en": "Amsterdam is the capital of the Netherlands."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة الأرجنتين؟",
      "en": "What is the capital of Argentina?"
    },
    "options": {
      "ar": [
        "ليما",
        "سانتياغو",
        "بوينس آيرس",
        "مونتفيديو"
      ],
      "en": [
        "Lima",
        "Santiago",
        "Buenos Aires",
        "Montevideo"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "بوينس آيرس هي عاصمة الأرجنتين.",
      "en": "Buenos Aires is Argentina's capital."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي جزيرة تُعد أكبر جزيرة في العالم؟",
      "en": "Which is the world's largest island?"
    },
    "options": {
      "ar": [
        "مدغشقر",
        "غرينلاند",
        "بورنيو",
        "سومطرة"
      ],
      "en": [
        "Madagascar",
        "Greenland",
        "Borneo",
        "Sumatra"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تُعد غرينلاند أكبر جزيرة، مع استثناء القارات.",
      "en": "Greenland is the largest island, excluding continents."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما الشركة المطورة لنظام Windows؟",
      "en": "Which company develops the Windows operating system?"
    },
    "options": {
      "ar": [
        "Apple",
        "Microsoft",
        "Google",
        "IBM"
      ],
      "en": [
        "Apple",
        "Microsoft",
        "Google",
        "IBM"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تطور شركة Microsoft نظام Windows.",
      "en": "Microsoft develops the Windows operating system."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة نظام GPS الأساسية؟",
      "en": "What is the primary function of GPS?"
    },
    "options": {
      "ar": [
        "تحرير الفيديو",
        "تحديد الموقع والملاحة",
        "ضغط الملفات",
        "تنقية الصوت"
      ],
      "en": [
        "Video editing",
        "Positioning and navigation",
        "File compression",
        "Audio filtering"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يستخدم GPS إشارات الأقمار الصناعية لتحديد الموقع.",
      "en": "GPS uses satellite signals to determine location."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي لغة تُستخدم أساساً لتنسيق صفحات الويب؟",
      "en": "Which language is primarily used to style web pages?"
    },
    "options": {
      "ar": [
        "HTML",
        "CSS",
        "SQL",
        "Python"
      ],
      "en": [
        "HTML",
        "CSS",
        "SQL",
        "Python"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تتحكم CSS في مظهر عناصر صفحات الويب.",
      "en": "CSS controls the appearance of web page elements."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ماذا تعني CPU في الحاسوب؟",
      "en": "What does CPU stand for in computing?"
    },
    "options": {
      "ar": [
        "Central Processing Unit",
        "Computer Power Utility",
        "Core Program Upload",
        "Central Pixel Unit"
      ],
      "en": [
        "Central Processing Unit",
        "Computer Power Utility",
        "Core Program Upload",
        "Central Pixel Unit"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "CPU هي وحدة المعالجة المركزية.",
      "en": "CPU stands for Central Processing Unit."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي نوع من البرمجيات الخبيثة يقفل الملفات ويطلب فدية؟",
      "en": "Which type of malware locks files and demands payment?"
    },
    "options": {
      "ar": [
        "برمجية فدية",
        "حصان طروادة فقط",
        "برنامج تجسس",
        "دودة بريدية"
      ],
      "en": [
        "Ransomware",
        "Trojan only",
        "Spyware",
        "Email worm"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "برمجيات الفدية تشفر الملفات أو تمنع الوصول إليها لابتزاز الضحية.",
      "en": "Ransomware encrypts files or blocks access to extort victims."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالتخزين السحابي؟",
      "en": "What is cloud storage?"
    },
    "options": {
      "ar": [
        "حفظ البيانات على خوادم عبر الإنترنت",
        "حفظها على ورق",
        "زيادة سرعة المعالج",
        "تنظيف الشاشة"
      ],
      "en": [
        "Storing data on internet-based servers",
        "Saving data on paper",
        "Increasing processor speed",
        "Cleaning the screen"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يتيح التخزين السحابي حفظ الملفات والوصول إليها عبر الإنترنت.",
      "en": "Cloud storage lets users save and access files over the internet."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي شركة طورت متصفح Chrome؟",
      "en": "Which company developed the Chrome browser?"
    },
    "options": {
      "ar": [
        "Mozilla",
        "Google",
        "Opera",
        "Apple"
      ],
      "en": [
        "Mozilla",
        "Google",
        "Opera",
        "Apple"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "طورت Google متصفح Chrome.",
      "en": "Google developed the Chrome browser."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة قاعدة البيانات؟",
      "en": "What is the purpose of a database?"
    },
    "options": {
      "ar": [
        "تنظيم البيانات وتخزينها",
        "تبريد المعالج",
        "تسجيل الصوت فقط",
        "عرض الطقس"
      ],
      "en": [
        "Organizing and storing data",
        "Cooling a processor",
        "Recording audio only",
        "Displaying weather"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تساعد قواعد البيانات على تنظيم المعلومات واسترجاعها.",
      "en": "Databases help organize and retrieve information."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما التقنية التي تسمح بالدفع عند تقريب الهاتف من جهاز الدفع؟",
      "en": "Which technology enables tap-to-pay with a phone?"
    },
    "options": {
      "ar": [
        "NFC",
        "VHS",
        "VGA",
        "DSL"
      ],
      "en": [
        "NFC",
        "VHS",
        "VGA",
        "DSL"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تتيح تقنية NFC تبادل البيانات على مسافة قصيرة جداً.",
      "en": "NFC enables data exchange over a very short distance."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالذكاء الاصطناعي؟",
      "en": "What does artificial intelligence refer to?"
    },
    "options": {
      "ar": [
        "أنظمة تنفذ مهاماً تتطلب عادةً ذكاءً بشرياً",
        "نوع من البطاريات",
        "لغة ترميز صور",
        "شبكة كهرباء"
      ],
      "en": [
        "Systems performing tasks that typically require human intelligence",
        "A type of battery",
        "An image encoding language",
        "An electrical grid"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يشمل الذكاء الاصطناعي أنظمة تتعلم أو تستنتج أو تتخذ قرارات.",
      "en": "AI includes systems that learn, infer, or make decisions."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من قاد الحملة الفرنسية على مصر عام 1798؟",
      "en": "Who led the French campaign in Egypt in 1798?"
    },
    "options": {
      "ar": [
        "نابليون بونابرت",
        "شارل ديغول",
        "لويس الرابع عشر",
        "روبسبير"
      ],
      "en": [
        "Napoleon Bonaparte",
        "Charles de Gaulle",
        "Louis XIV",
        "Robespierre"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "قاد نابليون بونابرت الحملة الفرنسية على مصر.",
      "en": "Napoleon Bonaparte led the French campaign in Egypt."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي عام انتهت الحرب العالمية الثانية؟",
      "en": "In what year did World War II end?"
    },
    "options": {
      "ar": [
        "1939",
        "1942",
        "1945",
        "1950"
      ],
      "en": [
        "1939",
        "1942",
        "1945",
        "1950"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "انتهت الحرب العالمية الثانية عام 1945.",
      "en": "World War II ended in 1945."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم الحضارة القديمة التي نشأت بين نهري دجلة والفرات؟",
      "en": "Which ancient civilization developed between the Tigris and Euphrates rivers?"
    },
    "options": {
      "ar": [
        "بلاد الرافدين",
        "الإغريق",
        "المايا",
        "القرطاجيون"
      ],
      "en": [
        "Mesopotamia",
        "Greeks",
        "Maya",
        "Carthaginians"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "نشأت حضارات بلاد الرافدين في المنطقة الواقعة بين النهرين.",
      "en": "Mesopotamian civilizations arose in the region between the two rivers."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من كتب مسرحية روميو وجولييت؟",
      "en": "Who wrote the play Romeo and Juliet?"
    },
    "options": {
      "ar": [
        "تشارلز ديكنز",
        "ويليام شكسبير",
        "جورج أورويل",
        "دانتي"
      ],
      "en": [
        "Charles Dickens",
        "William Shakespeare",
        "George Orwell",
        "Dante"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كتب ويليام شكسبير المسرحية في أواخر القرن السادس عشر.",
      "en": "William Shakespeare wrote the play in the late 16th century."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي مدينة كانت عاصمة الإمبراطورية البيزنطية؟",
      "en": "Which city was the capital of the Byzantine Empire?"
    },
    "options": {
      "ar": [
        "روما",
        "القسطنطينية",
        "أثينا",
        "الإسكندرية"
      ],
      "en": [
        "Rome",
        "Constantinople",
        "Athens",
        "Alexandria"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كانت القسطنطينية مركز الإمبراطورية البيزنطية.",
      "en": "Constantinople was the center of the Byzantine Empire."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من اشتهر برحلاته البحرية حول العالم في بعثة بدأت عام 1519؟",
      "en": "Who is associated with the expedition that began the first circumnavigation in 1519?"
    },
    "options": {
      "ar": [
        "فاسكو دا غاما",
        "فرديناند ماجلان",
        "كريستوفر كولومبوس",
        "جيمس كوك"
      ],
      "en": [
        "Vasco da Gama",
        "Ferdinand Magellan",
        "Christopher Columbus",
        "James Cook"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "قاد ماجلان البعثة التي أكملتها سفينته وطاقمه بعد وفاته.",
      "en": "Magellan led the expedition, which his crew completed after his death."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم الوثيقة الإنجليزية الصادرة عام 1215 التي حدّت من سلطة الملك؟",
      "en": "What was the 1215 English document that limited the king's power?"
    },
    "options": {
      "ar": [
        "إعلان الاستقلال",
        "الماغنا كارتا",
        "قانون الحقوق",
        "معاهدة فرساي"
      ],
      "en": [
        "Declaration of Independence",
        "Magna Carta",
        "Bill of Rights",
        "Treaty of Versailles"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أرست الماغنا كارتا قيوداً قانونية على سلطة الملك.",
      "en": "Magna Carta established legal limits on royal power."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي حضارة بنت الأهرامات في الجيزة؟",
      "en": "Which civilization built the pyramids at Giza?"
    },
    "options": {
      "ar": [
        "الرومانية",
        "المصرية القديمة",
        "الآشورية",
        "الفارسية"
      ],
      "en": [
        "Roman",
        "Ancient Egyptian",
        "Assyrian",
        "Persian"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "شيد المصريون القدماء أهرامات الجيزة خلال عصر الدولة القديمة.",
      "en": "Ancient Egyptians built the Giza pyramids during the Old Kingdom."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من كان أول إنسان سار على سطح القمر؟",
      "en": "Who was the first human to walk on the Moon?"
    },
    "options": {
      "ar": [
        "يوري غاغارين",
        "نيل أرمسترونغ",
        "باز ألدرين",
        "مايكل كولينز"
      ],
      "en": [
        "Yuri Gagarin",
        "Neil Armstrong",
        "Buzz Aldrin",
        "Michael Collins"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كان نيل أرمسترونغ أول من مشى على القمر عام 1969.",
      "en": "Neil Armstrong was the first to walk on the Moon in 1969."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما المدينة الإيطالية التي دمرها ثوران بركان فيزوف عام 79 ميلادية؟",
      "en": "Which Italian city was destroyed by Mount Vesuvius in AD 79?"
    },
    "options": {
      "ar": [
        "فلورنسا",
        "بومبي",
        "ميلانو",
        "تورينو"
      ],
      "en": [
        "Florence",
        "Pompeii",
        "Milan",
        "Turin"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "دفن ثوران فيزوف مدينة بومبي تحت الرماد والمواد البركانية.",
      "en": "Vesuvius buried Pompeii under ash and volcanic material."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد لاعبي فريق كرة الطائرة داخل الملعب؟",
      "en": "How many players per volleyball team are on court?"
    },
    "options": {
      "ar": [
        "5",
        "6",
        "7",
        "8"
      ],
      "en": [
        "5",
        "6",
        "7",
        "8"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يشارك ستة لاعبين من كل فريق داخل الملعب.",
      "en": "Six players from each team are on court."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم مصطلحات Birdie وEagle؟",
      "en": "In which sport are the terms birdie and eagle used?"
    },
    "options": {
      "ar": [
        "الجولف",
        "الكريكيت",
        "الهوكي",
        "الرجبي"
      ],
      "en": [
        "Golf",
        "Cricket",
        "Hockey",
        "Rugby"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تصف المصطلحات نتائج أقل من المعدل المحدد للحفرة في الجولف.",
      "en": "The terms describe scores below par on a golf hole."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم نقطة تُمنح عادةً للتصويبة الناجحة من خارج قوس الثلاث نقاط في كرة السلة؟",
      "en": "How many points is a successful basketball shot from beyond the three-point arc worth?"
    },
    "options": {
      "ar": [
        "1",
        "2",
        "3",
        "4"
      ],
      "en": [
        "1",
        "2",
        "3",
        "4"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "التصويبة من خارج القوس تحتسب ثلاث نقاط.",
      "en": "A shot from beyond the arc is worth three points."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما الدولة التي تستضيف بطولة ويمبلدون للتنس؟",
      "en": "Which country hosts the Wimbledon tennis championships?"
    },
    "options": {
      "ar": [
        "فرنسا",
        "بريطانيا",
        "أستراليا",
        "الولايات المتحدة"
      ],
      "en": [
        "France",
        "United Kingdom",
        "Australia",
        "United States"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقام بطولة ويمبلدون في لندن بالمملكة المتحدة.",
      "en": "Wimbledon is held in London, United Kingdom."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في سباقات الفورمولا 1، ماذا تعني الراية الشطرنجية؟",
      "en": "In Formula One, what does the checkered flag signal?"
    },
    "options": {
      "ar": [
        "بداية السباق",
        "نهاية السباق",
        "دخول سيارة الأمان",
        "عقوبة"
      ],
      "en": [
        "Race start",
        "End of the race",
        "Safety car deployment",
        "Penalty"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "ترفع الراية الشطرنجية عند انتهاء السباق.",
      "en": "The checkered flag is shown at the end of the race."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد الأشواط في مباراة كرة اليد القياسية؟",
      "en": "How many halves are in a standard handball match?"
    },
    "options": {
      "ar": [
        "شوط واحد",
        "شوطان",
        "ثلاثة أشواط",
        "أربعة أشواط"
      ],
      "en": [
        "One half",
        "Two halves",
        "Three halves",
        "Four halves"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تتكون المباراة عادةً من شوطين مدة كل منهما 30 دقيقة للكبار.",
      "en": "A standard adult match has two 30-minute halves."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما الرياضة التي تُقام منافساتها في بطولة رولان غاروس؟",
      "en": "Which sport is played at the French Open, Roland-Garros?"
    },
    "options": {
      "ar": [
        "التنس",
        "الريشة الطائرة",
        "الاسكواش",
        "تنس الطاولة"
      ],
      "en": [
        "Tennis",
        "Badminton",
        "Squash",
        "Table tennis"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "رولان غاروس إحدى بطولات التنس الأربع الكبرى.",
      "en": "Roland-Garros is one of the four tennis Grand Slam tournaments."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في الملاكمة، ماذا يُسمى الفوز عندما لا يستطيع الخصم مواصلة النزال بعد العد؟",
      "en": "In boxing, what is a win called when an opponent cannot continue after the count?"
    },
    "options": {
      "ar": [
        "تعادل",
        "ضربة قاضية",
        "تسلل",
        "ركلة حرة"
      ],
      "en": [
        "Draw",
        "Knockout",
        "Offside",
        "Free kick"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الضربة القاضية تنهي النزال عندما يعجز الملاكم عن النهوض أو المتابعة.",
      "en": "A knockout ends a bout when a boxer cannot get up or continue."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "أي سباق جري تبلغ مسافته الرسمية 42.195 كيلومتراً؟",
      "en": "Which running race has an official distance of 42.195 kilometers?"
    },
    "options": {
      "ar": [
        "100 متر",
        "نصف الماراثون",
        "الماراثون",
        "سباق 10 كلم"
      ],
      "en": [
        "100 meters",
        "Half marathon",
        "Marathon",
        "10K race"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "المسافة الرسمية للماراثون هي 42.195 كيلومتراً.",
      "en": "The official marathon distance is 42.195 kilometers."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما اسم البطولة الدولية الأبرز لمنتخبات كرة القدم التي ينظمها FIFA؟",
      "en": "What is FIFA's flagship international national-team football tournament called?"
    },
    "options": {
      "ar": [
        "كأس العالم",
        "دوري الأبطال",
        "كأس الاتحاد",
        "كأس القارات للأندية"
      ],
      "en": [
        "World Cup",
        "Champions League",
        "FA Cup",
        "Club World Cup"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "كأس العالم للرجال هو البطولة العالمية الأبرز للمنتخبات.",
      "en": "The men's FIFA World Cup is the premier global national-team tournament."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم القوة التي تجذب الأجسام نحو الأرض؟",
      "en": "What is the force that attracts objects toward Earth?"
    },
    "options": {
      "ar": [
        "المغناطيسية",
        "الجاذبية",
        "الاحتكاك",
        "الطفو"
      ],
      "en": [
        "Magnetism",
        "Gravity",
        "Friction",
        "Buoyancy"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الجاذبية تجذب الأجسام نحو بعضها، ومنها جذب الأرض للأجسام.",
      "en": "Gravity attracts objects toward one another, including Earth's pull on objects."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الرقم الهيدروجيني للماء النقي عند درجة حرارة 25 مئوية تقريباً؟",
      "en": "What is the approximate pH of pure water at 25°C?"
    },
    "options": {
      "ar": [
        "3",
        "5",
        "7",
        "10"
      ],
      "en": [
        "3",
        "5",
        "7",
        "10"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "الماء النقي متعادل تقريباً عند pH يساوي 7.",
      "en": "Pure water is approximately neutral at pH 7."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي فصيلة دم تُعرف بالمانح العام لخلايا الدم الحمراء؟",
      "en": "Which blood type is known as the universal red-cell donor?"
    },
    "options": {
      "ar": [
        "AB موجب",
        "O سالب",
        "A موجب",
        "B سالب"
      ],
      "en": [
        "AB positive",
        "O negative",
        "A positive",
        "B negative"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تُعد O سالب مانحاً عاماً لخلايا الدم الحمراء في النقل المعتاد.",
      "en": "O negative is considered the universal red-cell donor in standard transfusions."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم أصغر وحدة بنائية للعنصر تحتفظ بخواصه الكيميائية؟",
      "en": "What is the smallest unit of an element that retains its chemical properties?"
    },
    "options": {
      "ar": [
        "الجزيء",
        "الذرة",
        "الخلية",
        "النواة"
      ],
      "en": [
        "Molecule",
        "Atom",
        "Cell",
        "Nucleus"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الذرة هي أصغر وحدة للعنصر تحتفظ بخواصه الكيميائية.",
      "en": "An atom is the smallest unit of an element that retains its chemical properties."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي كوكب يُعرف بالكوكب الأحمر؟",
      "en": "Which planet is known as the Red Planet?"
    },
    "options": {
      "ar": [
        "الزهرة",
        "المريخ",
        "أورانوس",
        "عطارد"
      ],
      "en": [
        "Venus",
        "Mars",
        "Uranus",
        "Mercury"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يبدو المريخ أحمر بسبب أكاسيد الحديد على سطحه.",
      "en": "Mars appears red because of iron oxides on its surface."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم الجهاز الذي يقيس الضغط الجوي؟",
      "en": "What instrument measures atmospheric pressure?"
    },
    "options": {
      "ar": [
        "البارومتر",
        "الترمومتر",
        "الأنيمومتر",
        "الهيدرومتر"
      ],
      "en": [
        "Barometer",
        "Thermometer",
        "Anemometer",
        "Hydrometer"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يقيس البارومتر الضغط الجوي.",
      "en": "A barometer measures atmospheric pressure."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي نوع من الموجات يحتاج إلى وسط مادي للانتقال؟",
      "en": "Which type of wave requires a material medium to travel?"
    },
    "options": {
      "ar": [
        "الموجات الكهرومغناطيسية",
        "الموجات الصوتية",
        "موجات الضوء",
        "موجات الراديو"
      ],
      "en": [
        "Electromagnetic waves",
        "Sound waves",
        "Light waves",
        "Radio waves"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الصوت موجة ميكانيكية تحتاج إلى وسط مثل الهواء أو الماء.",
      "en": "Sound is a mechanical wave and needs a medium such as air or water."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم اتحاد عظمتين عند نقطة التقاء؟",
      "en": "What is the point where two bones meet called?"
    },
    "options": {
      "ar": [
        "مفصل",
        "وتر",
        "عضلة",
        "عصب"
      ],
      "en": [
        "Joint",
        "Tendon",
        "Muscle",
        "Nerve"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "المفصل هو موضع التقاء عظمتين أو أكثر.",
      "en": "A joint is where two or more bones meet."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي غاز تمتصه النباتات من الهواء في البناء الضوئي؟",
      "en": "Which gas do plants absorb from the air during photosynthesis?"
    },
    "options": {
      "ar": [
        "الأكسجين",
        "النيتروجين",
        "ثاني أكسيد الكربون",
        "الهيدروجين"
      ],
      "en": [
        "Oxygen",
        "Nitrogen",
        "Carbon dioxide",
        "Hydrogen"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تستخدم النباتات ثاني أكسيد الكربون والماء لصنع السكريات.",
      "en": "Plants use carbon dioxide and water to make sugars."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم المجرة التي تقع فيها المجموعة الشمسية؟",
      "en": "What is the name of the galaxy that contains our Solar System?"
    },
    "options": {
      "ar": [
        "أندروميدا",
        "درب التبانة",
        "المثلث",
        "سحابة ماجلان"
      ],
      "en": [
        "Andromeda",
        "Milky Way",
        "Triangulum",
        "Magellanic Cloud"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع الشمس وكواكبها داخل مجرة درب التبانة.",
      "en": "The Sun and its planets are inside the Milky Way."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة كوريا الجنوبية؟",
      "en": "What is the capital of South Korea?"
    },
    "options": {
      "ar": [
        "بوسان",
        "سيول",
        "إنتشون",
        "دايغو"
      ],
      "en": [
        "Busan",
        "Seoul",
        "Incheon",
        "Daegu"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "سيول هي عاصمة كوريا الجنوبية.",
      "en": "Seoul is the capital of South Korea."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي دولة تضم إقليم كاتالونيا؟",
      "en": "Which country includes the region of Catalonia?"
    },
    "options": {
      "ar": [
        "البرتغال",
        "إسبانيا",
        "فرنسا",
        "إيطاليا"
      ],
      "en": [
        "Portugal",
        "Spain",
        "France",
        "Italy"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع كاتالونيا في شمال شرق إسبانيا.",
      "en": "Catalonia is in northeastern Spain."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة نيوزيلندا؟",
      "en": "What is the capital of New Zealand?"
    },
    "options": {
      "ar": [
        "أوكلاند",
        "ويلينغتون",
        "كرايستشيرش",
        "هاميلتون"
      ],
      "en": [
        "Auckland",
        "Wellington",
        "Christchurch",
        "Hamilton"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "ويلينغتون هي عاصمة نيوزيلندا.",
      "en": "Wellington is the capital of New Zealand."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما اسم أكبر صحراء حارة في العالم؟",
      "en": "What is the world's largest hot desert?"
    },
    "options": {
      "ar": [
        "غوبي",
        "الصحراء الكبرى",
        "كالاهاري",
        "الربع الخالي"
      ],
      "en": [
        "Gobi",
        "Sahara",
        "Kalahari",
        "Empty Quarter"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الصحراء الكبرى هي أكبر صحراء حارة.",
      "en": "The Sahara is the world's largest hot desert."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي سلسلة جبلية تفصل فرنسا عن إسبانيا؟",
      "en": "Which mountain range separates France and Spain?"
    },
    "options": {
      "ar": [
        "الألب",
        "الأبينيني",
        "البرانس",
        "الكاربات"
      ],
      "en": [
        "Alps",
        "Apennines",
        "Pyrenees",
        "Carpathians"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تمتد جبال البرانس على الحدود بين فرنسا وإسبانيا.",
      "en": "The Pyrenees run along the border between France and Spain."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة كينيا؟",
      "en": "What is the capital of Kenya?"
    },
    "options": {
      "ar": [
        "مومباسا",
        "نيروبي",
        "كمبالا",
        "دار السلام"
      ],
      "en": [
        "Mombasa",
        "Nairobi",
        "Kampala",
        "Dar es Salaam"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "نيروبي هي عاصمة كينيا.",
      "en": "Nairobi is the capital of Kenya."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "في أي دولة تقع مدينة البتراء الأثرية؟",
      "en": "In which country is the ancient city of Petra?"
    },
    "options": {
      "ar": [
        "مصر",
        "الأردن",
        "لبنان",
        "العراق"
      ],
      "en": [
        "Egypt",
        "Jordan",
        "Lebanon",
        "Iraq"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع البتراء في جنوب الأردن.",
      "en": "Petra is located in southern Jordan."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما البحر الذي يفصل شبه الجزيرة العربية عن إيران؟",
      "en": "Which body of water separates the Arabian Peninsula from Iran?"
    },
    "options": {
      "ar": [
        "البحر الأحمر",
        "الخليج العربي",
        "بحر العرب",
        "البحر المتوسط"
      ],
      "en": [
        "Red Sea",
        "Persian Gulf",
        "Arabian Sea",
        "Mediterranean Sea"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يقع الخليج العربي بين إيران وشبه الجزيرة العربية.",
      "en": "The Persian Gulf lies between Iran and the Arabian Peninsula."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة سويسرا الاتحادية؟",
      "en": "What is the federal capital of Switzerland?"
    },
    "options": {
      "ar": [
        "زيورخ",
        "جنيف",
        "برن",
        "بازل"
      ],
      "en": [
        "Zurich",
        "Geneva",
        "Bern",
        "Basel"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "برن هي المدينة الفدرالية وعاصمة سويسرا بحكم الواقع.",
      "en": "Bern is Switzerland's federal city and de facto capital."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "أي قارة تضم أكبر عدد من الدول؟",
      "en": "Which continent contains the largest number of countries?"
    },
    "options": {
      "ar": [
        "أوروبا",
        "أفريقيا",
        "آسيا",
        "أمريكا الجنوبية"
      ],
      "en": [
        "Europe",
        "Africa",
        "Asia",
        "South America"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تضم أفريقيا أكبر عدد من الدول ذات السيادة بين القارات.",
      "en": "Africa has the largest number of sovereign states among continents."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة HTML في بناء صفحات الويب؟",
      "en": "What is HTML used for when building web pages?"
    },
    "options": {
      "ar": [
        "تنظيم بنية المحتوى",
        "تشفير الشبكات",
        "إدارة قواعد البيانات",
        "ضغط الصور"
      ],
      "en": [
        "Structuring page content",
        "Encrypting networks",
        "Managing databases",
        "Compressing images"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تحدد HTML بنية ومحتوى صفحة الويب.",
      "en": "HTML defines the structure and content of a web page."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي صيغة ملفات تُستخدم غالباً للمستندات المحمولة مع الحفاظ على التنسيق؟",
      "en": "Which file format is commonly used for portable documents that preserve layout?"
    },
    "options": {
      "ar": [
        "PDF",
        "MP4",
        "CSV",
        "GIF"
      ],
      "en": [
        "PDF",
        "MP4",
        "CSV",
        "GIF"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "صُممت PDF للحفاظ على تخطيط المستند عبر الأجهزة.",
      "en": "PDF is designed to preserve document layout across devices."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بعنوان IP؟",
      "en": "What is an IP address?"
    },
    "options": {
      "ar": [
        "معرّف رقمي لجهاز أو واجهة على شبكة",
        "اسم مستخدم",
        "كلمة مرور مشفرة",
        "نوع من المعالجات"
      ],
      "en": [
        "A numeric identifier for a device or interface on a network",
        "A username",
        "An encrypted password",
        "A type of processor"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يساعد عنوان IP في تعريف وجهة الاتصال على الشبكة.",
      "en": "An IP address helps identify an endpoint on a network."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي وسيط تخزين لا يحتوي على أجزاء ميكانيكية متحركة؟",
      "en": "Which storage medium has no moving mechanical parts?"
    },
    "options": {
      "ar": [
        "HDD تقليدي",
        "SSD",
        "قرص DVD",
        "شريط مغناطيسي"
      ],
      "en": [
        "Traditional HDD",
        "SSD",
        "DVD",
        "Magnetic tape"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يعتمد SSD على ذاكرة فلاش بدلاً من الأقراص الدوارة.",
      "en": "An SSD uses flash memory rather than spinning disks."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما الاسم الشائع للشبكة اللاسلكية المحلية؟",
      "en": "What is the common name for a wireless local area network?"
    },
    "options": {
      "ar": [
        "Wi-Fi",
        "GPS",
        "NFC",
        "USB"
      ],
      "en": [
        "Wi-Fi",
        "GPS",
        "NFC",
        "USB"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تتيح Wi-Fi ربط الأجهزة بالشبكات المحلية لاسلكياً.",
      "en": "Wi-Fi connects devices to local networks wirelessly."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي لغة برمجة تُستخدم كثيراً لتحليل البيانات والذكاء الاصطناعي؟",
      "en": "Which programming language is widely used for data analysis and AI?"
    },
    "options": {
      "ar": [
        "Python",
        "HTML",
        "CSS",
        "XML"
      ],
      "en": [
        "Python",
        "HTML",
        "CSS",
        "XML"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تملك Python مكتبات واسعة لتحليل البيانات وتعلم الآلة.",
      "en": "Python has extensive libraries for data analysis and machine learning."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة جدار الحماية Firewall؟",
      "en": "What is the purpose of a firewall?"
    },
    "options": {
      "ar": [
        "مراقبة حركة الشبكة والتحكم بها",
        "زيادة دقة الشاشة",
        "تسريع الطباعة",
        "إصلاح البطارية"
      ],
      "en": [
        "Monitoring and controlling network traffic",
        "Increasing screen resolution",
        "Speeding up printing",
        "Repairing a battery"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يساعد جدار الحماية على السماح بحركة الشبكة أو حظرها وفق قواعد.",
      "en": "A firewall allows or blocks network traffic according to rules."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالنسخ الاحتياطي؟",
      "en": "What does a backup mean?"
    },
    "options": {
      "ar": [
        "إنشاء نسخة إضافية من البيانات لاستعادتها عند الحاجة",
        "حذف الملفات القديمة",
        "تغيير كلمة المرور",
        "تحديث المتصفح"
      ],
      "en": [
        "Creating an extra copy of data for recovery",
        "Deleting old files",
        "Changing a password",
        "Updating a browser"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تساعد النسخ الاحتياطية على استعادة البيانات عند فقدان الأصل.",
      "en": "Backups help restore data if the original is lost."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي شركة تصنع معالجات Ryzen؟",
      "en": "Which company makes Ryzen processors?"
    },
    "options": {
      "ar": [
        "Intel",
        "AMD",
        "NVIDIA",
        "Qualcomm"
      ],
      "en": [
        "Intel",
        "AMD",
        "NVIDIA",
        "Qualcomm"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "Ryzen علامة لمعالجات شركة AMD.",
      "en": "Ryzen is a processor brand from AMD."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالتشفير في أمن المعلومات؟",
      "en": "What does encryption mean in information security?"
    },
    "options": {
      "ar": [
        "تحويل البيانات إلى صيغة لا تُقرأ دون مفتاح مناسب",
        "حذف البيانات نهائياً",
        "نسخ البيانات إلى قرص",
        "زيادة حجم الملفات"
      ],
      "en": [
        "Transforming data into a form unreadable without the proper key",
        "Permanently deleting data",
        "Copying data to a disk",
        "Increasing file size"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يحوّل التشفير البيانات إلى نص مشفر لحمايتها من الاطلاع غير المصرح به.",
      "en": "Encryption transforms data into ciphertext to protect it from unauthorized access."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من أسس الدولة الأموية؟",
      "en": "Who founded the Umayyad Caliphate?"
    },
    "options": {
      "ar": [
        "معاوية بن أبي سفيان",
        "هارون الرشيد",
        "عبد الملك بن مروان",
        "صلاح الدين الأيوبي"
      ],
      "en": [
        "Muawiya ibn Abi Sufyan",
        "Harun al-Rashid",
        "Abd al-Malik ibn Marwan",
        "Saladin"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تولى معاوية بن أبي سفيان الخلافة وأسس الدولة الأموية.",
      "en": "Muawiya ibn Abi Sufyan became caliph and founded the Umayyad dynasty."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي عام بدأت الثورة الفرنسية؟",
      "en": "In what year did the French Revolution begin?"
    },
    "options": {
      "ar": [
        "1776",
        "1789",
        "1815",
        "1848"
      ],
      "en": [
        "1776",
        "1789",
        "1815",
        "1848"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "بدأت الثورة الفرنسية عام 1789.",
      "en": "The French Revolution began in 1789."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم المعركة التي أنهت حكم نابليون نهائياً عام 1815؟",
      "en": "Which battle finally ended Napoleon's rule in 1815?"
    },
    "options": {
      "ar": [
        "واترلو",
        "أوسترليتز",
        "حطين",
        "بورودينو"
      ],
      "en": [
        "Waterloo",
        "Austerlitz",
        "Hattin",
        "Borodino"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "هُزم نابليون في معركة واترلو عام 1815.",
      "en": "Napoleon was defeated at the Battle of Waterloo in 1815."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي عالم مسلم اشتهر بتأسيس علم الجبر؟",
      "en": "Which Muslim scholar is renowned for foundational work in algebra?"
    },
    "options": {
      "ar": [
        "الخوارزمي",
        "ابن الهيثم",
        "الرازي",
        "ابن سينا"
      ],
      "en": [
        "Al-Khwarizmi",
        "Ibn al-Haytham",
        "Al-Razi",
        "Ibn Sina"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "ارتبط اسم الخوارزمي بتطور علم الجبر.",
      "en": "Al-Khwarizmi's work was foundational to the development of algebra."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما الحضارة التي استخدمت الكتابة المسمارية؟",
      "en": "Which civilization used cuneiform writing?"
    },
    "options": {
      "ar": [
        "السومرية",
        "الإنكا",
        "الإغريقية",
        "الرومانية"
      ],
      "en": [
        "Sumerian",
        "Inca",
        "Greek",
        "Roman"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "ظهرت الكتابة المسمارية في بلاد الرافدين وارتبطت بالسومريين.",
      "en": "Cuneiform emerged in Mesopotamia and is associated with the Sumerians."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من قاد حركة استقلال الهند باللاعنف؟",
      "en": "Who led India's independence movement through nonviolent resistance?"
    },
    "options": {
      "ar": [
        "جواهر لال نهرو",
        "مهاتما غاندي",
        "محمد علي جناح",
        "سوبهاش تشاندرا بوس"
      ],
      "en": [
        "Jawaharlal Nehru",
        "Mahatma Gandhi",
        "Muhammad Ali Jinnah",
        "Subhas Chandra Bose"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كان غاندي من أبرز قادة المقاومة السلمية ضد الحكم البريطاني.",
      "en": "Gandhi was a leading figure in nonviolent resistance to British rule."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم المعاهدة التي أنهت الحرب العالمية الأولى رسمياً مع ألمانيا؟",
      "en": "Which treaty formally ended World War I with Germany?"
    },
    "options": {
      "ar": [
        "معاهدة فرساي",
        "معاهدة باريس",
        "معاهدة روما",
        "معاهدة لوزان"
      ],
      "en": [
        "Treaty of Versailles",
        "Treaty of Paris",
        "Treaty of Rome",
        "Treaty of Lausanne"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "وُقعت معاهدة فرساي عام 1919 مع ألمانيا.",
      "en": "The Treaty of Versailles was signed with Germany in 1919."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي مدينة كانت مركزاً رئيسياً لعصر النهضة الإيطالية؟",
      "en": "Which city was a major center of the Italian Renaissance?"
    },
    "options": {
      "ar": [
        "فلورنسا",
        "نابولي",
        "باليرمو",
        "جنوة"
      ],
      "en": [
        "Florence",
        "Naples",
        "Palermo",
        "Genoa"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "كانت فلورنسا مركزاً بارزاً للفنون والعلوم في عصر النهضة.",
      "en": "Florence was a major center of Renaissance art and learning."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من هو الرحالة المغربي صاحب كتاب تحفة النظار؟",
      "en": "Who was the Moroccan traveler who wrote The Rihla?"
    },
    "options": {
      "ar": [
        "ابن بطوطة",
        "الإدريسي",
        "ابن خلدون",
        "المسعودي"
      ],
      "en": [
        "Ibn Battuta",
        "Al-Idrisi",
        "Ibn Khaldun",
        "Al-Masudi"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "دوّن ابن بطوطة رحلاته في كتاب يُعرف بالرحلة.",
      "en": "Ibn Battuta recorded his travels in the work known as the Rihla."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم المدينة القديمة التي كانت عاصمة للآشوريين؟",
      "en": "Which ancient city served as a capital of the Assyrian Empire?"
    },
    "options": {
      "ar": [
        "نينوى",
        "قرطاج",
        "أثينا",
        "صور"
      ],
      "en": [
        "Nineveh",
        "Carthage",
        "Athens",
        "Tyre"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "كانت نينوى من أهم عواصم الإمبراطورية الآشورية.",
      "en": "Nineveh was one of the major capitals of the Assyrian Empire."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد اللاعبين الأساسيين في فريق كرة القدم داخل الملعب؟",
      "en": "How many players does a football team field at the start of a match?"
    },
    "options": {
      "ar": [
        "9",
        "10",
        "11",
        "12"
      ],
      "en": [
        "9",
        "10",
        "11",
        "12"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يتكون الفريق من 11 لاعباً داخل الملعب.",
      "en": "A team has 11 players on the field."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم كلمة Try لتسجيل النقاط؟",
      "en": "In which sport is a score called a try?"
    },
    "options": {
      "ar": [
        "الرجبي",
        "كرة السلة",
        "البيسبول",
        "الهوكي"
      ],
      "en": [
        "Rugby",
        "Basketball",
        "Baseball",
        "Hockey"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تُسجل المحاولة Try في رياضة الرجبي.",
      "en": "A try is a scoring play in rugby."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما لون البطاقة التي تعني الطرد في كرة القدم؟",
      "en": "Which card means a player is sent off in football?"
    },
    "options": {
      "ar": [
        "الصفراء",
        "الحمراء",
        "الزرقاء",
        "الخضراء"
      ],
      "en": [
        "Yellow",
        "Red",
        "Blue",
        "Green"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تعني البطاقة الحمراء طرد اللاعب من المباراة.",
      "en": "A red card sends a player off the match."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما الدولة التي نشأت فيها رياضة الجودو؟",
      "en": "In which country did judo originate?"
    },
    "options": {
      "ar": [
        "الصين",
        "اليابان",
        "كوريا",
        "تايلاند"
      ],
      "en": [
        "China",
        "Japan",
        "Korea",
        "Thailand"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "نشأت رياضة الجودو في اليابان على يد جيغورو كانو.",
      "en": "Judo originated in Japan, developed by Jigoro Kano."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم لاعباً من كل فريق يشارك داخل الملعب في كرة اليد؟",
      "en": "How many players per team are on court in handball?"
    },
    "options": {
      "ar": [
        "5",
        "6",
        "7",
        "8"
      ],
      "en": [
        "5",
        "6",
        "7",
        "8"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يلعب سبعة من كل فريق، بمن فيهم حارس المرمى.",
      "en": "Seven players per team, including the goalkeeper, are on court."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما اسم البطولة الكبرى في كرة القدم الأمريكية التي تقام سنوياً؟",
      "en": "What is the major annual championship game in American football called?"
    },
    "options": {
      "ar": [
        "السوبر بول",
        "وورلد سيريز",
        "كأس ستانلي",
        "نهائي ويمبلدون"
      ],
      "en": [
        "Super Bowl",
        "World Series",
        "Stanley Cup",
        "Wimbledon final"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "السوبر بول هو المباراة النهائية لدوري NFL.",
      "en": "The Super Bowl is the championship game of the NFL."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم الحلبة والقفازات واللكمات؟",
      "en": "Which sport uses a ring, gloves, and punches?"
    },
    "options": {
      "ar": [
        "الملاكمة",
        "التايكوندو",
        "المبارزة",
        "الجودو"
      ],
      "en": [
        "Boxing",
        "Taekwondo",
        "Fencing",
        "Judo"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "الملاكمة رياضة قتالية تعتمد على اللكم بالقفازات.",
      "en": "Boxing is a combat sport based on punching with gloves."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد المجموعات التي يحتاجها اللاعب للفوز بمباراة فردي الرجال في بطولة غراند سلام للتنس؟",
      "en": "How many sets must a player win to take a men's singles Grand Slam match?"
    },
    "options": {
      "ar": [
        "مجموعتان",
        "ثلاث مجموعات",
        "أربع مجموعات",
        "خمس مجموعات"
      ],
      "en": [
        "Two sets",
        "Three sets",
        "Four sets",
        "Five sets"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "مباريات فردي الرجال في البطولات الأربع الكبرى تُلعب من خمس مجموعات والفوز بثلاث.",
      "en": "Men's Grand Slam singles are best of five sets; three sets win."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما اسم سباق الدراجات الشهير الذي يقام في إيطاليا؟",
      "en": "What is the famous cycling race held in Italy called?"
    },
    "options": {
      "ar": [
        "طواف إسبانيا",
        "جيرو دي إيطاليا",
        "طواف فرنسا",
        "ميلانو-سان ريمو فقط"
      ],
      "en": [
        "Vuelta a España",
        "Giro d'Italia",
        "Tour de France",
        "Milan–San Remo only"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "جيرو دي إيطاليا أحد سباقات الدراجات الكبرى.",
      "en": "The Giro d'Italia is one of cycling's Grand Tours."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "أي رياضة أولمبية تتضمن حركات على عارضة التوازن؟",
      "en": "Which Olympic sport includes routines on a balance beam?"
    },
    "options": {
      "ar": [
        "الجمباز",
        "رفع الأثقال",
        "الرماية",
        "التجديف"
      ],
      "en": [
        "Gymnastics",
        "Weightlifting",
        "Archery",
        "Rowing"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "عارضة التوازن إحدى أدوات منافسات الجمباز الفني للسيدات.",
      "en": "The balance beam is an apparatus in women's artistic gymnastics."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الوحدة الأساسية لقياس شدة التيار الكهربائي؟",
      "en": "What is the SI base unit of electric current?"
    },
    "options": {
      "ar": [
        "الفولت",
        "الأوم",
        "الأمبير",
        "الواط"
      ],
      "en": [
        "Volt",
        "Ohm",
        "Ampere",
        "Watt"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "الأمبير هو الوحدة الأساسية لشدة التيار الكهربائي.",
      "en": "The ampere is the SI base unit of electric current."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي فيتامين ينتجه الجلد عند تعرضه لأشعة الشمس؟",
      "en": "Which vitamin does the skin produce after sunlight exposure?"
    },
    "options": {
      "ar": [
        "فيتامين A",
        "فيتامين B12",
        "فيتامين C",
        "فيتامين D"
      ],
      "en": [
        "Vitamin A",
        "Vitamin B12",
        "Vitamin C",
        "Vitamin D"
      ]
    },
    "correct": 3,
    "explanation": {
      "ar": "يساعد ضوء الشمس الجلد على تصنيع فيتامين D.",
      "en": "Sunlight helps the skin synthesize vitamin D."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم أقرب نجم إلى الأرض بعد الشمس؟",
      "en": "What is the closest star to Earth after the Sun?"
    },
    "options": {
      "ar": [
        "سيريوس",
        "بروكسيما قنطورس",
        "النسر الواقع",
        "منكب الجوزاء"
      ],
      "en": [
        "Sirius",
        "Proxima Centauri",
        "Vega",
        "Betelgeuse"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "بروكسيما قنطورس هو أقرب نجم معروف إلى الشمس بعد الشمس نفسها.",
      "en": "Proxima Centauri is the nearest known star to the Sun after the Sun itself."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الغاز الذي تمتصه النباتات غالباً في عملية البناء الضوئي؟",
      "en": "Which gas do plants mainly absorb during photosynthesis?"
    },
    "options": {
      "ar": [
        "الأكسجين",
        "الهيدروجين",
        "ثاني أكسيد الكربون",
        "النيتروجين"
      ],
      "en": [
        "Oxygen",
        "Hydrogen",
        "Carbon dioxide",
        "Nitrogen"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تمتص النباتات ثاني أكسيد الكربون وتستخدمه مع الماء لصنع السكريات.",
      "en": "Plants take in carbon dioxide and use it with water to make sugars."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما أكبر جزيرة في العالم ليست قارة؟",
      "en": "What is the world's largest island that is not a continent?"
    },
    "options": {
      "ar": [
        "مدغشقر",
        "بورنيو",
        "غرينلاند",
        "غينيا الجديدة"
      ],
      "en": [
        "Madagascar",
        "Borneo",
        "Greenland",
        "New Guinea"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "غرينلاند هي أكبر جزيرة في العالم وفق التعريف الجغرافي الشائع.",
      "en": "Greenland is the world's largest island under the usual geographic definition."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "في أي قارة تقع جبال الأنديز؟",
      "en": "On which continent are the Andes Mountains?"
    },
    "options": {
      "ar": [
        "أفريقيا",
        "أمريكا الجنوبية",
        "آسيا",
        "أوروبا"
      ],
      "en": [
        "Africa",
        "South America",
        "Asia",
        "Europe"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تمتد جبال الأنديز بمحاذاة الساحل الغربي لأمريكا الجنوبية.",
      "en": "The Andes extend along the western side of South America."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة سلطنة عُمان؟",
      "en": "What is the capital of the Sultanate of Oman?"
    },
    "options": {
      "ar": [
        "صلالة",
        "مسقط",
        "نزوى",
        "صحار"
      ],
      "en": [
        "Salalah",
        "Muscat",
        "Nizwa",
        "Sohar"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "مسقط هي عاصمة سلطنة عُمان.",
      "en": "Muscat is the capital of Oman."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي نوع من الذاكرة يفقد محتواه عادةً عند انقطاع الكهرباء؟",
      "en": "Which type of memory typically loses its contents when power is removed?"
    },
    "options": {
      "ar": [
        "ROM",
        "RAM",
        "SSD",
        "Blu-ray"
      ],
      "en": [
        "ROM",
        "RAM",
        "SSD",
        "Blu-ray"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "RAM ذاكرة متطايرة تحتاج إلى الطاقة للاحتفاظ بالبيانات.",
      "en": "RAM is volatile memory and needs power to retain its contents."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة نظام أسماء النطاقات DNS؟",
      "en": "What is the function of the Domain Name System (DNS)?"
    },
    "options": {
      "ar": [
        "تحويل أسماء النطاقات إلى عناوين IP",
        "ضغط ملفات الفيديو",
        "تشفير الصور",
        "زيادة سرعة المعالج"
      ],
      "en": [
        "Translating domain names into IP addresses",
        "Compressing video files",
        "Encrypting images",
        "Increasing processor speed"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يساعد DNS الأجهزة في العثور على عنوان IP المرتبط باسم الموقع.",
      "en": "DNS helps devices find the IP address associated with a domain name."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي امتداد يُستخدم عادةً لملفات الصوت المضغوطة؟",
      "en": "Which file extension is commonly used for compressed audio?"
    },
    "options": {
      "ar": [
        ".mp3",
        ".png",
        ".html",
        ".xlsx"
      ],
      "en": [
        ".mp3",
        ".png",
        ".html",
        ".xlsx"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "MP3 صيغة شائعة للصوت الرقمي المضغوط.",
      "en": "MP3 is a common compressed digital audio format."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي عام تأسست منظمة الأمم المتحدة؟",
      "en": "In which year was the United Nations founded?"
    },
    "options": {
      "ar": [
        "1919",
        "1945",
        "1955",
        "1963"
      ],
      "en": [
        "1919",
        "1945",
        "1955",
        "1963"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "دخل ميثاق الأمم المتحدة حيز التنفيذ عام 1945.",
      "en": "The United Nations Charter entered into force in 1945."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم المدينة التي كانت عاصمة الإمبراطورية البيزنطية؟",
      "en": "What city was the capital of the Byzantine Empire?"
    },
    "options": {
      "ar": [
        "روما",
        "القسطنطينية",
        "الإسكندرية",
        "أنطاكية"
      ],
      "en": [
        "Rome",
        "Constantinople",
        "Alexandria",
        "Antioch"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "كانت القسطنطينية مركز الحكم البيزنطي لقرون.",
      "en": "Constantinople was the center of Byzantine rule for centuries."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي حضارة قديمة اشتهرت ببناء الأهرامات في الجيزة؟",
      "en": "Which ancient civilization is famous for building the Giza pyramids?"
    },
    "options": {
      "ar": [
        "المصرية القديمة",
        "الإغريقية",
        "الرومانية",
        "الفارسية"
      ],
      "en": [
        "Ancient Egyptian",
        "Greek",
        "Roman",
        "Persian"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "بنى المصريون القدماء أهرامات الجيزة خلال عصر الدولة القديمة.",
      "en": "Ancient Egyptians built the Giza pyramids during the Old Kingdom."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من كتب كتاب المقدمة؟",
      "en": "Who wrote the Muqaddimah?"
    },
    "options": {
      "ar": [
        "ابن رشد",
        "ابن خلدون",
        "ابن بطوطة",
        "الطبري"
      ],
      "en": [
        "Ibn Rushd",
        "Ibn Khaldun",
        "Ibn Battuta",
        "Al-Tabari"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "ألّف المؤرخ والفيلسوف ابن خلدون كتاب المقدمة.",
      "en": "The historian and philosopher Ibn Khaldun authored the Muqaddimah."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم يبلغ طول سباق الماراثون الرسمي تقريباً؟",
      "en": "What is the official distance of a marathon?"
    },
    "options": {
      "ar": [
        "21.1 كيلومتر",
        "30 كيلومتراً",
        "42.195 كيلومتراً",
        "50 كيلومتراً"
      ],
      "en": [
        "21.1 km",
        "30 km",
        "42.195 km",
        "50 km"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "المسافة الرسمية للماراثون هي 42.195 كيلومتراً.",
      "en": "The official marathon distance is 42.195 kilometers."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما مدة مباراة كرة القدم القياسية دون الوقت بدل الضائع؟",
      "en": "How long is a standard football match, excluding added time?"
    },
    "options": {
      "ar": [
        "60 دقيقة",
        "80 دقيقة",
        "90 دقيقة",
        "100 دقيقة"
      ],
      "en": [
        "60 minutes",
        "80 minutes",
        "90 minutes",
        "100 minutes"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "تتكون المباراة القياسية من شوطين مدة كل منهما 45 دقيقة.",
      "en": "A standard match has two 45-minute halves."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم أداة تسمى المضرب الريشي؟",
      "en": "Which sport uses a racket to hit a shuttlecock?"
    },
    "options": {
      "ar": [
        "الاسكواش",
        "الريشة الطائرة",
        "كرة الطاولة",
        "البيسبول"
      ],
      "en": [
        "Squash",
        "Badminton",
        "Table tennis",
        "Baseball"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تُستخدم المضارب لضرب الريشة فوق الشبكة في الريشة الطائرة.",
      "en": "Players use rackets to hit a shuttlecock over the net in badminton."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة إسبانيا؟",
      "en": "What is the capital of Spain?"
    },
    "options": {
      "ar": [
        "برشلونة",
        "مدريد",
        "إشبيلية",
        "فالنسيا"
      ],
      "en": [
        "Barcelona",
        "Madrid",
        "Seville",
        "Valencia"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "مدريد هي عاصمة إسبانيا.",
      "en": "Madrid is the capital of Spain."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة ألمانيا؟",
      "en": "What is the capital of Germany?"
    },
    "options": {
      "ar": [
        "ميونخ",
        "هامبورغ",
        "برلين",
        "فرانكفورت"
      ],
      "en": [
        "Munich",
        "Hamburg",
        "Berlin",
        "Frankfurt"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "برلين هي عاصمة ألمانيا.",
      "en": "Berlin is the capital of Germany."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة تركيا؟",
      "en": "What is the capital of Türkiye?"
    },
    "options": {
      "ar": [
        "إسطنبول",
        "أنقرة",
        "إزمير",
        "أنطاليا"
      ],
      "en": [
        "Istanbul",
        "Ankara",
        "Izmir",
        "Antalya"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أنقرة هي عاصمة تركيا.",
      "en": "Ankara is the capital of Türkiye."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة البرازيل؟",
      "en": "What is the capital of Brazil?"
    },
    "options": {
      "ar": [
        "ريو دي جانيرو",
        "ساو باولو",
        "برازيليا",
        "سلفادور"
      ],
      "en": [
        "Rio de Janeiro",
        "São Paulo",
        "Brasília",
        "Salvador"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "برازيليا هي العاصمة الاتحادية للبرازيل.",
      "en": "Brasília is Brazil's federal capital."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة باكستان؟",
      "en": "What is the capital of Pakistan?"
    },
    "options": {
      "ar": [
        "كراتشي",
        "لاهور",
        "إسلام آباد",
        "بيشاور"
      ],
      "en": [
        "Karachi",
        "Lahore",
        "Islamabad",
        "Peshawar"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "إسلام آباد هي عاصمة باكستان.",
      "en": "Islamabad is the capital of Pakistan."
    }
  },
  {
    "category": "geography",
    "q": {
      "ar": "ما عاصمة تايلاند؟",
      "en": "What is the capital of Thailand?"
    },
    "options": {
      "ar": [
        "بوكيت",
        "بانكوك",
        "تشيانغ ماي",
        "باتايا"
      ],
      "en": [
        "Phuket",
        "Bangkok",
        "Chiang Mai",
        "Pattaya"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "بانكوك هي عاصمة تايلاند.",
      "en": "Bangkok is the capital of Thailand."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الرمز الكيميائي للذهب؟",
      "en": "What is the chemical symbol for gold?"
    },
    "options": {
      "ar": [
        "Ag",
        "Au",
        "Fe",
        "Go"
      ],
      "en": [
        "Ag",
        "Au",
        "Fe",
        "Go"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يرمز Au إلى عنصر الذهب.",
      "en": "Au is the chemical symbol for gold."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما العضو الذي يساعد الإنسان على التنفس؟",
      "en": "Which organ helps humans breathe?"
    },
    "options": {
      "ar": [
        "القلب",
        "الرئتان",
        "المعدة",
        "الكبد"
      ],
      "en": [
        "Heart",
        "Lungs",
        "Stomach",
        "Liver"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقوم الرئتان بتبادل الأكسجين وثاني أكسيد الكربون.",
      "en": "The lungs exchange oxygen and carbon dioxide."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما القوة التي تجذب الأجسام نحو الأرض؟",
      "en": "What force pulls objects toward Earth?"
    },
    "options": {
      "ar": [
        "المغناطيسية",
        "الجاذبية",
        "الاحتكاك",
        "الكهرباء"
      ],
      "en": [
        "Magnetism",
        "Gravity",
        "Friction",
        "Electricity"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الجاذبية تجذب الأجسام نحو مركز الأرض.",
      "en": "Gravity pulls objects toward Earth's center."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الجزء الذي ينقل الماء من جذور النبات إلى أوراقه؟",
      "en": "Which plant tissue carries water from roots to leaves?"
    },
    "options": {
      "ar": [
        "اللحاء",
        "الخشب",
        "البذرة",
        "الزهرة"
      ],
      "en": [
        "Phloem",
        "Xylem",
        "Seed",
        "Flower"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "ينقل نسيج الخشب الماء والأملاح إلى أعلى النبات.",
      "en": "Xylem transports water and minerals upward through a plant."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الحالة التي يكون عليها الماء عند درجة التجمد؟",
      "en": "What state is water in when frozen?"
    },
    "options": {
      "ar": [
        "غاز",
        "سائل",
        "صلب",
        "بلازما"
      ],
      "en": [
        "Gas",
        "Liquid",
        "Solid",
        "Plasma"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يتحول الماء إلى الحالة الصلبة، أي الجليد، عند التجمد.",
      "en": "Water becomes a solid—ice—when it freezes."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي كوكب هو الأقرب إلى الشمس؟",
      "en": "Which planet is closest to the Sun?"
    },
    "options": {
      "ar": [
        "الزهرة",
        "عطارد",
        "الأرض",
        "المريخ"
      ],
      "en": [
        "Venus",
        "Mercury",
        "Earth",
        "Mars"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "عطارد هو أقرب كواكب المجموعة الشمسية إلى الشمس.",
      "en": "Mercury is the closest planet to the Sun."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما وحدة قياس درجة الحرارة في النظام الدولي؟",
      "en": "What is the SI unit of temperature?"
    },
    "options": {
      "ar": [
        "السيلسيوس",
        "الكلفن",
        "الفهرنهايت",
        "الجول"
      ],
      "en": [
        "Celsius",
        "Kelvin",
        "Fahrenheit",
        "Joule"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "الكلفن هو وحدة درجة الحرارة الأساسية في النظام الدولي.",
      "en": "The kelvin is the SI base unit of temperature."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "أي جزء من الأذن مسؤول أساساً عن السمع؟",
      "en": "Which part of the ear is primarily responsible for hearing?"
    },
    "options": {
      "ar": [
        "القوقعة",
        "القزحية",
        "القصبة الهوائية",
        "اللسان"
      ],
      "en": [
        "Cochlea",
        "Iris",
        "Trachea",
        "Tongue"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تحول القوقعة الاهتزازات إلى إشارات عصبية.",
      "en": "The cochlea converts vibrations into nerve signals."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما اسم أقرب مجرة كبيرة إلى درب التبانة؟",
      "en": "What is the nearest large galaxy to the Milky Way?"
    },
    "options": {
      "ar": [
        "مجرة المرأة المسلسلة",
        "مجرة المثلث",
        "مجرة سومبريرو",
        "مجرة الدوامة"
      ],
      "en": [
        "Andromeda Galaxy",
        "Triangulum Galaxy",
        "Sombrero Galaxy",
        "Whirlpool Galaxy"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "مجرة المرأة المسلسلة هي أقرب مجرة حلزونية كبيرة إلى درب التبانة.",
      "en": "The Andromeda Galaxy is the nearest large spiral galaxy to the Milky Way."
    }
  },
  {
    "category": "science",
    "q": {
      "ar": "ما الفيتامين المرتبط غالباً بصحة العظام وامتصاص الكالسيوم؟",
      "en": "Which vitamin is strongly associated with bone health and calcium absorption?"
    },
    "options": {
      "ar": [
        "فيتامين C",
        "فيتامين D",
        "فيتامين B1",
        "فيتامين K فقط"
      ],
      "en": [
        "Vitamin C",
        "Vitamin D",
        "Vitamin B1",
        "Vitamin K only"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يساعد فيتامين D الجسم على امتصاص الكالسيوم.",
      "en": "Vitamin D helps the body absorb calcium."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ماذا تعني CPU؟",
      "en": "What does CPU stand for?"
    },
    "options": {
      "ar": [
        "وحدة المعالجة المركزية",
        "وحدة الطاقة المركزية",
        "برنامج التحكم الرئيسي",
        "وحدة الاتصال الشخصي"
      ],
      "en": [
        "Central Processing Unit",
        "Central Power Unit",
        "Main Control Program",
        "Personal Communication Unit"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "CPU تعني وحدة المعالجة المركزية.",
      "en": "CPU stands for Central Processing Unit."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي لغة تُستخدم لبناء هيكل صفحات الويب؟",
      "en": "Which language is used to structure web pages?"
    },
    "options": {
      "ar": [
        "CSS",
        "HTML",
        "SQL",
        "Bash"
      ],
      "en": [
        "CSS",
        "HTML",
        "SQL",
        "Bash"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "HTML تحدد بنية ومحتوى صفحة الويب.",
      "en": "HTML defines the structure and content of a web page."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة نظام GPS؟",
      "en": "What is the purpose of GPS?"
    },
    "options": {
      "ar": [
        "ضغط الصور",
        "تحديد الموقع",
        "تنظيف الذاكرة",
        "تشفير البريد"
      ],
      "en": [
        "Compress images",
        "Determine location",
        "Clean memory",
        "Encrypt email"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يستخدم GPS إشارات الأقمار الصناعية لتحديد الموقع.",
      "en": "GPS uses satellite signals to determine location."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي جهاز يُستخدم لتوجيه البيانات بين الشبكات؟",
      "en": "Which device routes data between networks?"
    },
    "options": {
      "ar": [
        "الماسح الضوئي",
        "الموجّه Router",
        "السماعة",
        "لوحة المفاتيح"
      ],
      "en": [
        "Scanner",
        "Router",
        "Speaker",
        "Keyboard"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يوجه الموجّه حزم البيانات بين الشبكات.",
      "en": "A router forwards data packets between networks."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي امتداد يرتبط غالباً بملفات PDF؟",
      "en": "Which extension is commonly used for PDF documents?"
    },
    "options": {
      "ar": [
        ".pdf",
        ".mp4",
        ".wav",
        ".css"
      ],
      "en": [
        ".pdf",
        ".mp4",
        ".wav",
        ".css"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "امتداد PDF هو ‎.pdf.",
      "en": "The PDF file extension is .pdf."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما وظيفة كلمة المرور القوية؟",
      "en": "What is the purpose of a strong password?"
    },
    "options": {
      "ar": [
        "تسريع الإنترنت",
        "حماية الحساب من الوصول غير المصرح",
        "زيادة مساحة التخزين",
        "رفع دقة الصور"
      ],
      "en": [
        "Speed up the internet",
        "Protect an account from unauthorized access",
        "Increase storage",
        "Improve image resolution"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تجعل كلمة المرور القوية تخمين بيانات الدخول أصعب.",
      "en": "A strong password makes login credentials harder to guess."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "أي تقنية تُستخدم للدفع اللاتلامسي عبر الهاتف؟",
      "en": "Which technology is used for contactless payments by phone?"
    },
    "options": {
      "ar": [
        "NFC",
        "VGA",
        "FTP",
        "BIOS"
      ],
      "en": [
        "NFC",
        "VGA",
        "FTP",
        "BIOS"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تتيح NFC تبادل البيانات على مسافة قصيرة جداً.",
      "en": "NFC enables data exchange over very short distances."
    }
  },
  {
    "category": "technology",
    "q": {
      "ar": "ما المقصود بالذكاء الاصطناعي؟",
      "en": "What is artificial intelligence?"
    },
    "options": {
      "ar": [
        "أنظمة تنفذ مهاماً تتطلب عادةً ذكاءً بشرياً",
        "نوع من البطاريات",
        "لغة ترميز الصور",
        "شبكة كهرباء"
      ],
      "en": [
        "Systems performing tasks that usually require human intelligence",
        "A type of battery",
        "An image encoding language",
        "An electrical grid"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يشير الذكاء الاصطناعي إلى أنظمة تحاكي بعض القدرات المعرفية البشرية.",
      "en": "AI refers to systems that simulate some human cognitive abilities."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من بنى تاج محل؟",
      "en": "Who commissioned the Taj Mahal?"
    },
    "options": {
      "ar": [
        "أكبر",
        "شاه جهان",
        "أورنكزيب",
        "بابر"
      ],
      "en": [
        "Akbar",
        "Shah Jahan",
        "Aurangzeb",
        "Babur"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "أمر الإمبراطور المغولي شاه جهان ببناء تاج محل.",
      "en": "Mughal emperor Shah Jahan commissioned the Taj Mahal."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما الحضارة التي نشأت بين نهري دجلة والفرات؟",
      "en": "Which civilization arose between the Tigris and Euphrates rivers?"
    },
    "options": {
      "ar": [
        "حضارة بلاد الرافدين",
        "حضارة المايا",
        "حضارة الإنكا",
        "حضارة الإغريق"
      ],
      "en": [
        "Mesopotamian civilization",
        "Maya civilization",
        "Inca civilization",
        "Greek civilization"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "نشأت حضارات بلاد الرافدين في المنطقة الواقعة بين دجلة والفرات.",
      "en": "Mesopotamian civilizations developed between the Tigris and Euphrates."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من أول الخلفاء الراشدين؟",
      "en": "Who was the first of the Rashidun caliphs?"
    },
    "options": {
      "ar": [
        "عمر بن الخطاب",
        "أبو بكر الصديق",
        "عثمان بن عفان",
        "علي بن أبي طالب"
      ],
      "en": [
        "Umar ibn al-Khattab",
        "Abu Bakr al-Siddiq",
        "Uthman ibn Affan",
        "Ali ibn Abi Talib"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تولى أبو بكر الصديق الخلافة بعد وفاة النبي محمد.",
      "en": "Abu Bakr al-Siddiq became caliph after the Prophet Muhammad's death."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "في أي دولة تقع مدينة قرطاج الأثرية؟",
      "en": "In which modern country is the ancient city of Carthage?"
    },
    "options": {
      "ar": [
        "مصر",
        "تونس",
        "اليونان",
        "إيطاليا"
      ],
      "en": [
        "Egypt",
        "Tunisia",
        "Greece",
        "Italy"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "تقع آثار قرطاج قرب العاصمة التونسية.",
      "en": "The ruins of Carthage are near Tunisia's capital."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من رسم لوحة الموناليزا؟",
      "en": "Who painted the Mona Lisa?"
    },
    "options": {
      "ar": [
        "رافائيل",
        "ليوناردو دافنشي",
        "فان غوخ",
        "بيكاسو"
      ],
      "en": [
        "Raphael",
        "Leonardo da Vinci",
        "Van Gogh",
        "Picasso"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "رسم ليوناردو دافنشي لوحة الموناليزا.",
      "en": "Leonardo da Vinci painted the Mona Lisa."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم أول رحلة بشرية هبطت على القمر؟",
      "en": "What was the first crewed mission to land on the Moon?"
    },
    "options": {
      "ar": [
        "أبولو 8",
        "أبولو 11",
        "أبولو 13",
        "جيميني 4"
      ],
      "en": [
        "Apollo 8",
        "Apollo 11",
        "Apollo 13",
        "Gemini 4"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "هبطت أبولو 11 على القمر عام 1969.",
      "en": "Apollo 11 landed on the Moon in 1969."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "أي مدينة إيطالية اشتهرت ببرجها المائل؟",
      "en": "Which Italian city is famous for its leaning tower?"
    },
    "options": {
      "ar": [
        "روما",
        "بيزا",
        "ميلانو",
        "تورينو"
      ],
      "en": [
        "Rome",
        "Pisa",
        "Milan",
        "Turin"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يقع برج بيزا المائل في مدينة بيزا الإيطالية.",
      "en": "The Leaning Tower is in the Italian city of Pisa."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "ما اسم الكتابة القديمة التي استخدمها المصريون القدماء؟",
      "en": "What ancient writing system did Egyptians use?"
    },
    "options": {
      "ar": [
        "المسمارية",
        "الهيروغليفية",
        "اللاتينية",
        "السنسكريتية"
      ],
      "en": [
        "Cuneiform",
        "Hieroglyphs",
        "Latin",
        "Sanskrit"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "استخدم المصريون القدماء الكتابة الهيروغليفية.",
      "en": "Ancient Egyptians used hieroglyphic writing."
    }
  },
  {
    "category": "history",
    "q": {
      "ar": "من قاد الرحلة البحرية الأولى حول العالم التي أكملها طاقمه؟",
      "en": "Who led the first expedition to circumnavigate the globe, completed by his crew?"
    },
    "options": {
      "ar": [
        "كريستوفر كولومبوس",
        "فرديناند ماجلان",
        "جيمس كوك",
        "فاسكو دا غاما"
      ],
      "en": [
        "Christopher Columbus",
        "Ferdinand Magellan",
        "James Cook",
        "Vasco da Gama"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "قاد ماجلان الحملة التي أكمل طاقمها أول دوران موثق حول العالم.",
      "en": "Magellan led the expedition whose crew completed the first recorded circumnavigation."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد لاعبي فريق الكرة الطائرة داخل الملعب؟",
      "en": "How many players from one volleyball team are on court?"
    },
    "options": {
      "ar": [
        "5",
        "6",
        "7",
        "8"
      ],
      "en": [
        "5",
        "6",
        "7",
        "8"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يشارك ستة لاعبين من كل فريق داخل الملعب.",
      "en": "Six players from each volleyball team are on court."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة تُستخدم عصا الهوكي والقرص؟",
      "en": "In which sport are a stick and puck used?"
    },
    "options": {
      "ar": [
        "هوكي الجليد",
        "الكريكيت",
        "البيسبول",
        "الغولف"
      ],
      "en": [
        "Ice hockey",
        "Cricket",
        "Baseball",
        "Golf"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "يستخدم هوكي الجليد عصا للتحكم بالقرص.",
      "en": "Ice hockey uses a stick to control the puck."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد نقاط الفوز بالشوط في كرة الطائرة عادةً؟",
      "en": "How many points are usually needed to win a volleyball set?"
    },
    "options": {
      "ar": [
        "15",
        "21",
        "25",
        "30"
      ],
      "en": [
        "15",
        "21",
        "25",
        "30"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يفوز الفريق بالشوط عادةً عند بلوغ 25 نقطة مع فارق نقطتين.",
      "en": "A team usually wins a set at 25 points with a two-point lead."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما الرياضة التي تقام بطولتها الشهيرة في ويمبلدون؟",
      "en": "Which sport has its famous championship at Wimbledon?"
    },
    "options": {
      "ar": [
        "كرة القدم",
        "التنس",
        "الغولف",
        "الرجبي"
      ],
      "en": [
        "Football",
        "Tennis",
        "Golf",
        "Rugby"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "بطولة ويمبلدون من أشهر بطولات التنس.",
      "en": "Wimbledon is one of the best-known tennis championships."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "في أي رياضة يُستخدم مصطلح ضربة قاضية؟",
      "en": "In which sport is the term knockout commonly used?"
    },
    "options": {
      "ar": [
        "الملاكمة",
        "الرماية",
        "السباحة",
        "التنس"
      ],
      "en": [
        "Boxing",
        "Archery",
        "Swimming",
        "Tennis"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تُحسم بعض نزالات الملاكمة بالضربة القاضية.",
      "en": "Some boxing bouts are decided by a knockout."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما لون القميص الذي يرتديه متصدر طواف فرنسا؟",
      "en": "What color jersey does the Tour de France leader wear?"
    },
    "options": {
      "ar": [
        "الأخضر",
        "الأصفر",
        "الأحمر",
        "الأزرق"
      ],
      "en": [
        "Green",
        "Yellow",
        "Red",
        "Blue"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يرتدي متصدر الترتيب العام القميص الأصفر.",
      "en": "The overall race leader wears the yellow jersey."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "كم عدد لاعبي فريق البيسبول داخل الملعب دفاعياً؟",
      "en": "How many players are on the field for a baseball team on defense?"
    },
    "options": {
      "ar": [
        "7",
        "8",
        "9",
        "10"
      ],
      "en": [
        "7",
        "8",
        "9",
        "10"
      ]
    },
    "correct": 2,
    "explanation": {
      "ar": "يتكون الدفاع في البيسبول من تسعة لاعبين.",
      "en": "A baseball defense has nine players."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما الرياضة التي تستخدم فيها كلمة Birdie؟",
      "en": "In which sport is the term birdie used?"
    },
    "options": {
      "ar": [
        "الغولف",
        "كرة السلة",
        "السباحة",
        "المصارعة"
      ],
      "en": [
        "Golf",
        "Basketball",
        "Swimming",
        "Wrestling"
      ]
    },
    "correct": 0,
    "explanation": {
      "ar": "تعني Birdie تسجيل ضربة أقل من المعدل المحدد للحفرة في الغولف.",
      "en": "A birdie is one stroke under par on a golf hole."
    }
  },
  {
    "category": "sports",
    "q": {
      "ar": "ما المسافة القياسية لسباق 100 متر؟",
      "en": "What is the standard distance of the 100-meter sprint?"
    },
    "options": {
      "ar": [
        "50 متراً",
        "100 متر",
        "200 متر",
        "400 متر"
      ],
      "en": [
        "50 meters",
        "100 meters",
        "200 meters",
        "400 meters"
      ]
    },
    "correct": 1,
    "explanation": {
      "ar": "يبلغ طول سباق 100 متر مئة متر.",
      "en": "The 100-meter sprint is one hundred meters long."
    }
  }
];

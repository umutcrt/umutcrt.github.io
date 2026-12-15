// This coloring page stays in memory. Changing the site language preserves every stroke.
(() => {
  const words = {
  "en": {
    "title": "Color Luli",
    "tip": "Pick a crayon, then tap Luli.",
    "next": "Next crayons",
    "parts": [
      "Left wing",
      "Right wing",
      "Left horn",
      "Right horn",
      "Left ear",
      "Right ear",
      "Outfit",
      "Left arm",
      "Right arm",
      "Left shoe",
      "Right shoe",
      "Star",
      "Scarf",
      "Face",
      "Sparkle"
    ],
    "undo": "Undo",
    "clear": "Clear",
    "colors": [
      "Red",
      "Orange",
      "Yellow",
      "Green",
      "Turquoise",
      "Blue",
      "Purple",
      "Pink",
      "Salmon",
      "Peach",
      "Lemon yellow",
      "Mint green",
      "Light blue",
      "Lavender",
      "Lilac",
      "Blush pink",
      "Black",
      "Brown",
      "Gold",
      "White",
      "Rainbow",
      "Glitter",
      "Star",
      "Bubble"
    ]
  },
  "tr": {
    "title": "Luli’yi boya",
    "tip": "Bir kalem seç, sonra Luli’ye dokun.",
    "next": "Sonraki kalemler",
    "parts": [
      "Sol kanat",
      "Sağ kanat",
      "Sol boynuz",
      "Sağ boynuz",
      "Sol kulak",
      "Sağ kulak",
      "Kıyafet",
      "Sol kol",
      "Sağ kol",
      "Sol ayakkabı",
      "Sağ ayakkabı",
      "Yıldız",
      "Atkı",
      "Yüz",
      "Parıltı"
    ],
    "undo": "Geri al",
    "clear": "Temizle",
    "colors": [
      "Kırmızı",
      "Turuncu",
      "Sarı",
      "Yeşil",
      "Turkuaz",
      "Mavi",
      "Mor",
      "Pembe",
      "Somon",
      "Şeftali",
      "Limon sarısı",
      "Nane yeşili",
      "Açık mavi",
      "Lavanta",
      "Lila rengi",
      "Pudra",
      "Siyah",
      "Kahverengi",
      "Altın",
      "Beyaz",
      "Gökkuşağı",
      "Sim",
      "Yıldız",
      "Baloncuk"
    ]
  },
  "de": {
    "title": "Male Luli aus",
    "tip": "Wähle einen Stift und tippe auf Luli.",
    "next": "Nächste Stifte",
    "parts": [
      "Linker Flügel",
      "Rechter Flügel",
      "Linkes Horn",
      "Rechtes Horn",
      "Linkes Ohr",
      "Rechtes Ohr",
      "Kleidung",
      "Linker Arm",
      "Rechter Arm",
      "Linker Schuh",
      "Rechter Schuh",
      "Stern",
      "Schal",
      "Gesicht",
      "Glanz"
    ],
    "undo": "Rückgängig",
    "clear": "Leeren",
    "colors": [
      "Rot",
      "Orange",
      "Gelb",
      "Grün",
      "Türkis",
      "Blau",
      "Lila",
      "Rosa",
      "Lachsrosa",
      "Pfirsich",
      "Zitronengelb",
      "Mintgrün",
      "Hellblau",
      "Lavendel",
      "Flieder",
      "Puderrosa",
      "Schwarz",
      "Braun",
      "Gold",
      "Weiß",
      "Regenbogen",
      "Glitzer",
      "Stern",
      "Blase"
    ]
  },
  "fr": {
    "title": "Colorie Luli",
    "tip": "Choisis un crayon, puis touche Luli.",
    "next": "Crayons suivants",
    "parts": [
      "Aile gauche",
      "Aile droite",
      "Corne gauche",
      "Corne droite",
      "Oreille gauche",
      "Oreille droite",
      "Tenue",
      "Bras gauche",
      "Bras droit",
      "Chaussure gauche",
      "Chaussure droite",
      "Étoile",
      "Écharpe",
      "Visage",
      "Étincelle"
    ],
    "undo": "Annuler",
    "clear": "Effacer",
    "colors": [
      "Rouge",
      "Orange",
      "Jaune",
      "Vert",
      "Turquoise",
      "Bleu",
      "Violet",
      "Rose",
      "Saumon",
      "Pêche",
      "Jaune citron",
      "Vert menthe",
      "Bleu ciel",
      "Lavande",
      "Lilas",
      "Rose poudré",
      "Noir",
      "Marron",
      "Doré",
      "Blanc",
      "Arc-en-ciel",
      "Paillettes",
      "Étoile",
      "Bulle"
    ]
  },
  "es": {
    "title": "Colorea a Luli",
    "tip": "Elige un lápiz y toca a Luli.",
    "next": "Más lápices",
    "parts": [
      "Ala izquierda",
      "Ala derecha",
      "Cuerno izquierdo",
      "Cuerno derecho",
      "Oreja izquierda",
      "Oreja derecha",
      "Traje",
      "Brazo izquierdo",
      "Brazo derecho",
      "Zapato izquierdo",
      "Zapato derecho",
      "Estrella",
      "Bufanda",
      "Cara",
      "Destello"
    ],
    "undo": "Deshacer",
    "clear": "Borrar",
    "colors": [
      "Rojo",
      "Naranja",
      "Amarillo",
      "Verde",
      "Turquesa",
      "Azul",
      "Morado",
      "Rosa",
      "Salmón",
      "Melocotón",
      "Amarillo limón",
      "Verde menta",
      "Azul claro",
      "Lavanda",
      "Lila",
      "Rosa palo",
      "Negro",
      "Marrón",
      "Dorado",
      "Blanco",
      "Arcoíris",
      "Purpurina",
      "Estrella",
      "Burbuja"
    ]
  },
  "it": {
    "title": "Colora Luli",
    "tip": "Scegli una matita e tocca Luli.",
    "next": "Altre matite",
    "parts": [
      "Ala sinistra",
      "Ala destra",
      "Corno sinistro",
      "Corno destro",
      "Orecchio sinistro",
      "Orecchio destro",
      "Vestito",
      "Braccio sinistro",
      "Braccio destro",
      "Scarpa sinistra",
      "Scarpa destra",
      "Stella",
      "Sciarpa",
      "Viso",
      "Scintilla"
    ],
    "undo": "Annulla",
    "clear": "Cancella",
    "colors": [
      "Rosso",
      "Arancione",
      "Giallo",
      "Verde",
      "Turchese",
      "Blu",
      "Viola",
      "Rosa",
      "Salmone",
      "Pesca",
      "Giallo limone",
      "Verde menta",
      "Azzurro",
      "Lavanda",
      "Lilla",
      "Rosa cipria",
      "Nero",
      "Marrone",
      "Oro",
      "Bianco",
      "Arcobaleno",
      "Glitter",
      "Stella",
      "Bolla"
    ]
  },
  "ja": {
    "title": "ルリに色をぬろう",
    "tip": "色えんぴつを選んで、ルリをタップしよう。",
    "next": "次の色えんぴつ",
    "parts": [
      "左の翼",
      "右の翼",
      "左の角",
      "右の角",
      "左の耳",
      "右の耳",
      "服",
      "左うで",
      "右うで",
      "左のくつ",
      "右のくつ",
      "星",
      "マフラー",
      "顔",
      "きらめき"
    ],
    "undo": "もとにもどす",
    "clear": "けす",
    "colors": [
      "あか",
      "オレンジ",
      "きいろ",
      "みどり",
      "ターコイズ",
      "あお",
      "むらさき",
      "ピンク",
      "サーモンピンク",
      "ももいろ",
      "レモンいろ",
      "ミントグリーン",
      "みずいろ",
      "ラベンダー",
      "うすむらさき",
      "うすいピンク",
      "くろ",
      "ちゃいろ",
      "きんいろ",
      "しろ",
      "虹",
      "キラキラ",
      "星",
      "しゃぼんだま"
    ]
  },
  "ar": {
    "title": "لوّن لولي",
    "tip": "اختر قلمًا ثم المس لولي.",
    "next": "الأقلام التالية",
    "parts": [
      "الجناح الأيسر",
      "الجناح الأيمن",
      "القرن الأيسر",
      "القرن الأيمن",
      "الأذن اليسرى",
      "الأذن اليمنى",
      "الملابس",
      "الذراع اليسرى",
      "الذراع اليمنى",
      "الحذاء الأيسر",
      "الحذاء الأيمن",
      "النجمة",
      "الوشاح",
      "الوجه",
      "اللمعة"
    ],
    "undo": "تراجع",
    "clear": "مسح",
    "colors": [
      "أحمر",
      "برتقالي",
      "أصفر",
      "أخضر",
      "فيروزي",
      "أزرق",
      "بنفسجي",
      "وردي",
      "سلموني",
      "خوخي",
      "أصفر ليموني",
      "أخضر نعناعي",
      "أزرق فاتح",
      "خزامي",
      "بنفسجي فاتح",
      "وردي فاتح",
      "أسود",
      "بني",
      "ذهبي",
      "أبيض",
      "قوس قزح",
      "بريق",
      "نجمة",
      "فقاعة"
    ]
  },
  "ko": {
    "title": "룰리를 색칠해요",
    "tip": "색연필을 고른 다음 룰리를 눌러 보세요.",
    "next": "다음 색연필",
    "parts": [
      "왼쪽 날개",
      "오른쪽 날개",
      "왼쪽 뿔",
      "오른쪽 뿔",
      "왼쪽 귀",
      "오른쪽 귀",
      "옷",
      "왼팔",
      "오른팔",
      "왼쪽 신발",
      "오른쪽 신발",
      "별",
      "목도리",
      "얼굴",
      "반짝임"
    ],
    "undo": "실행 취소",
    "clear": "지우기",
    "colors": [
      "빨강",
      "주황",
      "노랑",
      "초록",
      "청록",
      "파랑",
      "보라",
      "분홍",
      "연어색",
      "복숭아색",
      "레몬색",
      "민트색",
      "하늘색",
      "라벤더색",
      "연보라",
      "연분홍색",
      "검은색",
      "갈색",
      "금색",
      "흰색",
      "무지개",
      "반짝임",
      "별",
      "비눗방울"
    ]
  },
  "ru": {
    "title": "Раскрась Лули",
    "tip": "Выбери карандаш и коснись Лули.",
    "next": "Другие карандаши",
    "parts": [
      "Левое крыло",
      "Правое крыло",
      "Левый рог",
      "Правый рог",
      "Левое ухо",
      "Правое ухо",
      "Костюм",
      "Левая рука",
      "Правая рука",
      "Левый ботинок",
      "Правый ботинок",
      "Звезда",
      "Шарф",
      "Лицо",
      "Искорка"
    ],
    "undo": "Отменить",
    "clear": "Очистить",
    "colors": [
      "Красный",
      "Оранжевый",
      "Жёлтый",
      "Зелёный",
      "Бирюзовый",
      "Синий",
      "Фиолетовый",
      "Розовый",
      "Лососевый",
      "Персиковый",
      "Лимонный",
      "Мятный",
      "Голубой",
      "Лавандовый",
      "Сиреневый",
      "Нежно-розовый",
      "Чёрный",
      "Коричневый",
      "Золотой",
      "Белый",
      "Радуга",
      "Блёстки",
      "Звезда",
      "Пузырь"
    ]
  },
  "hi": {
    "title": "लूली को रंगो",
    "tip": "एक पेंसिल चुनो, फिर लूली को छुओ।",
    "next": "अगली पेंसिलें",
    "parts": [
      "बायाँ पंख",
      "दायाँ पंख",
      "बायाँ सींग",
      "दायाँ सींग",
      "बायाँ कान",
      "दायाँ कान",
      "पोशाक",
      "बायाँ हाथ",
      "दायाँ हाथ",
      "बायाँ जूता",
      "दायाँ जूता",
      "तारा",
      "मफ़लर",
      "चेहरा",
      "चमक"
    ],
    "undo": "पिछला हटाएँ",
    "clear": "मिटाएँ",
    "colors": [
      "लाल",
      "नारंगी",
      "पीला",
      "हरा",
      "फ़िरोज़ी",
      "नीला",
      "बैंगनी",
      "गुलाबी",
      "सैल्मन गुलाबी",
      "आड़ू",
      "नींबू पीला",
      "पुदीना हरा",
      "हल्का नीला",
      "लैवेंडर",
      "हल्का बैंगनी",
      "हल्का गुलाबी",
      "काला",
      "भूरा",
      "सुनहरा",
      "सफ़ेद",
      "इंद्रधनुष",
      "चमकी",
      "तारा",
      "बुलबुला"
    ]
  },
  "zh": {
    "title": "给露莉涂色",
    "tip": "选一支彩色铅笔，再轻点露莉。",
    "next": "下一组彩色铅笔",
    "parts": [
      "左翅膀",
      "右翅膀",
      "左角",
      "右角",
      "左耳",
      "右耳",
      "衣服",
      "左臂",
      "右臂",
      "左鞋",
      "右鞋",
      "星星",
      "围巾",
      "脸",
      "闪光"
    ],
    "undo": "撤销",
    "clear": "清空",
    "colors": [
      "红色",
      "橙色",
      "黄色",
      "绿色",
      "青绿色",
      "蓝色",
      "紫色",
      "粉色",
      "鲑粉色",
      "蜜桃色",
      "柠檬黄",
      "薄荷绿",
      "浅蓝色",
      "薰衣草紫",
      "丁香紫",
      "浅粉色",
      "黑色",
      "棕色",
      "金色",
      "白色",
      "彩虹",
      "闪粉",
      "星星",
      "泡泡"
    ]
  }
};
  const crayons = ["#ff545e", "#ff9637", "#ffda37", "#77d84a", "#27d5be", "#4395ff", "#985bf3", "#ff73bf", "#fd9690", "#ffbc88", "#fff498", "#a3f3c9", "#9fdfff", "#b4aeff", "#e0b7ff", "#ffc7db", "#202034", "#995939", "#e6ad28", "#ffffff", "#ff5582", "#4395ff", "#985bf3", "#ff73bf"];
  const patterns = ['rainbow', 'glitter', 'stars', 'bubbles'];
  const root = document.getElementById('color-luli');
  const find = selector => root.querySelector(selector);
  const parts = Array.from(root.querySelectorAll('[data-part]'));
  const next = find('.paint-next');
  const undo = find('.paint-undo');
  const reset = find('.paint-reset');
  const history = [];
  let paint = parts.map(() => null);
  let chosen = 0;
  let language;
  function label(el, name) {
    el.setAttribute('aria-label', name);
    el.title = name;
  }
  const buttons = Array.from({ length: 8 }, (_, column) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<span aria-hidden="true"><i></i><b>' + (column + 1) + '</b></span>';
    button.addEventListener('click', () => select(chosen - chosen % 8 + column));
    find('.paint-pens').append(button);
    return button;
  });
  function select(id) {
    chosen = id;
    const row = Math.floor(id / 8);
    const page = (row + 1) + ' / 3';
    next.querySelector('b').textContent = page;
    label(next, language.next + ' · ' + page);
    buttons.forEach((button, column) => {
      const index = row * 8 + column;
      button.style.setProperty('--wax', crayons[index]);
      button.dataset.effect = index < 20 ? '' : patterns[index - 20];
      button.setAttribute('aria-pressed', String(index === id));
      label(button, (column + 1) + ' · ' + language.colors[index]);
    });
  }
  function draw() {
    parts.forEach((part, i) => {
      const id = paint[i];
      const fill = id === null ? '#fff' : id < 20 ? crayons[id] : 'url(#luli-' + patterns[id - 20] + ')';
      part.setAttribute('fill', fill);
      part.setAttribute('aria-label', language.parts[i] + (id === null ? '' : ', ' + language.colors[id]));
      // Keep facial details and outlines visible even on black.
      part.classList.toggle('dark-wax', id === 16);
    });
    undo.disabled = history.length === 0;
    reset.disabled = paint.every(value => value === null);
  }
  function remember() {
    if (history.length === 100) history.shift();
    history.push(paint.slice());
  }
  function fill(i) {
    if (paint[i] === chosen) return;
    remember();
    paint[i] = chosen;
    draw();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      parts[i].animate?.([{filter: 'brightness(1.55)'}, {filter: 'brightness(1)'}], {duration: 230});
    }
  }
  parts.forEach((part, i) => {
    part.setAttribute('role', 'button');
    part.setAttribute('tabindex', '0');
    part.addEventListener('click', () => fill(i));
    part.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!e.repeat) fill(i);
      }
    });
  });
  next.addEventListener('click', () => select((chosen + 8) % crayons.length));
  undo.addEventListener('click', () => {
    if (history.length) { paint = history.pop(); draw(); }
  });
  reset.addEventListener('click', () => {
    remember();
    paint.fill(null);
    draw();
  });
  function translate() {
    language = words[document.documentElement.lang] || words.en;
    find('#paint-heading').textContent = language.title;
    find('#paint-tip').textContent = language.tip;
    label(undo, language.undo);
    label(reset, language.clear);
    select(chosen);
    draw();
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  root.hidden = false;
})();

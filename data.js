/* بيانات المتجر — كل الأسعار والمنتجات مأخوذة من منشورات صفحة سيلا مول للمفروشات */
const STORE = {
  name: "سيلا مول للمفروشات",
  phone: "+201008142391",
  phoneDisplay: "+20 10 08142391",
  address: "ميدان محمود خليل الحصري، قسم أول ٦ أكتوبر، الجيزة",
  facebook: "https://www.facebook.com/selamall22",
  tiktok: "https://www.tiktok.com/@sela_mall"
};

const CATEGORIES = [
  { id: "all",      name: "كل المعروضات", icon: "◆" },
  { id: "bride",    name: "بكجات عروسة",  icon: "👰" },
  { id: "bedding",  name: "مفارش وبطاطين", icon: "🛏️" },
  { id: "kids",     name: "أطقم أطفال",   icon: "🧸" },
  { id: "mattress", name: "مراتب",        icon: "🛌" },
  { id: "towels",   name: "فوط",          icon: "🧺" },
  { id: "furniture",name: "غرف وأنتريهات", icon: "🛋️" }
];

const OFFERS = [
  {
    tag: "عرض الكمية",
    title: "عرض الـ110 قطعة",
    price: 55000,
    old: 70000,
    note: "من 25/12 لحد 1/1 — والعرض على الكمية المحدودة."
  },
  {
    tag: "تجهيز عروسة",
    title: "بكدج العروسة الكامل",
    price: 21000,
    old: 28500,
    note: "العرض مستمر لمدة 35 يوم — اسأل عن محتويات البكدج المتاحة."
  },
  {
    tag: "خصم",
    title: "علب فوط تركي",
    priceText: "خصم 20%",
    note: "خصم على أي علبة فوط تركي لحد 30/12 — بسعر الجملة."
  }
];

const PRODUCTS = [
  {
    id: "bride-bundle",
    name: "بكدج العروسة الكامل",
    cat: "bride",
    catName: "بكجات عروسة",
    img: "images/p08.jpg",
    price: 21000,
    old: 28500,
    badge: "عرض",
    desc: "تجهيز عروسة كامل من معروضات المعرض — أطقم مفروشات مغلفة جاهزة.",
    feats: ["العرض مستمر 35 يوم", "جملة وقطاعي", "اسأل عن محتويات البكدج المتاحة"]
  },
  {
    id: "wholesale-sets",
    name: "أطقم مفروشات جاهزة",
    cat: "bride",
    catName: "بكجات عروسة",
    img: "images/p10.jpg",
    price: null,
    badge: "جملة",
    desc: "أطقم مفروشات مغلفة جاهزة للبيع — متوفرة جملة وقطاعي.",
    feats: ["مغلفة وجاهزة", "كميات للجملة", "السعر على الطلب"]
  },
  {
    id: "dining-set",
    name: "طقم سفرة",
    cat: "furniture",
    catName: "غرف وأنتريهات",
    img: "images/p11.jpg",
    price: null,
    badge: "",
    desc: "طقم سفرة خشب مع كراسي منجّدة — من معروضات المعرض.",
    feats: ["من معروضات المعرض", "السعر على الطلب"]
  },
  {
    id: "sofa-set",
    name: "ركنة / طقم أنتريه",
    cat: "furniture",
    catName: "غرف وأنتريهات",
    img: "images/p12.jpg",
    price: null,
    badge: "",
    desc: "طقم أنتريه بقماش بيج — من معروضات المعرض.",
    feats: ["من معروضات المعرض", "السعر على الطلب"]
  },
  {
    id: "floral-sheet",
    name: "مفرش سرير مشجر",
    cat: "bedding",
    catName: "مفارش وبطاطين",
    img: "images/p04.jpg",
    price: null,
    badge: "",
    desc: "مفرش سرير بتصميم ورد مشجر — من معروضاتنا.",
    feats: ["تصميم مشجر", "مقاسات متعددة على الطلب"]
  },
  {
    id: "quilted-cover",
    name: "كوفرتة مبطّنة",
    cat: "bedding",
    catName: "مفارش وبطاطين",
    img: "images/p01.jpg",
    price: null,
    badge: "",
    desc: "كوفرتة/لحاف مبطّن بتصميم مخطّط — مناسب لليالي الشتاء.",
    feats: ["مبطّنة", "ألوان متعددة"]
  },
  {
    id: "blanket",
    name: "بطانية شتوية",
    cat: "bedding",
    catName: "مفارش وبطاطين",
    img: "images/p05.jpg",
    price: null,
    badge: "بسعر المصنع",
    desc: "بطانية شتوية بسعر المصنع — من البطاطين اللي عليها طلب.",
    feats: ["بسعر المصنع", "مقاسات متعددة"]
  },
  {
    id: "wrapped-sheet",
    name: "مفرش سرير مغلف",
    cat: "bedding",
    catName: "مفارش وبطاطين",
    img: "images/p09.jpg",
    price: null,
    badge: "",
    desc: "مفرش سرير مغلف بألوان مختلفة — جاهز للبيع.",
    feats: ["مغلف", "ألوان متعددة"]
  },
  {
    id: "kids-quilt",
    name: "مفرش قطيفة أطفال",
    cat: "kids",
    catName: "أطقم أطفال",
    img: "images/p02.jpg",
    price: null,
    badge: "",
    desc: "مفرش قطيفة أطفال بتصميم غزلان — من مفارش الشتاء.",
    feats: ["قطيفة شتوية", "تصميم أطفال"]
  },
  {
    id: "kids-sheet",
    name: "طقم ملاية أطفال",
    cat: "kids",
    catName: "أطقم أطفال",
    img: "images/p03.jpg",
    price: null,
    badge: "",
    desc: "طقم ملاية أطفال بتصميم غزلان — من أطقم الشتاء.",
    feats: ["طقم كامل", "تصميم أطفال"]
  },
  {
    id: "mattress",
    name: "مرتبة",
    cat: "mattress",
    catName: "مراتب",
    img: "images/p06.jpg",
    price: null,
    badge: "",
    desc: "مرتبة مبطنة — اسأل عن المقاسات المتاحة.",
    feats: ["مبطنة", "مقاسات مختلفة على الطلب"]
  },
  {
    id: "towels",
    name: "طقم فوط",
    cat: "towels",
    catName: "فوط",
    img: "images/p07.jpg",
    price: null,
    badge: "خصم 20%",
    desc: "فوط بألوان مختلفة — خصم 20% على علب الفوط التركي لحد 30/12.",
    feats: ["خصم 20% لحد 30/12", "بسعر الجملة", "ألوان متعددة"]
  }
];

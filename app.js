/* ==============================
      DATA STORE
============================== */
const DEFAULT_IMAGE = "img/default.jpg";
const DEFAULT_ENERGY ="energydrink/COD_RED_STAWBERRT.jpeg"

const CATEGORY_ICONS = {
  cold: "icons/cold.png",
  hot: "icons/hot.png",
  milkshake: "icons/milkshake.png",
  energy: "icons/energy.png",
  juice: "icons/juice.png",
  tea: "icons/tea.png",
  cake: "icons/cake.png",
};
const LOGOS = {
  en: "icons/Refeosso_en.png",  
  ar: "icons/Refeosso_ar.png"
};
const DATA = {
  lang: "en",
  en: { items: {} },
  ar: { items: {} },
};

// 1. THIS WAS LIKELY MISSING OR BROKEN
const UI_TEXT = {
  en: {
    shopName: "Refresso Cafe",
    topTitle: "Top Picks",
    menuTitle: "Menu",
    currency: "SAR",
  },
  ar: {
    shopName: "ريفريسو كافيه",
    topTitle: "الأكثر طلباً",
    menuTitle: "القائمة",
    currency: "ريال",
  },
};

// 2. THIS IS THE MEMORY VARIABLE
let currentActiveCategory = null;

/* ==============================
      MENU ITEMS DATA
   (Paste your long DATA lists here)
============================== */
DATA.en.items = {
  cold: [
    { name: "Ice Cappuccino", small: 12, large: 15, kcal: "130-330", img: "coldDrinks/ICE_CAPPUCINO.jpeg", },
    { name: "Cocunut mocha", small: "-", large: 15, kcal: "130-330", img: "coldDrinks/COCUNUT_MOCHA.jpeg", },
    { name: "Ice Mocha", small: 14, large: 16, kcal: "146-330", img: "coldDrinks/ICE_MOCHA.jpeg" },
    { name: "Ice Mocha Latte", small: 14, large: 16, kcal: "160-390", img: "coldDrinks/ICE_MOCHA_LATTE.jpeg" },
    { name: "Ice White Mocha", small: 15, large: 17, kcal: "180-370", img: "coldDrinks/ICE_WHITE_MOCHA.jpeg" },
    { name: "Ice White Mocha Shaken", small: 15, large: 17, kcal: "180-390", img: "coldDrinks/ICE_WHITE_MOCHA.jpeg" },
    { name: "Ice Latte", small: 12, large: 15, kcal: "130-270", img: "coldDrinks/ICE_LATTE.jpeg" },
    { name: "Ice Toffee Coffee", small: 15, large: 17, kcal: "145-224", img: "coldDrinks/ICE_TOFFEE_COFFEE.jpeg" },
    {
      name: "Ice Caramel Macchiato",
      small: 15,
      large: 17,
      kcal: "200-360",
      img: "coldDrinks/ICE_CARAMEL_MACCHITO.Jpeg",
    },
    { name: "Pistachio Latte", small: 15, large: 17, kcal: "170-320", img: "coldDrinks/PISTACHIO_LATTE.jpeg" },
    { name: "Ice Coffee Dream", small: 13, large: 15, kcal: "180-300", img: "coldDrinks/ICE_COFFEE_DREAM.jpeg" },
    {
      name: "Ice Muddy Mocha",
      small: 17,
      large: 20,
      kcal: "266-350",
      img: "coldDrinks/ICE_MUDDY_MOCHA.jpeg",    
    },
    { name: "Ice Frappuccio", small: 14, large: 17, kcal: "260-380", img: "coldDrinks/ICE_FRAPPUCCIO.jpeg" },
    { name: "Ice Mocha Frappuccio", small: 14, large: 17, kcal: "260-380", img: "coldDrinks/ICE_MOCHA_FRAPPUCIO.jpeg" },
    {
      name: "Ice Strawberry Frappuccio",
      small: 14,
      large: 17,
      kcal: "260-380",
      img: "coldDrinks/ICE_STAWBEERY_FRAPPPUCCIO.jpeg",
    },
    {
      name: "Ice Caramel Frappuccio",
      small: 15,
      large: 17,
      kcal: "280-370",
      img: "coldDrinks/ICE_CARAMEL_FRAPPUCCINO.jpeg",
    },
    {
      name: "Ice Strawberry Mocha Latte",
      small: 15,
      large: 17,
      kcal: "180-370",
      img: "coldDrinks/ICE_STRAWBERRY_MOCHA_LATTE.jpeg",
    },
    {
      name: "Ice Spanish Latte",
      small: 14,
      large: 17,
      kcal: "180-270",
      img: "coldDrinks/ICE_SPANISH_LATTE.jpeg", 
    },
    { name: "Ice Chocolate", small: 12, large: 15, kcal: "180-270", img: "coldDrinks/ICE_CHOCALATE.jpeg" },
    { name: "Ice Americano Coffee", small: 11, large: 13, kcal: "5-80", img: "coldDrinks/ICE_AMERICANO_COFFE.jpeg" },
    { name: "Coffee Today", small: 11, large: 13, kcal: "28", img: "coldDrinks/AMERICAN_COFFEE.jpeg" },
    { name: "Ice Vanilla", small: 14, large: 16, kcal: "110-140", img: "coldDrinks/ICE_VANNILLA.jpeg" },
    { name: "Ice Tea", small: 10, large: 12, kcal: "35-64", img: "coldDrinks/ICE_TEA.jpeg" },
  ],
  hot: [
    { name: "Cappuccino", small: 10, large: 13, kcal: "58-150", img: "hotDrinks/CAPPUCINO.jpeg", top: true },
    { name: "Macchiato", small: 13, large: 15, kcal: "70-190", img: "hotDrinks/MACCHIATO.jpeg" },
    { name: "Caramel Macchiato", small: 12, large: 14, kcal: "159-190", img: "hotDrinks/CARAMEL_MACCHITO.jpeg" },
    { name: "Coffee Toffee", small: 12, large: 14, kcal: "150-190", img: "hotDrinks/COFFEE_TOFFEE.jpeg" },
    { name: "Coffee Latte", small: 12, large: 14, kcal: "150-190", img: "hotDrinks/COFFEE_LATTE.jpeg" },
    { name: "Toffee Latte", small: 12, large: 14, kcal: "158-270", img: "hotDrinks/TOFFEE_LATTE.jpeg" },
    { name: "Spanish Latte", small: 13, large: 15, kcal: "180-300", img: "hotDrinks/SPANISH_LATTE.jpeg", top: true   },
    { name: "Pistachio Latte", small: 14, large: 15, kcal: "160-270", img: "hotDrinks/PISTACHIO_LATTE.jpeg",top: true  },
    { name: "Caramel Latte", small: 12, large: 14, kcal: "170-270", img: "hotDrinks/CARAMEL_LATTE.jpeg" },
    { name: "Vanilla Latte", small: 12, large: 14, kcal: "158-270", img: "hotDrinks/VANNILA_LATTE.jpeg" },
    { name: "Flat White", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/FLAT_WHITE.jpeg" },
    { name: "Mocha White", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/MOCHA_WHITE.jpeg" },
    { name: "Mochaccino", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/MOCHACCINO.jpeg" },
    { name: "Mocha", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/MOTCHA.jpeg" },
    { name: "Espresso", small: 9, large: 11, kcal: "5-15", img: "hotDrinks/ESPRESSO.jpeg" },
    { name: "Espresso Con Panna", small: 12, large: 14, kcal: "50-110", img: "hotDrinks/ESPRESSO_CON_PANNA.jpg" },
    { name: "Turkish Coffee", small: 8, large: 12, kcal: "38-55", img: "hotDrinks/TURKISH_COFFEE.jpeg" },
    { name: "Turkish Coffee & Milk", small: 12, large: 14, kcal: "58-120", img: "hotDrinks/TURKISH_COFFEE_MILK.jpeg" },
    { name: "French Coffee", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/FRENCH_COFFEE.jpeg" },
    { name: "American Coffee", small: 8, large: 10, kcal: "10-15", img: "hotDrinks/AMERICAN_COFFEE.jpeg" },
    {
      name: "American Coffee & Milk",
      small: 12,
      large: 14,
      kcal: "80-150",
      img: "hotDrinks/AMERICAN_COFFEE_WITH_MILK.jpeg",
    },
    { name: "Arabic Coffee", small: 12, large: 14, kcal: "25-50", img: "hotDrinks/ARAB_COFFEE.jpeg" },
    { name: "Cortado", small: 12, large: 14, kcal: "80-140", img: "hotDrinks/CORATDO.jpeg" },
    { name: "Americano", small: 8, large: 10, kcal: "10-15", img: "hotDrinks/AMERICANO.jpeg" },
    { name: "V60", small: 10, large: 12, kcal: "10-20", img: "hotDrinks/V60.jpeg" ,top: true},
    { name: "Nescafe", small: 8, large: 10, kcal: "60-80", img: "hotDrinks/NESCAFE.jpeg" },
    { name: "Hot Chocolate", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/HOT_CHOCALTE.jpeg" },

    { name: "Coffee Today", small: 8, large: 10, kcal: "28" },

    { name: "Karkade", small: 5, large: 8, kcal: "38-55", img: "hotDrinks/KARKADE.jpeg" },

    { name: "Matcha", small: 12, large: 14, kcal: "58-80" },
    { name: "Italian Coffee", small: 12, large: 14, kcal: "50-80", img: "hotDrinks/ITALIAN_COFFEE.jpeg" },
  ],
  milkshake: [
    { name: "Vanilla Milkshake", small: 14, large: 17, kcal: "350-450", img: "milkshakes/VANILA_MILKSHAKES.jpeg" },
    { name: "Chocolate Milkshake", small: 14, large: 17, kcal: "450-600", img: "milkshakes/COOKIE_MILKSHAKES.jpeg" },
    { name: "Lotus Milkshake", small: 14, large: 17, kcal: "520-650", img: "milkshakes/LOTUS_SHAKE.jpeg" },
    { name: "Oreo Milkshake", small: 14, large: 17, kcal: "470-600", img: "milkshakes/OREO.jpeg",top:true },
    { name: "Snickers Milkshake", small: 14, large: 17, kcal: "470-650", img: "milkshakes/SNICKERS_SHAKES.jpeg" },
    { name: "Kitkat Milkshake", small: 14, large: 17, kcal: "475-640", img: "milkshakes/KITKAT_SHAKE.jpeg" },
    { name: "Cookie Milkshake", small: 14, large: 17, kcal: "470-640", img: "milkshakes/COOKIE_MILKSHAKES.jpeg" },
    { name: "Kinders Milkshake", small: 14, large: 17, kcal: "475-640", img: "milkshakes/KINDER_SHAKE.jpeg" },
    { name: "Boundary Milkshake", small: 14, large: 17, kcal: "470-640", img: "milkshakes/BOUNDARY_MILKSHAE.jpeg" },
    { name: "Mango Milkshake", small: 14, large: 17, kcal: "380-520", img: "milkshakes/MANGO.jpeg" },
    { name: "Strawberry Milkshake", small: 14, large: 17, kcal: "380-520", img: "milkshakes/STAWBERRY_MILKSHAE.jpeg" },
  ],
  energy: [
    { name: "Code Red Strawberry", small: 10, large: 15, kcal: "183-247", img: "energydrink/COD_RED_STAWBERRT.jpeg" },
    { name: "Code Red Raspberry", small: 10, large: 15, kcal: "182-267", img: "energydrink/RASBERRY.jpeg" },
    { name: "Code Red Blue Raspberry", small: 10, large: 15, kcal: "190-300", img: "energydrink/BLUE_RASBERRY.jpeg" },
    { name: "Code Red Black Raspberry", small: 10, large: 15, kcal: "197-265", img: "energydrink/BLACK_RASBERRY.jpeg",top:true },
    { name: "Code Red Watermelon", small: 10, large: 15, kcal: "160-263", img: "energydrink/WATERMELON.jpeg" },
    { name: "Code Red Cherry", small: 10, large: 15, kcal: "190-260", img: "energydrink/CHERRY.jpeg" },

    { name: "Code Red Grenade", small: 10, large: 15, kcal: "150-263" ,img:DEFAULT_ENERGY},
    { name: "Code Red Mojito", small: 10, large: 15, kcal: "183-247",img:DEFAULT_ENERGY },

    { name: "7UP Mojito Flavors", small: 10, large: 15, kcal: "140-190", img: "energydrink/7UP_MOJITO.jpeg" },

    { name: "Bison Strawberry", small: 15, large: 17, kcal: "145-190",img:DEFAULT_ENERGY },
    { name: "Bison Blue Raspberry", small: 15, large: 17, kcal: "182-230",img:DEFAULT_ENERGY },
    { name: "Moussy Coffee", small: 10, large: 12, kcal: "120-140", img: "energydrink/MOUSSY_COFFEE.jpeg" },
    { name: "Red Bull Blue Raspberry", small: 20, large: null, kcal: "110", img: "energydrink/BLUE_RASBERRY.jpeg" },
    { name: "Red Bull Strawberry", small: 20, large: null, kcal: "110", img: "energydrink/COD_RED_STAWBERRT.jpeg" },
    { name: "Red Bull Red Cherry", small: 20, large: null, kcal: "110", img: "energydrink/CHERRY.jpeg" },
  ],
  juice: [
    { name: "Orange Juice", small: 10, large: 13, kcal: "45-80", img: "freshJuice/ORANGE_JUICE.jpeg" },
    { name: "Mango Juice", small: 10, large: 13, kcal: "110-150", img: "freshJuice/MANGO_JUICE.jpeg" },
    { name: "Lemon & Mint Juice", small: 10, large: 13, kcal: "35-60", img: "freshJuice/LEMON_JUICE.jpeg" },
    { name: "Pineapple Juice", small: 10, large: 13, kcal: "110-130", img: "freshJuice/PINEAPPLE_JUICE.jpeg" },
    { name: "Cocktail Juice", small: 10, large: 13, kcal: "80-120", img: "freshJuice/COCKTAIL.jpeg" },
    { name: "French Juice", small: 10, large: 13, kcal: "80-110", img: "freshJuice/FRENCH_JUICE.jpeg" },
    { name: "Avocado Juice", small: 10, large: 13, kcal: "180-260", img: "freshJuice/AVACADO.jpeg" },
    { name: "Kiwi Juice", small: 10, large: 13, kcal: "60-100", img: "freshJuice/KIWI JUICE.jpeg" },
    { name: "Watermelon Juice", small: 10, large: 13, kcal: "30-70", img: "freshJuice/WAERMELON .jpeg" },
    { name: "Banana & Milk Juice", small: 10, large: 13, kcal: "130-180", img: "freshJuice/BANANA_JUICE.jpeg" },
    { name: "Apple Juice", small: 10, large: 13, kcal: "50-80", img: "freshJuice/ORANGE_JUICE.jpeg" },
    { name: "Strawberry Juice", small: 10, large: 13, kcal: "80-120", img: "freshJuice/APPLE_JUICE.jpeg" },
    { name: "Water Bottle", small: "", large: "", kcal: "-", img: "freshJuice/WATER.jpeg" },
  ],
  tea: [
    { name: "Karak Tea", small: 5, large: 7, kcal: "90-140",img: "tea/KARAK_TEA.jpeg" },
    { name: "Adeni Tea", small: 6, large: 8, kcal: "90-140" ,img: "tea/ADENI_TEA.jpeg"},
    { name: "English Tea", small: 4, large: 6, kcal: "5-20",img: "tea/ENGLISH_TEA.jpeg" },
    { name: "Green Tea", small: 4, large: 6, kcal: "5-20",img: "tea/GREEN_TEA.jpeg" },
    { name: "Moroccan Tea", small: 5, large: 7, kcal: "10-40" ,img: "tea/MOROCCAN _TEA.jpeg"},
    { name: "Yanson Tea", small: 4, large: 6, kcal: "5-20" ,img: "tea/YAANSON_TEA.jpeg"},
    { name: "Ginger Lemon", small: 5, large: 7, kcal: "10-40" ,img: "tea/GINGER_LEOMN.jpeg"},
    
    
    { name: "Tea With Milk", small: 5, large: 7, kcal: "50-100" },
    { name: "Tea", small: 3, large: 5, kcal: "2-10" },
    { name: "Ginger With Milk", small: 6, large: 8, kcal: "50-100"},
    { name: "Tea With Lemon", small: 4, large: 6, kcal: "5-20" },

    { name: "Tai Tea", small: 4, large: 6, kcal: "10-40",img: "tea/TAIF_TEA.jpeg" },
    
    { name: "Black Coffee", small: 4, large: 6, kcal: "5-20"},

    { name: "Hot Milk", small: 4, large: 6, kcal: "80-140",img: "tea/MILK.jpeg" },
  ],
  cake: [
    { name: "Croissant", small: 7, kcal: "320",img: "snacks/CROSSIANT.jpeg" },
    { name: "Cookies", small: 5, kcal: "250",img: "snacks/COOKIES.jpeg" },
    { name: "Muffin", small: 6, kcal: "350" ,img: "snacks/MUFFIN.jpeg"},
    { name: "Donut", small: 5, kcal: "190",img: "snacks/DONUT.jpeg" },
    { name: "Souffle", small: 12, kcal: "450",img: "snacks/SOUFFFLE.jpeg" },
    { name: "Cheescake ", small: 17, kcal: "550",img: "snacks/CHEES_CAKE.png" },
    { name: "Pancake", small: 14, kcal: "550",img: "snacks/PAN_CAKE.jpeg" },
    { name: "Waffle", small: 15, kcal: "291",img: "snacks/WAFFLE.jpeg" },
  ],
};
DATA.ar.items = {
  cold: [
    { name: "كابتشينو مثلج", small: 12, large: 15, kcal: "130-330", img: "coldDrinks/ICE_CAPPUCINO.jpeg",  },
    { name: "موكا جوز الهند", small: "-", large: 15, kcal: "130-330", img: "coldDrinks/COCUNUT_MOCHA.jpeg", },
    { name: "أيس موكا", small: 14, large: 16, kcal: "146-330", img: "coldDrinks/ICE_MOCHA.jpeg" },
    { name: "أيس موكا لاتيه", small: 14, large: 16, kcal: "160-390", img: "coldDrinks/ICE_MOCHA_LATTE.jpeg" },
    { name: "أيس وايت موكا", small: 15, large: 17, kcal: "180-370", img: "coldDrinks/ICE_WHITE_MOCHA.jpeg" },
    { name: "أيس وايت موكا شيكن", small: 15, large: 17, kcal: "180-390", img: "coldDrinks/ICE_WHITE_MOCHA.jpeg" },
    { name: "أيس لاتيه", small: 12, large: 15, kcal: "130-270", img: "coldDrinks/ICE_LATTE.jpeg" },
    { name: "أيس كراميل ماكياتو", small: 15, large: 17, kcal: "200-360", img: "coldDrinks/ICE_CARAMEL_MACCHITO.Jpeg" },
    { name: "قهوة توفي مثلجة", small: 15, large: 17, kcal: "145-224", img: "coldDrinks/ICE_TOFFEE_COFFEE.jpeg" },
    { name: "لاتيه فستق", small: 15, large: 17, kcal: "170-320", img: "coldDrinks/PISTACHIO_LATTE.jpeg" },
    { name: "قهوة الحلم المثلجة", small: 13, large: 15, kcal: "180-300", img: "coldDrinks/ICE_COFFEE_DREAM.jpeg" },
    {
      name: "أيس موكا موحل",
      small: 17,
      large: 20,
      kcal: "266-350",
      img: "coldDrinks/ICE_MUDDY_MOCHA.jpeg",
    },
    { name: "أيس فرابوتشينو", small: 14, large: 17, kcal: "260-380", img: "coldDrinks/ICE_FRAPPUCCIO.jpeg" },
    { name: "أيس موكا فرابوتشينو", small: 14, large: 17, kcal: "260-380", img: "coldDrinks/ICE_MOCHA_FRAPPUCIO.jpeg" },
    {
      name: "أيس فراولة فرابوتشينو",
      small: 14,
      large: 17,
      kcal: "260-380",
      img: "coldDrinks/ICE_STAWBEERY_FRAPPPUCCIO.jpeg",
    },
    {
      name: "أيس كراميل فرابوتشينو",
      small: 15,
      large: 17,
      kcal: "280-370",
      img: "coldDrinks/ICE_CARAMEL_FRAPPUCCINO.jpeg",
    },
    {
      name: "أيس لاتيه موكا الفراولة",
      small: 15,
      large: 17,
      kcal: "180-370",
      img: "coldDrinks/ICE_STRAWBERRY_MOCHA_LATTE.jpeg",
    },
    { name: "شوكولاتة مثلجة", small: 12, large: 15, kcal: "180-270", img: "coldDrinks/ICE_CHOCALATE.jpeg" },
    {
      name: "أيس سبانيش لاتيه",
      small: 14,
      large: 17,
      kcal: "180-270",
      img: "coldDrinks/ICE_SPANISH_LATTE.jpeg",   
    },
    { name: "قهوة امريكانو مثلجة", small: 11, large: 13, kcal: "5-80", img: "coldDrinks/ICE_AMERICANO_COFFE.jpeg" },
    { name: "قهوة اليوم", small: 11, large: 13, kcal: "28", img: "coldDrinks/COFFEE_TODAY.jpeg" },
    { name: "فانيلا مثلجة", small: 14, large: 16, kcal: "110-140", img: "coldDrinks/ICE_VANNILLA.jpeg" },
    { name: "شاي مثلج", small: 10, large: 12, kcal: "35-64", img: "coldDrinks/ICE_TEA.jpeg" },
  ],
  hot: [
    { name: "كابتشينو", small: 10, large: 13, kcal: "58-150", img: "hotDrinks/CAPPUCINO.jpeg", top: true },
    { name: "ماكياتو", small: 13, large: 15, kcal: "70-190", img: "hotDrinks/MACCHIATO.jpeg" },
    { name: "كراميل ماكياتو", small: 12, large: 14, kcal: "159-190", img: "hotDrinks/CARAMEL_MACCHITO.jpeg" },
    { name: "قهوة توفي", small: 12, large: 14, kcal: "150-190", img: "hotDrinks/COFFEE_TOFFEE.jpeg" },
    { name: "قهوة لاتيه", small: 12, large: 14, kcal: "150-190", img: "hotDrinks/COFFEE_LATTE.jpeg" },
    { name: "توفي لاتيه", small: 12, large: 14, kcal: "158-270", img: "hotDrinks/TOFFEE_LATTE.jpeg" },
    { name: "سبانيش لاتيه", small: 13, large: 15, kcal: "180-300", img: "hotDrinks/SPANISH_LATTE.jpeg", top: true  },
    { name: "بستاشيو لاتيه", small: 14, large: 15, kcal: "160-270", img: "hotDrinks/PISTACHIO_LATTE.jpeg",top: true  },
    { name: "كراميل لاتيه", small: 12, large: 14, kcal: "170-270", img: "hotDrinks/CARAMEL_LATTE.jpeg" },
    { name: "فانيلا لاتيه", small: 12, large: 14, kcal: "158-270", img: "hotDrinks/VANNILA_LATTE.jpeg" },
    { name: "فلات وايت", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/FLAT_WHITE.jpeg" },
    { name: "موكا وايت", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/MOCHA_WHITE.jpeg" },
    { name: "موكا كابتشينو", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/MOCHACCINO.jpeg" },
    { name: "موكا", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/MOTCHA.jpeg" },
    { name: "إسبريسو", small: 9, large: 11, kcal: "5-15", img: "hotDrinks/ESPRESSO.jpeg" },
    { name: "إسبريسو كون بانا", small: 12, large: 14, kcal: "50-110", img: "hotDrinks/ESPRESSO.jpeg" },
    { name: "قهوة تركية", small: 8, large: 12, kcal: "38-55", img: "hotDrinks/TURKISH_COFFEE.jpeg" },
    { name: "قهوة تركية بالحليب", small: 12, large: 14, kcal: "58-120", img: "hotDrinks/TURKISH_COFFEE_MILK.jpeg" },
    { name: "قهوة فرنسية", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/FRENCH_COFFEE.jpeg" },
    { name: "قهوة امريكية", small: 8, large: 10, kcal: "10-15", img: "hotDrinks/AMERICAN_COFFEE.jpeg" },
    {
      name: "قهوة امريكية بالحليب",
      small: 12,
      large: 14,
      kcal: "80-150",
      img: "hotDrinks/AMERICAN_COFFEE_WITH_MILK.jpeg",
    },
    { name: "قهوة عربية", small: 12, large: 14, kcal: "25-50", img: "hotDrinks/ARAB_COFFEE.jpeg" },
    { name: "كورتادو", small: 12, large: 14, kcal: "80-140", img: "hotDrinks/CORATDO.jpeg" },
    { name: "أمريكانو", small: 8, large: 10, kcal: "10-15", img: "hotDrinks/AMERICANO.jpeg" },
    { name: "في 60", small: 10, large: 12, kcal: "10-20", img: "hotDrinks/V60.jpeg",top: true },
    { name: "نسكافيه", small: 8, large: 10, kcal: "60-80", img: "hotDrinks/NESCAFE.jpeg" },
    { name: "هوت شوكولاتة", small: 12, large: 14, kcal: "180-270", img: "hotDrinks/HOT_CHOCALTE.jpeg" },
    { name: "قهوة اليوم", small: 8, large: 10, kcal: "28" },
    { name: "كركديه", small: 5, large: 8, kcal: "38-55", img: "hotDrinks/KARKADE.jpeg" },
    { name: "ماتشا", small: 12, large: 14, kcal: "58-80" },
    { name: "قهوة ايطالية", small: 12, large: 14, kcal: "50-80", img: "hotDrinks/ITALIAN_COFFEE.jpeg" },
  ],
  milkshake: [
    { name: "ميلك شيك فانيلا", small: 14, large: 17, kcal: "350-450", img: "milkshakes/VANILA_MILKSHAKES.jpeg" },
    { name: "ميلك شيك شوكولاتة", small: 14, large: 17, kcal: "450-600", img: "milkshakes/COOKIE_MILKSHAKES.jpeg " },
    { name: "ميلك شيك لوتس", small: 14, large: 17, kcal: "520-650", img: "milkshakes/LOTUS_SHAKE.jpeg" },
    { name: "ميلك شيك اوريو", small: 14, large: 17, kcal: "470-600", img: "milkshakes/OREO.jpeg",top:true },
    { name: "ميلك شيك سنيكرز", small: 14, large: 17, kcal: "470-650", img: "milkshakes/SNICKERS_SHAKES.jpeg" },
    { name: "ميلك شيك كيتكات", small: 14, large: 17, kcal: "475-640", img: "milkshakes/KITKAT_SHAKE.jpeg" },
    { name: "ميلك شيك كوكيز", small: 14, large: 17, kcal: "470-640", img: "milkshakes/COOKIE_MILKSHAKES.jpeg" },
    { name: "ميلك شيك كيندرز", small: 14, large: 17, kcal: "475-640", img: "milkshakes/KINDER_SHAKE.jpeg" },
    { name: "ميلك شيك باونتي", small: 14, large: 17, kcal: "470-640", img: "milkshakes/BOUNDARY_MILKSHAE.jpeg" },
    { name: "ميلك شيك مانجو", small: 14, large: 17, kcal: "380-520", img: "milkshakes/MANGO.jpeg" },
    { name: "ميلك شيك فراولة", small: 14, large: 17, kcal: "380-520", img: "milkshakes/STAWBERRY_MILKSHAE.jpeg" },
  ],
  energy: [
    { name: "كود رد فراولة", small: 10, large: 15, kcal: "183-247", img: "energydrink/COD_RED_STAWBERRT.jpeg" },
    { name: "كود رد توت", small: 10, large: 15, kcal: "182-267", img: "energydrink/RASBERRY.jpeg" },
    { name: "كود رد توت أزرق", small: 10, large: 15, kcal: "190-300", img: "energydrink/BLUE_RASBERRY.jpeg" },
    { name: "كود رد بلاك راسبري", small: 10, large: 15, kcal: "197-265", img: "energydrink/BLACK_RASBERRY.jpeg" },
    { name: "كود رد بطيخ", small: 10, large: 15, kcal: "160-263", img: "energydrink/WATERMELON.jpeg" },
    { name: "كود رد كرز", small: 10, large: 15, kcal: "190-260", img: "energydrink/CHERRY.jpeg" },
    { name: "كود رد رمان", small: 10, large: 15, kcal: "150-263",img:DEFAULT_ENERGY },
    { name: "كود رد موهيتو", small: 10, large: 15, kcal: "183-247" ,img:DEFAULT_ENERGY},
    { name: "٧ اب موهيتو", small: 10, large: 15, kcal: "140-190", img: "energydrink/7UP_MOJITO.jpeg" },
    { name: "بيسون فراولة", small: 15, large: 17, kcal: "145-190",img:DEFAULT_ENERGY },
    { name: "بيسون توت أزرق", small: 15, large: 17, kcal: "182-230" ,img:DEFAULT_ENERGY},
    { name: "موسي قهوة", small: 10, large: 12, kcal: "120-140", img: "energydrink/MOUSSY_COFFEE.jpeg" },
    { name: "ريد بول توت أزرق", small: 20, kcal: "110", img: "energydrink/BLUE_RASBERRY.jpeg" },
    { name: "ريد بول فراولة", small: 20, kcal: "110", img: "energydrink/COD_RED_STAWBERRT.jpeg" },
    { name: "ريد بول كرز أحمر", small: 20, kcal: "110", img: "energydrink/CHERRY.jpeg" },
  ],
  juice: [
    { name: "عصير برتقال", small: 10, large: 13, kcal: "45-80", img: "freshJuice/ORANGE_JUICE.jpeg" },
    { name: "عصير مانجو", small: 10, large: 13, kcal: "110-150", img: "freshJuice/MANGO_JUICE.jpeg" },
    { name: "ليمون بالنعناع", small: 10, large: 13, kcal: "35-60", img: "freshJuice/LEMON_JUICE.jpeg" },
    { name: "عصير اناناس", small: 10, large: 13, kcal: "110-130", img: "freshJuice/PINEAPPLE_JUICE.jpeg" },
    { name: "عصير كوكتيل", small: 10, large: 13, kcal: "80-120", img: "freshJuice/COCKTAIL.jpeg" },
    { name: "عصير فرنسي", small: 10, large: 13, kcal: "80-110", img: "freshJuice/FRENCH_JUICE.jpeg" },
    { name: "عصير افوكادو", small: 10, large: 13, kcal: "180-260", img: "freshJuice/AVACADO.jpeg" },
    { name: "عصير كيوي", small: 10, large: 13, kcal: "60-100", img: "freshJuice/KIWI JUICE.jpeg" },
    { name: "عصير بطيخ", small: 10, large: 13, kcal: "30-70", img: "freshJuice/WAERMELON .jpeg" },
    { name: "عصير موز بالحليب", small: 10, large: 13, kcal: "130-180", img: "freshJuice/BANANA_JUICE.jpeg" },
    { name: "عصير تفاح", small: 10, large: 13, kcal: "50-80", img: "freshJuice/ORANGE_JUICE.jpeg" },
    { name: "عصير فراولة", small: 10, large: 13, kcal: "80-120", img: "freshJuice/APPLE_JUICE.jpeg" },
    { name:" زجاجة ماء", small: "", large: "", kcal: "-", img: "freshJuice/WATER.jpeg" },
  ],
  tea: [
    { name: "شاي كرك", small: 5, large: 7, kcal: "90-140",img: "tea/KARAK_TEA.jpeg" },
    { name: "شاي عدني", small: 6, large: 8, kcal: "90-140",img: "tea/ADENI_TEA.jpeg" },
    { name: "شاي انجليزي", small: 4, large: 6, kcal: "5-20",img: "tea/ENGLISH_TEA.jpeg" },
    { name: "شاي اخضر", small: 4, large: 6, kcal: "5-20",img: "tea/GREEN_TEA.jpeg" },
    { name: "شاي مغربي", small: 5, large: 7, kcal: "10-40",img: "tea/MOROCCAN _TEA.jpeg" },
    { name: "شاي ينسون", small: 4, large: 6, kcal: "5-20",img: "tea/YAANSON_TEA.jpeg" },
    { name: "زنجبيل بالليمون", small: 5, large: 7, kcal: "10-40",img: "tea/GINGER_LEOMN.jpeg" },

    { name: "شاي بالحليب", small: 5, large: 7, kcal: "50-100" },
    { name: "شاي", small: 3, large: 5, kcal: "2-10" },
    { name: "زنجبيل بالحليب", small: 6, large: 8, kcal: "50-100" },
    { name: "شاي بالليمون", small: 4, large: 6, kcal: "5-20" },
    { name: "شاي التاي", small: 4, large: 6, kcal: "10-40",img: "tea/TAIF_TEA.jpeg" },
    { name: "قهوة سوداء", small: 4, large: 6, kcal: "5-20" },
    { name: "حليب ساخن", small: 4, large: 6, kcal: "80-140",img: "tea/MILK.jpeg" },
  ],
  cake: [
    { name: "كرواسون", small: 7, kcal: "320",img: "snacks/CROSSIANT.jpeg" },
    { name: "كوكيز", small: 5, kcal: "250",img: "snacks/COOKIES.jpeg" },
    { name: "مافن", small: 6, kcal: "350" ,img: "snacks/MUFFIN.jpeg"},
    { name: "دونات", small: 5, kcal: "190",img: "snacks/DONUT.jpeg"  },
    { name: "سوفليه", small: 12, kcal: "450",img: "snacks/SOUFFFLE.jpeg" },
    { name: "كعكة الجبن",mall: 17, kcal: "550",img: "snacks/CHEES_CAKE.png" },
    { name: "بان كيك", small: 14, kcal: "550",img: "snacks/PAN_CAKE.jpeg" },
    { name: "وافل", small: 15, kcal: "291" ,img: "snacks/WAFFLE.jpeg"},
  ],
};

/* ==============================
      RENDER FUNCTIONS
============================== */

function setLanguage(lang) {
  DATA.lang = lang;

  // Update Direction
  document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  // Update Static Headers
  if (document.getElementById("shopName")) document.getElementById("shopName").innerText = UI_TEXT[lang].shopName;
  if (document.getElementById("topTitle")) document.getElementById("topTitle").innerText = UI_TEXT[lang].topTitle;
  if (document.getElementById("categoryTitle"))
    document.getElementById("categoryTitle").innerText = UI_TEXT[lang].menuTitle;

  // --- UPDATE DYNAMIC LOGO ---
  const logoImg = document.getElementById("pageLogo");
  if (logoImg) {
    logoImg.src = LOGOS[lang];
  }
  // Re-render lists
  renderCategories();
  renderTopPicks();

  // Refresh the open category if one is open
  if (currentActiveCategory) {
    openCategory(currentActiveCategory);
  } else {
    document.getElementById("menu-list").innerHTML = "";
  }
}

function renderCategories() {
  const container = document.getElementById("categories");
  container.innerHTML = "";

  const items = DATA[DATA.lang].items;

  // Check if items exist to prevent crash
  if (!items) return;

  Object.keys(items).forEach((cat) => {
    container.innerHTML += `
      <div class="category-card" onclick="openCategory('${cat}')">
        <img src="${CATEGORY_ICONS[cat] || "icons/default.png"}" class="cat-icon"/>
        <p>${formatCategoryName(cat)}</p>
      </div>
    `;
  });
}

function renderTopPicks() {
  const container = document.getElementById("topItems");
  container.innerHTML = "";
  const cur = UI_TEXT[DATA.lang].currency;

  const allCats = DATA[DATA.lang].items;
  if (!allCats) return;

  Object.keys(allCats).forEach((cat) => {
    allCats[cat].forEach((item, i) => {
      if (!item.top) return;
      const imgPath = item.img ? `img/${item.img}` : DEFAULT_IMAGE;
      container.innerHTML += `
        <div class="item-card">
     <img src="${imgPath}" class="item-img" onerror="this.src='${DEFAULT_IMAGE}'"/>
          <div>          
            <h3>${item.name}</h3>
            <p class="price">
              ${item.small ? `S: ${item.small} <small>${cur}</small>` : ""}
              ${item.large ? ` | L: ${item.large} <small>${cur}</small>` : ""}
            </p>
          </div>
        </div>
      `;
    });
  });
}

function openCategory(cat) {
  // Save selection
  currentActiveCategory = cat;

  const container = document.getElementById("menu-list");

  // SAFELY GET CURRENCY
  const cur = UI_TEXT[DATA.lang].currency;

  container.innerHTML = `<h2>${formatCategoryName(cat)}</h2>`;

  const list = DATA[DATA.lang].items[cat];

  if (list) {
    list.forEach((item, i) => {
      const imgPath = item.img ? `img/${item.img}` : DEFAULT_IMAGE;

      container.innerHTML += `
        <div class="item-card">
          <img src="${imgPath}" class="item-img" onerror="this.src='${DEFAULT_IMAGE}'"/>
          <div class="info" style="width: 100%;">
            <h3>${item.name}</h3>
            <p class="price">
              ${item.small ? `S: ${item.small} <small>${cur}</small>` : ""}
              ${item.large ? ` | L: ${item.large} <small>${cur}</small>` : ""}
              ${item.kcal ? `<br><span style="color:#888; font-size:11px;">${item.kcal} kcal</span>` : ""}
            </p>
          </div>
        </div>
      `;
    });
  }

  container.scrollIntoView({ behavior: "smooth" });
}

function formatCategoryName(cat) {
  const names = {
    cold: DATA.lang === "ar" ? "مشروبات باردة" : "Cold Drinks",
    hot: DATA.lang === "ar" ? "مشروبات ساخنة" : "Hot Drinks",
    milkshake: DATA.lang === "ar" ? "ميلك شيك" : "Milkshake",
    energy: DATA.lang === "ar" ? "مشروبات الطاقة" : "Energy Drinks",
    juice: DATA.lang === "ar" ? "عصائر" : "Fresh Juice",
    tea: DATA.lang === "ar" ? "شاي" : "Tea",
    cake: DATA.lang === "ar" ? "كعك" : "Cakes",
  };
  return names[cat] || cat;
}

window.onload = () => {
  // Ensure we start fresh
  setLanguage("en");
};

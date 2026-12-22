"use strict";

const other = "רעיון אחר";

const modes = {
  date: {
    label: "דייטים",
    caption: "משהו לנסות בדייט הבא, או לשמור לפעם שמתחשק לצאת.",
    questions: [
      { id: "when", category: "תזמון", title: "מתי ניפגש?", options: ["ארוחת בוקר", "צהריים", "אחר הצהריים", "ארוחת ערב", "לילה מאוחר", "מתי שמסתדר"] },
      { id: "activity", category: "פעילות", title: "מה בא לנו לעשות?", multiple: true, options: ["טיול בטבע", "ארוחה וסרט", "מוזיאון או אקווריום", "יום ליד המים", "חדר בריחה", "סדנה זוגית", "לשחזר דייט ישן", "קלף הפתעה - רועי בוחר", other] },
      { id: "food", category: "אוכל", title: "מה מתחשק לאכול?", multiple: true, options: ["תאילנדי", "המבורגר וצ׳יפס", "ברביקיו", "דגים", "סטייק", "הודי", "איטלקי", "קפה וקינוח", "הבחירה של רועי", other] },
      { id: "fancy", category: "רמת חגיגיות", title: "כמה משקיעים בלוק?", options: ["פיג׳מה", "בגדי ספורט", "יומיומי ונוח", "קצת להתלבש", "להתגנדר ולהתיפייף", "כאילו אנחנו בסרט של ג׳יימס בונד"] },
      { id: "greeting", category: "קבלת פנים", title: "איך מתחילים את הדייט?", options: ["נפנוף מרחוק", "קידה קטנה והנהון ויקטוריאני", "לחיצת יד רשמית", "חיבוק", "נשיקות באוויר", "כיף"] },
      { id: "transport", category: "הגעה", title: "איך מגיעים?", options: ["רועי אוסף אותי", "נגיע כל אחד בנפרד", "נלך יחד מהבית", "נחליט בהמשך"], extra: { showFor: "רועי אוסף אותי", label: "איפה נוח לאסוף? אפשר להשאיר ריק.", placeholder: "נקודת מפגש" }, hintFor: { "נגיע כל אחד בנפרד": "נעדכן על היעד לפחות שעתיים לפני הדייט." } },
      { id: "note", category: "בקשה מיוחדת", title: "משהו קטן שאנחנו צריכים לדעת לפני?", hint: "מתחילים להתרגש....!", placeholder: "למשל, לשמור מקום לקינוח או להביא שכבה חמה." }
    ],
    ideas: [
      ["הליכה לתצפית ופיקניק", "בוחרים שביל מעגלי של כשעה עם תצפית באמצע, מביאים שמיכה ותרמוס ועוצרים לשבת בנוף.", "טיול בטבע"],
      ["ארוחה וקומדיה בקולנוע", "פותחים בארוחה שאפשר לאכול בנחת ובוחרים מראש קומדיה קלילה להקרנה שאחריה.", "ארוחה וסרט"],
      ["משימת צילום במוזיאון", "הולכים לתערוכת צילום. כל אחד בוחר תמונה שהשני היה תולה בבית, ואז בודקים אם קלעתם.", "מוזיאון או אקווריום"],
      ["הליכה יחפים לאורך החוף", "בוחרים קטע חוף שקט, הולכים חצי שעה על קו המים ופורשים שמיכה לעצירה עם לימונדה.", "יום ליד המים"],
      ["חדר בריחה בסגנון שוד מוזיאון", "מזמינים חדר שמתאים לזוג ומחלקים תפקידים. אחד סורק את החדר והשני שומר על סדר הרמזים.", "חדר בריחה"],
      ["סדנת קרמיקה זוגית", "כל אחד מכין ספל לשני ובוחר צבע שיזכיר לו את הערב.", "סדנה זוגית"],
      ["לשחזר את הדייט הראשון", "חוזרים לנקודת המפגש הראשונה ומשחזרים תמונה משם. אם המקום רחוק, מכינים בבית פלייליסט מהתקופה ופותחים את התמונות הישנות.", "לשחזר דייט ישן"],
      ["דייט מעטפה", "רועי כותב פתק אחד עם מיני גולף ופתק שני עם ערב משחקי ארקייד. ליאורה שולפת אחד, והוא מתכנן את הערב.", "קלף הפתעה - רועי בוחר"],
      ["סיבוב בוקר בשוק", "אחרי ארוחת הבוקר עוברים בין הדוכנים וכל אחד בוחר פרי שהשני עוד לא טעם.", null, "ארוחת בוקר"]
    ]
  },
  friends: {
    label: "ערבי שותפים",
    caption: "הערבים הקטנים של הבית, גם כשיש כוח רק לשעה.",
    questions: [
      { id: "energy", category: "רמת אנרגיה", title: "כמה כוח יש לנו הערב?", options: ["ספה בלבד", "קצת כוח לזוז", "בא לנו להשקיע", "נתחיל ונראה"] },
      { id: "where", category: "מיקום", title: "איפה בא לנו להעביר את הערב?", options: ["בסלון", "במטבח", "סיבוב בשכונה", "בבית קפה קרוב", "איפה שיוצא"] },
      { id: "activity", category: "פעילות", title: "מה עושים ביחד?", multiple: true, options: ["סרט או פרק בסדרה", "משחק קופסה או קלפים", "מבשלים ביחד", "פלייליסט וסיפורים", "חידון מצחיק", "הליכת ערב", "הגרלה מהבנק", other] },
      { id: "snacks", category: "נשנושים", title: "מה מניחים על השולחן?", multiple: true, options: ["פופקורן או חטיפים", "משהו מתוק", "פיצה או משלוח", "מה שכבר יש בבית", "תה ושוקולד", other] },
      { id: "duration", category: "משך הערב", title: "כמה זמן יש לנו?", options: ["חצי שעה", "שעה", "שעתיים", "בלי שעון"] },
      { id: "note", category: "בקשה קטנה", title: "מה יעשה לנו טוב הערב?", placeholder: "למשל, בלי טלפונים לפרק אחד, או שמישהו אחר יבחר מה רואים." }
    ],
    ideas: [
      ["פרק ופופקורן", "כל אחד מציע פרק אחד. מטילים מטבע ומתקדמים ישר לספה.", "סרט או פרק בסדרה"],
      ["אליפות קלפים", "שלושה סיבובים של משחק קצר. המנצח בוחר מה פותחים לנשנוש.", "משחק קופסה או קלפים"],
      ["תחרות טוסט", "כל אחד מאלתר טוסט ממה שיש בבית, ואז מחליפים חצאים.", "מבשלים ביחד"],
      ["שלושה שירים", "כל אחד משמיע שיר מהתיכון, שיר של עכשיו ושיר שהשני חייב להכיר.", "פלייליסט וסיפורים"],
      ["חידון דירה", "ממציאים חמש שאלות משעשעות על ההרגלים והזיכרונות שלנו מהבית.", "חידון מצחיק"],
      ["סיבוב בלי מסלול", "יוצאים לחצי שעה. בכל פנייה האדם השני מחליט לאן ממשיכים.", "הליכת ערב"],
      ["בית קפה בסלון", "מכינים שתייה חמה, מניחים את הטלפונים בצד וכל אחד מספר משהו קטן מהיום שלו."]
    ]
  }
};

function dish(title, source, url, linkLabel = "למתכון") {
  return { title, source, url, linkLabel };
}

const dishesByTime = {
  "ארוחת בוקר": [
    dish("פנקייקים עם פירות יער ויוגורט", "Running with Spoons",
      "https://www.runningwithspoons.com/blueberry-banana-greek-yogurt-pancakes/"),
    dish("סנדוויצ׳ונים עם ברי, סלק, דבש וצ׳ילי", "House & Garden",
      "https://www.houseandgarden.co.uk/recipe/beetroot-melted-brie-on-toast", "למתכון בסיס")
  ],
  "צהריים": [
    dish("קערת אורז עם סלמון, אבוקדו ואדממה", "Barley & Sage",
      "https://www.barleyandsage.com/salmon-rice-bowls/", "למתכון בסיס"),
    dish("פיתה עם פלאפל, כרוב סגול וטחינה לימונית", "The Mediterranean Dish",
      "https://www.themediterraneandish.com/how-to-make-falafel/", "למתכון בסיס")
  ],
  "אחר הצהריים": [
    dish("טוסט גבינת עיזים עם אגסים ודבש", "Good Food",
      "https://www.bbcgoodfood.com/recipes/goats-cheese-pear-walnut-tartines", "למתכון בסיס"),
    dish("קפה קר ועוגת תפוזים", "RecipeTin Eats",
      "https://www.recipetineats.com/flourless-orange-cake/", "למתכון בסיס")
  ],
  "ארוחת ערב": [
    dish("פילה דניס בתנור עם לימון ותפוחי אדמה", "Great British Chefs",
      "https://www.greatbritishchefs.com/recipes/baked-sea-bream-new-potatoes-olives-preserved-lemons-recipe"),
    dish("רביולי ריקוטה ותרד בחמאת מרווה", "GialloZafferano",
      "https://www.giallozafferano.com/recipes/Ricotta-and-spinach-ravioli-with-butter-and-sage.html")
  ],
  "לילה מאוחר": [
    dish("טוסט מוצרלה ופסטו עם עגבניות צלויות", "I Heart Naptime",
      "https://www.iheartnaptime.net/grilled-caprese-sandwich/", "למתכון בסיס"),
    dish("עוגיית שוקולד חמה עם גלידת וניל", "King Arthur Baking",
      "https://www.kingarthurbaking.com/recipes/chocolate-chip-skillet-cookie-recipe", "למתכון בסיס")
  ],
  "מתי שמסתדר": [
    dish("שקשוקה עם פטה וחלה קלויה", "Cookie and Kate",
      "https://cookieandkate.com/foolproof-shakshuka-recipe/", "למתכון בסיס"),
    dish("כריך מוצרלה, עגבניות ופסטו", "Cookie and Kate",
      "https://cookieandkate.com/caprese-sandwich-recipe/")
  ]
};

const dishesByFood = {
  "תאילנדי": {
    main: dish("פאד תאי עם טופו, בוטנים וליים", "Minimalist Baker",
      "https://minimalistbaker.com/easy-tofu-pad-thai/"),
    breakfast: dish("חביתה תאילנדית עם אורז יסמין, בצל ירוק וליים", "Hot Thai Kitchen",
      "https://www.youtube.com/watch?v=F-B_hPCTtQo", "למתכון בסיס בווידאו")
  },
  "המבורגר וצ׳יפס": {
    main: dish("בורגר שעועית שחורה עם צ׳יפס בטטה", "Sally’s Baking Addiction",
      "https://sallysbakingaddiction.com/best-black-bean-burgers/", "למתכון בסיס"),
    breakfast: dish("בריוש עם ביצה, קציצת תפוחי אדמה וגבינה", "Turano Baking",
      "https://turano.com/product/hashbrown-egg-breakfast-sandwich/", "למתכון בסיס")
  },
  "ברביקיו": {
    main: dish("שיפודי סלמון בזיגוג ברביקיו עם תירס צלוי", "OUR HOMES",
      "https://www.ourhomes.ca/home/barbecued-salmon-skewers", "למתכון בסיס"),
    breakfast: dish("טוסט עם תירס על הגריל, אבוקדו וביצה", "Feel Good Foodie",
      "https://feelgoodfoodie.net/recipe/avocado-toast-with-egg-3-ways/", "למתכון בסיס")
  },
  "דגים": {
    main: dish("פילה דניס צרוב עם סלסת לימון ועשבי תיבול", "My Gluten Free Guide",
      "https://www.mygfguide.com/pan-fried-bream-with-lemon-caper-butter-sauce/", "למתכון בסיס"),
    breakfast: dish("בייגל סלמון מעושן עם גבינת שמנת, מלפפון ושמיר", "Feel Good Foodie",
      "https://feelgoodfoodie.net/recipe/smoked-salmon-bagel/")
  },
  "סטייק": {
    main: dish("סטייק טונה צרוב עם פלפל שחור ותפוחי אדמה פריכים", "Bowl of Delicious",
      "https://www.bowlofdelicious.com/six-minute-seared-ahi-tuna-steaks/", "למתכון בסיס"),
    breakfast: dish("סטייק פטריית פורטובלו עם ביצת עין על מחמצת", "Healthy Food Guide",
      "https://www.healthyfood.com/healthy-recipes/eggs-baked-in-portobello-mushrooms/", "למתכון בסיס")
  },
  "הודי": {
    main: dish("פאלאק פניר עם אורז בסמטי ונאן", "Dassana’s Veg Recipes",
      "https://www.vegrecipesofindia.com/palak-paneer/", "למתכון בסיס"),
    breakfast: dish("דוסה פריכה עם תפוחי אדמה מתובלים וצ׳אטני קוקוס", "Dassana’s Veg Recipes",
      "https://www.vegrecipesofindia.com/masala-dosa-recipe-how-to-make-masala-dosa-recipe/", "למתכון בסיס")
  },
  "איטלקי": {
    main: dish("רביולי ריקוטה ותרד בחמאת מרווה ופרמזן", "GialloZafferano",
      "https://www.giallozafferano.com/recipes/Ricotta-and-spinach-ravioli-with-butter-and-sage.html"),
    breakfast: dish("פוקאצ׳ה עם מוצרלה, עגבניות ובזיליקום", "Sainsbury’s Magazine",
      "https://www.sainsburysmagazine.co.uk/recipes/bread/summer-caprese-focaccia")
  },
  "קפה וקינוח": {
    main: dish("אפוגטו עם גלידת וניל ושוקולד מריר", "RecipeTin Eats",
      "https://www.recipetineats.com/affogato/"),
    breakfast: dish("פרנץ׳ טוסט עם פירות יער וקפוצ׳ינו", "Valerie’s Kitchen",
      "https://www.fromvalerieskitchen.com/brioche-french-toast/", "למתכון בסיס")
  }
};

const storageKey = "pgishot-roi-liora-v2";
const freshMode = () => ({ step: 0, answers: {}, ideas: [] });
let state = { date: freshMode(), friends: freshMode() };
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored) {
    for (const mode of Object.keys(modes)) {
      if (stored[mode] && Array.isArray(stored[mode].ideas) && stored[mode].answers) {
        const step = Number.isInteger(stored[mode].step) ? stored[mode].step : 0;
        state[mode] = { ...stored[mode], step: Math.max(0, Math.min(step, modes[mode].questions.length)) };
      }
    }
  }
} catch {
  // The questionnaire still works when storage is unavailable.
}

state.date.step = 0;
let active = "date";
const displayedIdeas = { date: modes.date.ideas[0], friends: modes.friends.ideas[0] };
const questionnaire = document.querySelector("#questionnaire");
const buttons = document.querySelectorAll("[data-mode]");
const shuffle = document.querySelector("#shuffle");
const ideaForm = document.querySelector("#idea-form");
const ideaInput = document.querySelector("#idea-input");

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Keep the current session usable without storage.
  }
}

function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function action(label, className, onClick) {
  const button = node("button", className, label);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function move(step) {
  const count = modes[active].questions.length;
  state[active].step = Math.max(0, Math.min(step, count));
  save();
  renderQuestion();
  const heading = questionnaire.querySelector(".question-title");
  heading.focus({ preventScroll: true });
  if (heading.getBoundingClientRect().top < 20 || heading.getBoundingClientRect().bottom > window.innerHeight) {
    questionnaire.scrollIntoView({ block: "start" });
  }
}

function renderQuestion() {
  const mode = modes[active];
  const current = state[active];
  const step = current.step;
  const question = mode.questions[step];
  if (!question) {
    renderResult();
    return;
  }

  const answer = current.answers[question.id] ?? { choices: [], text: "" };
  const progressHeader = node("div", "progress-header");
  progressHeader.append(node("span", "", question.category), node("span", "", `שאלה ${step + 1} מתוך ${mode.questions.length}`));
  const progress = node("progress");
  progress.max = mode.questions.length;
  progress.value = step + 1;
  progress.setAttribute("aria-label", "התקדמות בשאלון");

  const fieldset = node("fieldset");
  const title = node("legend", "question-title", question.title);
  title.tabIndex = -1;
  const hint = node("p", "hint", question.multiple ? "אפשר לבחור כמה תשובות או לדלג." : "אפשר לבחור תשובה אחת או לדלג.");
  hint.id = "question-hint";
  fieldset.setAttribute("aria-describedby", hint.id);
  fieldset.append(title);
  if (!question.options) {
    hint.textContent = question.hint ?? "אפשר להשאיר ריק.";
    fieldset.append(hint);
    const textarea = node("textarea");
    textarea.setAttribute("aria-label", question.title);
    textarea.placeholder = question.placeholder;
    textarea.maxLength = 400;
    textarea.value = answer.text;
    textarea.addEventListener("input", () => {
      answer.text = textarea.value;
      current.answers[question.id] = answer;
      save();
    });
    fieldset.append(textarea);
  } else {
    const options = node("div", "options");
    const extra = node("div", "form-extra");
    const detail = node("p", "hint");
    detail.setAttribute("aria-live", "polite");
    const showFor = question.extra?.showFor ?? other;
    function updateExtra() {
      extra.hidden = !answer.choices.includes(showFor);
      detail.textContent = question.hintFor?.[answer.choices[0]] ?? "";
      detail.hidden = !detail.textContent;
    }

    for (const option of question.options) {
      const label = node("label", "option");
      const input = node("input");
      input.type = question.multiple ? "checkbox" : "radio";
      input.name = question.id;
      input.value = option;
      input.checked = answer.choices.includes(option);
      input.addEventListener("change", () => {
        answer.choices = question.multiple
          ? [...options.querySelectorAll("input:checked")].map(control => control.value)
          : [option];
        current.answers[question.id] = answer;
        updateExtra();
        save();
      });
      label.append(input, node("span", "", option));
      options.append(label);
    }
    fieldset.append(hint, options);
    if (question.options.includes(showFor)) {
      const label = node("label", "", question.extra?.label ?? "מה הרעיון שלך?");
      label.htmlFor = "question-extra";
      const input = node("input");
      input.id = "question-extra";
      input.type = "text";
      input.maxLength = 160;
      input.placeholder = question.extra?.placeholder ?? "אפשר לפרט כאן";
      input.value = answer.text;
      input.addEventListener("input", () => {
        answer.text = input.value;
        current.answers[question.id] = answer;
        save();
      });
      extra.append(label, input);
      fieldset.append(extra);
    }
    if (question.hintFor) fieldset.append(detail);
    updateExtra();
  }

  const controls = node("div", "controls");
  const back = node("div");
  if (step > 0) back.append(action("חזרה", "secondary", () => move(step - 1)));
  const next = node("div", "controls-end");
  next.append(
    action("לדלג", "text-button", () => {
      delete current.answers[question.id];
      move(step + 1);
    }),
    action(step === mode.questions.length - 1 ? "להכין סיכום" : "להמשיך", "primary", () => move(step + 1))
  );
  controls.append(back, next);
  questionnaire.replaceChildren(progressHeader, progress, fieldset, controls);
}

function savedPool() {
  return state[active].ideas.map(idea => [idea, "רעיון משלנו ששמרנו בבנק."]);
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function suggest() {
  const mode = modes[active];
  const answers = state[active].answers;
  const activities = answers.activity?.choices ?? [];
  const matches = mode.ideas.filter(idea => idea[2] && activities.includes(idea[2]));
  if (activities.includes(other) && answers.activity.text.trim()) {
    matches.push([answers.activity.text.trim(), "רעיון שבחרנו בשאלון."]);
  }
  if (matches.length) return matches[0];
  const when = answers.when?.choices?.[0];
  const timeMatch = mode.ideas.find(idea => idea[3] && idea[3] === when);
  if (timeMatch) return timeMatch;
  return displayedIdeas[active];
}

function dateRecommendations(answers) {
  const when = answers.when?.choices[0];
  const foods = answers.food?.choices ?? [];
  const activities = answers.activity?.choices ?? [];
  const dishes = foods.flatMap(food => {
    const dish = dishesByFood[food];
    return dish ? [when === "ארוחת בוקר" ? dish.breakfast : dish.main] : [];
  });
  const hasCustomFood = foods.includes(other) && answers.food.text.trim();
  const fallbackDishes = foods.includes("הבחירה של רועי")
    ? dishesByTime[when] ?? dishesByTime["מתי שמסתדר"]
    : dishesByTime[when] ?? [];
  const activitiesWithPlans = activities.flatMap(activity => {
    const idea = modes.date.ideas.find(item => item[2] === activity);
    return idea ? [`${idea[0]} - ${idea[1]}`] : [];
  });
  const recommendedDishes = dishes.length || hasCustomFood ? dishes : fallbackDishes;
  return {
    [foods.some(food => dishesByFood[food] || food === "הבחירה של רועי") ? "food" : "when"]: recommendedDishes,
    activity: activitiesWithPlans
  };
}

const restaurantSearchTerms = new Map([
  ["תאילנדי", "מסעדות תאילנדיות"],
  ["המבורגר וצ׳יפס", "מסעדות המבורגרים"],
  ["ברביקיו", "מסעדות ברביקיו"],
  ["דגים", "מסעדות דגים"],
  ["סטייק", "מסעדות סטייקים"],
  ["הודי", "מסעדות הודיות"],
  ["איטלקי", "מסעדות איטלקיות"],
  ["קפה וקינוח", "בתי קפה וקינוחים"],
  ["יפני", "מסעדות יפניות"],
  ["סושי", "מסעדות סושי"],
  ["מקסיקני", "מסעדות מקסיקניות"],
  ["טבעוני", "מסעדות טבעוניות"],
  ["צמחוני", "מסעדות צמחוניות"],
  ["מסעדה", "מסעדות"]
]);
const restaurantRadiusKm = 10;
const minimumRestaurantRating = 4;
let googlePlacesLibrary;

function restaurantRequests(answers) {
  const food = answers.food;
  const selected = (food?.choices ?? []).filter(choice => choice !== other && choice !== "הבחירה של רועי");
  if (food?.choices?.includes(other) && food.text?.trim()) selected.push(food.text.trim());
  const labels = selected.length ? [...new Set(selected)] : [
    answers.when?.choices?.[0] === "ארוחת בוקר" ? "קפה וקינוח" : "מסעדה"
  ];
  return labels.map(label => ({
    label,
    searchTerm: restaurantSearchTerms.get(label) ?? `מסעדות ${Array.from(label).slice(0, 100).join("")}`
  }));
}

function restaurantDistance(origin, place) {
  const radians = degrees => degrees * Math.PI / 180;
  const latitudeDifference = radians(place.lat - origin.latitude);
  const longitudeDifference = radians(place.lon - origin.longitude);
  const h = Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(radians(origin.latitude)) * Math.cos(radians(place.lat)) * Math.sin(longitudeDifference / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(h, 1)));
}

function googleMapsSearchUrl(query, placeId) {
  const url = new URL("https://www.google.com/maps/search/");
  url.searchParams.set("api", "1");
  url.searchParams.set("query", query);
  if (placeId) url.searchParams.set("query_place_id", placeId);
  return url.href;
}

function loadGooglePlaces(key) {
  if (googlePlacesLibrary) return googlePlacesLibrary;
  googlePlacesLibrary = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const url = new URL("https://maps.googleapis.com/maps/api/js");
    url.search = new URLSearchParams({
      key, v: "quarterly", language: "he", loading: "async", libraries: "places", callback: "pgishotGoogleMapsReady"
    });
    function fail() {
      clearTimeout(timeout);
      delete window.pgishotGoogleMapsReady;
      script.remove();
      reject(new Error("Google Maps could not load"));
    }
    const timeout = setTimeout(fail, 12000);
    window.pgishotGoogleMapsReady = () => {
      clearTimeout(timeout);
      delete window.pgishotGoogleMapsReady;
      window.google.maps.importLibrary("places").then(resolve, reject);
    };
    script.async = true;
    script.src = url.href;
    script.onerror = fail;
    document.head.append(script);
  }).catch(error => {
    googlePlacesLibrary = undefined;
    throw error;
  });
  return googlePlacesLibrary;
}

function rankGoogleRestaurants(places, origin) {
  return places.flatMap(place => {
    const { id, displayName, location, rating, userRatingCount, businessStatus, attributions } = place;
    if (!id || !displayName || !location || businessStatus !== "OPERATIONAL" ||
        !Number.isFinite(rating) || rating < minimumRestaurantRating || rating > 5 ||
        !Number.isSafeInteger(userRatingCount) || userRatingCount < 1) return [];

    const distance = restaurantDistance(origin, {lat: location.lat(), lon: location.lng()});
    if (!Number.isFinite(distance) || distance > restaurantRadiusKm) return [];
    const ratingScore = (rating - minimumRestaurantRating) / (5 - minimumRestaurantRating);
    const proximityScore = 1 - distance / restaurantRadiusKm;
    const reviewScore = userRatingCount / (userRatingCount + 50);
    const score = 0.5 * ratingScore + 0.3 * proximityScore + 0.2 * reviewScore;
    return [{id, displayName, rating, userRatingCount, distance, attributions, score}];
  }).sort((left, right) => right.score - left.score || left.distance - right.distance);
}

async function recommendedGoogleRestaurant(Place, request, origin) {
  const { places } = await Place.searchByText({
    textQuery: request.searchTerm,
    fields: ["id", "displayName", "location", "rating", "userRatingCount", "businessStatus", "attributions"],
    locationBias: {
      center: { lat: Number(origin.latitude.toFixed(2)), lng: Number(origin.longitude.toFixed(2)) },
      radius: (restaurantRadiusKm + 1) * 1000
    },
    maxResultCount: 20,
    minRating: minimumRestaurantRating,
    language: "he"
  });
  return rankGoogleRestaurants(places ?? [], origin)[0];
}

function googleMapsLink(label, href, className = "") {
  const link = node("a", className, label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function restaurantPanel(answers) {
  const requests = restaurantRequests(answers);
  const key = document.querySelector('meta[name="google-maps-browser-key"]')?.content.trim();
  const panel = node("section", "restaurant-panel");
  panel.append(node("h3", "", "איפה אוכלים קרוב?"));

  const searchLinks = node("ul", "restaurant-results");
  searchLinks.append(...requests.map(({label, searchTerm}) => {
    const item = node("li");
    item.append(googleMapsLink(
      `${label} ב־Google Maps`,
      googleMapsSearchUrl(`${searchTerm} מומלצות בקרבת מקום`)
    ));
    return item;
  }));

  if (!key) {
    panel.append(node("p", "status", "פתחו חיפוש לידכם ב־Google Maps כדי לראות דירוגים, ביקורות ומרחק."),
      searchLinks);
    return panel;
  }

  const notice = node("p", "status", "באישורכם יישלח ל־Google Maps אזור משוער כדי למצוא מסעדות. השאלון לא שומר את המיקום.");
  const status = node("p", "status");
  status.setAttribute("role", "status");
  const recommendations = node("ul", "restaurant-results restaurant-recommendations");
  recommendations.hidden = true;

  function showRecommendations(matches) {
    const formatter = new Intl.NumberFormat("he-IL", {maximumFractionDigits: 1});
    const items = matches.flatMap((match, index) => {
      if (match.status !== "fulfilled" || !match.value) return [];
      const place = match.value;
      const item = node("li");
      const distance = place.distance < 0.1 ? "פחות מ־0.1" : formatter.format(place.distance);
      const source = node("bdi", "google-maps-attribution", "Google Maps");
      source.translate = false;
      item.append(node("strong", "", requests[index].label), " · ",
        googleMapsLink(place.displayName, googleMapsSearchUrl(place.displayName, place.id)),
        node("div", "", `★ ${formatter.format(place.rating)} מתוך 5 · ${formatter.format(place.userRatingCount)} דירוגים · ${distance} ק״מ בקו אווירי`),
        source);
      for (const attribution of place.attributions ?? []) {
        if (!attribution.provider) continue;
        item.append(" · ", attribution.providerURI?.startsWith("https://")
          ? googleMapsLink(attribution.provider, attribution.providerURI)
          : document.createTextNode(attribution.provider));
      }
      return [item];
    });
    recommendations.replaceChildren(...items);
    recommendations.hidden = !items.length;
    return items.length;
  }

  const find = action("להמלצה לפי המיקום שלי", "secondary", async () => {
    find.disabled = true;
    try {
      if (!navigator.geolocation) {
        status.textContent = "זיהוי המיקום לא זמין כאן. אפשר לפתוח חיפוש ב־Google Maps.";
        return;
      }
      status.textContent = "מחפשים מסעדות מתאימות ב־Google Maps…";
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {timeout: 12000, maximumAge: 60000});
      });
      const { Place } = await loadGooglePlaces(key);
      const matches = await Promise.allSettled(requests.map(request =>
        recommendedGoogleRestaurant(Place, request, position.coords)
      ));
      const count = showRecommendations(matches);
      status.textContent = count === requests.length ? "" : count
        ? "לשאר סוגי האוכל אפשר להמשיך לחיפוש ב־Google Maps."
        : matches.some(match => match.status === "rejected")
          ? "חיפוש ההמלצות לא זמין כרגע. אפשר לפתוח חיפוש ב־Google Maps."
          : "לא נמצאה התאמה בדירוג 4 ומעלה בטווח 10 ק״מ. אפשר להרחיב את החיפוש ב־Google Maps.";
    } catch (error) {
      status.textContent = error?.code === 1 ? "לא ניתנה גישה למיקום. אפשר לפתוח חיפוש ב־Google Maps." :
        "החיפוש לפי מיקום לא זמין כרגע. אפשר לפתוח חיפוש ב־Google Maps.";
    } finally {
      find.disabled = false;
    }
  });

  const policies = node("p", "status");
  policies.append(googleMapsLink("תנאי השימוש של Google", "https://policies.google.com/terms?hl=he"),
    " · ", googleMapsLink("מדיניות הפרטיות של Google", "https://policies.google.com/privacy?hl=he"));
  panel.append(notice, find, status, recommendations, searchLinks, policies);
  return panel;
}

function renderResult() {
  const mode = modes[active];
  const current = state[active];
  const recommendations = active === "date" ? dateRecommendations(current.answers) : {};
  const heading = node("h2", "question-title", "מה עושים הפעם?");
  heading.tabIndex = -1;
  const introduction = [heading];
  const details = node("dl", "result-details");
  const summary = [active === "date" ? "פגישות לפגושים 2.0 - דייט" : "פגישות לפגושים 2.0 - ערב שותפים"];
  if (!recommendations.activity?.length) {
    const idea = suggest();
    const pitch = node("div", "result-pitch");
    pitch.append(node("h3", "", idea[0]), node("p", "", idea[1]));
    introduction.push(pitch);
    summary.push(idea[0], idea[1]);
  }
  for (const question of mode.questions) {
    const answer = current.answers[question.id];
    if (!answer) continue;
    const extraValue = answer.text.trim();
    const visible = question.options ? answer.choices.filter(choice => question.options.includes(choice)) : [];
    if (!question.options && extraValue) visible.push(extraValue);
    if (question.options && extraValue) {
      const index = visible.indexOf(question.extra?.showFor ?? other);
      if (index !== -1) visible[index] = question.extra ? `${visible[index]} - ${extraValue}` : extraValue;
    }
    const note = question.hintFor?.[answer.choices[0]];
    if (note) visible.push(note);
    if (!visible.length) continue;
    const value = visible.join(" · ");
    const row = node("div");
    const description = node("dd", "", value);
    row.append(node("dt", "", question.category), description);
    summary.push(`${question.category} - ${value}`);
    const suggestions = recommendations[question.id];
    if (suggestions?.length) {
      const list = node("ul", "result-suggestions");
      for (const suggestion of suggestions) {
        if (typeof suggestion === "string") {
          list.append(node("li", "", suggestion));
          summary.push(`• ${suggestion}`);
          continue;
        }
        const item = node("li", "", suggestion.title);
        const recipeLink = node("a", "recipe-link", `${suggestion.linkLabel} · `);
        recipeLink.append(node("bdi", "", suggestion.source));
        recipeLink.href = suggestion.url;
        recipeLink.target = "_blank";
        recipeLink.rel = "noopener";
        item.append(recipeLink);
        list.append(item);
        summary.push(`• ${suggestion.title}`, suggestion.url);
      }
      description.append(list);
    }
    details.append(row);
  }

  const actions = node("div", "result-actions");
  const feedback = node("p", "status");
  feedback.setAttribute("role", "status");
  const manual = node("textarea", "manual-copy");
  manual.setAttribute("aria-label", "סיכום להעתקה");
  manual.readOnly = true;
  manual.hidden = true;
  const copy = action("להעתיק את הסיכום", "primary", async () => {
    const value = summary.join("\n");
    try {
      await navigator.clipboard.writeText(value);
      feedback.textContent = "הסיכום הועתק. אפשר להדביק אותו בהודעה.";
    } catch {
      manual.value = value;
      manual.hidden = false;
      manual.focus();
      manual.select();
      feedback.textContent = "הסיכום מסומן להעתקה.";
    }
  });
  const edit = action("לערוך תשובות", "secondary", () => move(0));
  const restart = action("למלא מחדש", "text-button", () => {
    current.answers = {};
    move(0);
  });
  actions.append(copy, edit, restart);
  const extras = active === "date" ? [restaurantPanel(current.answers)] : [];
  questionnaire.replaceChildren(...introduction, details, ...extras, actions, feedback, manual);
}

function renderIdeas() {
  const mode = modes[active];
  const saved = state[active].ideas;
  const idea = displayedIdeas[active];
  document.querySelector("#ideas-caption").textContent = mode.caption;
  const preview = node("div", "idea-sample");
  preview.append(node("strong", "", idea[0]), node("p", "", idea[1]));
  document.querySelector("#idea-output").replaceChildren(preview);
  const savedPanel = document.querySelector("#saved-panel");
  savedPanel.hidden = saved.length === 0;
  document.querySelector("#saved-count").textContent = `(${saved.length})`;
  const items = saved.map((value, index) => {
    const item = node("li", "", value);
    const remove = action("להסיר", "text-button remove-idea", () => {
      saved.splice(index, 1);
      if (displayedIdeas[active][0] === value) displayedIdeas[active] = mode.ideas[0];
      save();
      renderIdeas();
      if (state[active].step === mode.questions.length) renderQuestion();
      (document.querySelectorAll(".remove-idea")[index] ?? document.querySelector("#add-panel summary")).focus();
    });
    remove.setAttribute("aria-label", `להסיר את הרעיון ${value}`);
    item.append(remove);
    return item;
  });
  document.querySelector("#saved-list").replaceChildren(...items);
}

function selectMode(mode) {
  active = mode;
  for (const tab of buttons) tab.setAttribute("aria-pressed", String(tab.dataset.mode === mode));
  ideaForm.reset();
  document.querySelector("#saved-panel").open = false;
  renderQuestion();
  renderIdeas();
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    if (active !== button.dataset.mode) selectMode(button.dataset.mode);
  });
}

window.addEventListener("pageshow", event => {
  if (!event.persisted) return;
  state.date.step = 0;
  selectMode("date");
});

shuffle.addEventListener("click", () => {
  const candidates = [...modes[active].ideas, ...savedPool()].filter(idea => idea[0] !== displayedIdeas[active][0]);
  displayedIdeas[active] = pick(candidates);
  renderIdeas();
  if (state[active].step === modes[active].questions.length) renderQuestion();
});

ideaForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = ideaInput.value.trim();
  if (!value) {
    ideaInput.focus();
    return;
  }
  if (!state[active].ideas.includes(value)) state[active].ideas.push(value);
  displayedIdeas[active] = [value, "רעיון משלנו ששמרנו בבנק."];
  save();
  ideaForm.reset();
  renderIdeas();
  document.querySelector("#saved-panel").open = true;
  if (state[active].step === modes[active].questions.length) renderQuestion();
});

document.querySelector("#ideas-nav").addEventListener("click", () => {
  document.querySelector("#ideas").scrollIntoView({ block: "start" });
  shuffle.focus({ preventScroll: true });
});

function initGallery() {
  const gallery = document.querySelector("#trip-gallery");
  const image = gallery.querySelector("#gallery-image");
  const slides = [
    [image.getAttribute("src"), image.alt],
    ["./gallery/02-river-boat.webp", "רועי וליאורה שטים בסירה עם כובעים קלועים"],
    ["./gallery/03-cheek-kiss.webp", "ליאורה מנשקת את רועי על הלחי בטבע"],
    ["./gallery/04-evening-lights.webp", "רועי וליאורה בערב על שפת הים, מתחת לשרשרת אורות"],
    ["./gallery/05-seaside-selfie.webp", "רועי וליאורה מחייכים בסלפי מול הים"],
    ["./gallery/06-ship-deck-selfie.webp", "רועי וליאורה בסלפי על סיפון ספינה מול האיים"],
    ["./gallery/07-garden-overlook.webp", "רועי וליאורה בגן עם תצפית על ההרים"],
    ["./gallery/08-wedding.webp", "רועי וליאורה בבגדי החתונה בין העצים"],
    ["./gallery/09-ship-deck-portrait.webp", "רועי וליאורה עומדים יחד על סיפון הספינה"],
    ["./gallery/10-park.webp", "רועי וליאורה מחובקים בשדרת עצים בפארק"]
  ];
  const count = gallery.querySelector("#gallery-count");
  const status = gallery.querySelector("#gallery-status");
  const playback = gallery.querySelector("#gallery-playback");
  let index = 0;
  let rotationTimer;
  let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function change(step, announce = false) {
    index = (index + step + slides.length) % slides.length;
    const [asset, description] = slides[index];
    image.src = asset;
    image.alt = description;
    count.textContent = `${index + 1} / ${slides.length}`;
    if (announce) status.textContent = `תמונה ${index + 1} מתוך ${slides.length}. ${description}`;
  }

  function updateRotation() {
    window.clearInterval(rotationTimer);
    if (playing) rotationTimer = window.setInterval(() => change(1), 5000);
    playback.textContent = playing ? "השהיית הדפדוף" : "הפעלת דפדוף אוטומטי";
  }

  function navigate(step) {
    change(step, true);
    updateRotation();
  }

  playback.addEventListener("click", () => {
    playing = !playing;
    updateRotation();
  });
  for (const button of gallery.querySelectorAll("[data-gallery-step]")) {
    button.addEventListener("click", () => navigate(Number(button.dataset.galleryStep)));
  }
  gallery.addEventListener("keydown", event => {
    const steps = { ArrowLeft: 1, ArrowRight: -1 };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    navigate(step);
  });
  updateRotation();
}

initGallery();
renderQuestion();
renderIdeas();

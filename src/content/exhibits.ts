/** Words used inside the playable exhibits. Numbers come from each project's public site. */
const en = {
  omnilab: {
    guess: "Your guess for half gravity", run: "Run both", gravity: "Gravity", again: "Guess again",
    notes: { a: { title: "Halve the gravity", text: "Same throw. Where will it land? Move the flag there, then run both." }, b: { title: "Normal gravity", text: "The throw lands at 14.68 m." } },
    result: (off: string) => `It landed at 29.39 m, twice as far. You were ${off} m off.`, exact: "It landed at 29.39 m, twice as far. You were spot on.", after: "Now move the gravity yourself.",
    live: (g: string, m: string) => `At ${g} m/s² it lands at ${m} m.`, chart: "Two throws from the same point",
  },
  dishay: {
    notes: { a: { title: "17 December 2025, evening", text: "Tomorrow’s forecast is 26 µg/m³ of PM10, level 3 of 6. A friend of yours has asthma. Do you warn them?" }, b: { title: "The EU limit is 50", text: "The higher the smog, the more dust in the air. It’s a scale, not the height of the real cloud." } },
    warn: "Warn them", dont: "Don’t warn them", forecast: "Forecast", measured: "Measured", limit: "EU limit", again: "Ask me again",
    warned: "Good call. It reached 53.9, above the limit. The forecast saw the risk but not its size, which is why a warning goes out from level 3.",
    silent: "It reached 53.9, above the limit, and your friend didn’t know. The forecast was too low, but it would still have warned them.",
    chart: "A cross-section of the valley at Veliko Tarnovo with smog in it",
  },
  mateo: {
    notes: { a: { title: "Your move", text: "Paris, 1858. White gives up the queen here and mates on the next move. Find the square." }, b: { title: "The bishop on g5", text: "covers d8. Remember that." } },
    show: "Show me", again: "Set it up again", board: "Chess position, White to move", wrong: "Not the move Morphy played.", wrongAgain: "Look at what guards b8, then ignore it.",
    first: "First try. Queen to b8, the knight takes, rook to d8. Mate.", solved: (n: number) => `Solved in ${n}. Queen to b8, the knight takes, rook to d8. Mate.`, shown: "Queen to b8, the knight takes, rook to d8. Mate.",
    white: "White", black: "Black", on: "on", names: { K: "king", Q: "queen", R: "rook", B: "bishop", N: "knight", P: "pawn" },
  },
  brim: {
    notes: { a: { title: "Eat something", text: "Then drag across the tanks to tilt them." }, b: { title: "Two different lines", text: "Calories have a limit. Protein has a goal." } },
    skyr: "Skyr", chicken: "Chicken rice", empty: "Start the day again", kcal: "kcal", protein: "g protein", limit: "limit", goal: "goal", chart: "Two tanks of liquid",
  },
  elia: { parts: ["CO₂", "Water", "Energy", "Waste", "Food footprint"] },
  images: {
    omnilab: [], "dishay-vt": ["The opening of the Дишай ВТ story, over a 3D model of the valley"],
    mateo: ["Mateo on the Mac, reviewing a finished game", "The same review on an iPhone"],
    brim: ["Today: two tanks showing calories and protein", "Logging food with a keypad", "Seven days of calories and protein"], elia: ["ELIA’s start screen"],
  },
};
const bg: typeof en = {
  omnilab: {
    guess: "Твоето предположение при половин гравитация", run: "Пусни двете", gravity: "Гравитация", again: "Познай отново",
    notes: { a: { title: "Половин гравитация", text: "Същото хвърляне. Къде ще падне топката? Премести флага там и пусни двете." }, b: { title: "Нормална гравитация", text: "Топката пада на 14,68 м." } },
    result: (off) => `Падна на 29,39 м, два пъти по-далеч. Сгреши с ${off} м.`, exact: "Падна на 29,39 м, два пъти по-далеч. Позна точно.", after: "Сега сам промени гравитацията.",
    live: (g, m) => `При ${g} m/s² пада на ${m} м.`, chart: "Две хвърляния от една и съща точка",
  },
  dishay: {
    notes: { a: { title: "17 декември 2025 г., вечерта", text: "Прогнозата за утре е 26 µg/m³ PM10, ниво 3 от 6. Твой приятел има астма. Ще го предупредиш ли?" }, b: { title: "Нормата на ЕС е 50", text: "Колкото по-високо е смогът, толкова повече прах има във въздуха. Това е скала, а не височината на истинския облак." } },
    warn: "Ще го предупредя", dont: "Няма", forecast: "Прогноза", measured: "Измерено", limit: "Норма на ЕС", again: "Попитай ме пак",
    warned: "Добро решение. Стигна 53,9, над нормата. Прогнозата видя риска, но не и размера му, затова предупреждението тръгва още от ниво 3.",
    silent: "Стигна 53,9, над нормата, а приятелят ти не знаеше. Прогнозата беше твърде ниска, но пак щеше да го предупреди.",
    chart: "Разрез на долината при Велико Търново, изпълнена със смог",
  },
  mateo: {
    notes: { a: { title: "Ти си на ход", text: "Париж, 1858 г. Белите жертват дамата си и матират на следващия ход. Намери полето." }, b: { title: "Офицерът на g5", text: "пази d8. Запомни го." } },
    show: "Покажи ми", again: "Нареди отново", board: "Шахматна позиция, белите са на ход", wrong: "Морфи не изигра този ход.", wrongAgain: "Виж какво пази b8 и не му обръщай внимание.",
    first: "От първия път. Дама на b8, конят взема, топ на d8. Мат.", solved: (n) => `Успя от ${n}-ия опит. Дама на b8, конят взема, топ на d8. Мат.`, shown: "Дама на b8, конят взема, топ на d8. Мат.",
    white: "Бели:", black: "Черни:", on: "на", names: { K: "цар", Q: "дама", R: "топ", B: "офицер", N: "кон", P: "пешка" },
  },
  brim: {
    notes: { a: { title: "Хапни нещо", text: "После плъзни през съдовете, за да ги наклониш." }, b: { title: "Две различни линии", text: "Калориите имат граница. Протеинът има цел." } },
    skyr: "Скир", chicken: "Пиле с ориз", empty: "Започни деня отначало", kcal: "kcal", protein: "г протеин", limit: "граница", goal: "цел", chart: "Два съда с течност",
  },
  elia: { parts: ["CO₂", "Вода", "Енергия", "Отпадъци", "Отпечатък от храната"] },
  images: {
    omnilab: [], "dishay-vt": ["Началото на историята на Дишай ВТ, над 3D модел на долината"],
    mateo: ["Mateo на Mac, при преглед на изиграна партия", "Същият преглед на iPhone"],
    brim: ["Днес: два съда за калории и протеин", "Записване на храна с клавиатура", "Седем дни калории и протеин"], elia: ["Началният екран на ELIA"],
  },
};
export const exhibits = { en, bg };
export type ExhibitText = typeof en;

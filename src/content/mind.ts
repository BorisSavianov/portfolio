import type { From } from "@/mind/store";

/** What the site says about the visit. Thoughts are about what someone did, never about what it expects next. */
const en = {
  open: "What it’s thinking", close: "Close", sealed: "Sealed at", closed: "Sealed", broken: "Crossed out at", soundOn: "Turn sound on", soundOff: "Turn sound off", announce: "The site has written a prediction and sealed it.",
  seals: { first: "The first project you’ll open", longest: "Where you’ll stay longest", end: "How far you’ll read", why: "Why you’re here" },
  thoughts: {
    work: (n: string) => `${n}. Working hours. This could be work.`, late: (n: string) => `${n}. Nobody reads portfolios this late without a reason.`, free: (n: string) => `${n}. Your own time. So you’re curious.`,
    mouse: () => "Move the mouse. I only need a little.", touch: () => "You’re on a touch screen. I’ll have to read your thumb.", keys: () => "You’re using the keyboard. I can read that too.",
    weighing: () => "Three projects and you haven’t opened one. You’re weighing them up.", opened: (n: string) => `${n}. I’ve noted the time.`,
    guessGood: (n: string) => `${n} m off. You’ve got a feel for this.`, guessFar: (n: string) => `${n} m off. Now you’ll remember what half the gravity does.`,
    warned: () => "You warned them. So would I.", silent: () => "You trusted the number. That’s what most people do.",
    wrongMove: () => "Not the move Morphy played. Look again.", stubborn: () => "You’re still trying. Noted.", firstTry: () => "First try. You think in forcing moves.", solved: () => "Solved. You don’t give up.", shown: () => "You asked for the answer. Practical.",
    ate: () => "You logged a meal in someone else’s app. You like to try things.", over: () => "Over the limit. You wanted to see what happens.",
    tech: () => "The technical notes. You wanted to know how, not just what.", read: () => "You’re reading all of it. Most people don’t.", about: () => "You want to know who’s behind this.", cv: () => "My CV. This just got serious.", back: () => "You left and came back.", lang: () => "You switched languages. I’ll keep up.",
  },
  end: {
    title: "What I wrote down", crossed: "Crossed out", more: (n: number) => `and ${n} more`, wrong: "I was wrong.", yourList: "The list",
    firstHit: (s: string) => `Written ${s} before you opened it.`, firstMiss: (n: string) => `You opened ${n}. I was wrong.`, quick: "You were too quick for me.", quickText: (n: string) => `You opened ${n} before I’d written anything.`, direct: "Nothing", directText: (n: string) => `You came straight to ${n}. I hadn’t started yet.`,
    touchable: "The part you can touch", stayHit: (s: string) => `You gave it ${s}, more than anything else on the page.`, stayMiss: (n: string, a: string, b: string) => `“${n}” got ${a}. This got ${b}. I was wrong.`,
    finished: "You’d get this far", finishedText: "Of course I was right. Everyone who left never saw this.", last: "This one is for you to judge", lastText: "Keep going.",
    whyAt: (t: string) => `I wrote this at ${t}.`, why: { hire: "You’re here to hire.", dev: "You build things too.", thin: "You’re deciding something about me." },
    right: "You’re right", wrongAnswer: "You’re wrong", yes: "I thought so.", no: "Then I missed something. Tell me who you are.", how: "How I knew", local: "All of this happened in your browser. Nothing about you was sent or saved.",
    secs: (n: string, one: boolean) => `${n} ${one ? "second" : "seconds"}`, mins: (n: string, one: boolean) => `${n} ${one ? "minute" : "minutes"}`,
    route: { home: "The list", about: "About", cv: "CV", start: "The top", exhibit: "The part you can touch", example: "The example", problem: "The problem", part: "My part", decisions: "Three decisions", result: "The result", pictures: "The pictures", tech: "Technical notes" } as Record<string, string>,
    test: "Test mode. Copy this and send it to Boris. It holds only the results and timings.", testFirst: "Test mode. Answer first, then copy the code.", copy: "Copy the code", copied: "Copied",
  },
  how: {
    size: "OmniLab was first and twice the size of everything else. That was for you.", resisted: "I put OmniLab first and made it twice the size. You didn’t take the bait.",
    mouse: "People rest on a thing before they click it. That’s when I wrote it down.", touch: "The poster you stop on is usually the one you tap. That’s when I wrote it down.", keys: "Your keyboard told me which project you were on. That’s when I wrote it down.",
    rewrote: (n: number) => (n === 1 ? "I rewrote the first seal once while you hesitated." : `I rewrote the first seal ${n} times while you hesitated.`),
    touchable: "I gave the page only one thing to play with, and made it take a while.", end: "The seal about how far you’d read couldn’t miss. You can only open it by getting here.",
    from: { cv: "You came through the link in my CV.", job: "You came through a link I put in an application.", uni: "You came through a link I put in a university application.", github: "You came from GitHub.", linkedin: "You came from LinkedIn." } as Record<From, string>,
    tech: "You opened the technical notes.", cv: "You opened my CV.", thin: "I wasn’t sure about the last one, so I wrote something that fits almost anyone.",
  },
};
export type Thought = keyof typeof en.thoughts;

const bg: typeof en = {
  open: "Какво си мисли", close: "Затвори", sealed: "Запечатано в", closed: "Запечатано", broken: "Задраскано в", soundOn: "Включи звука", soundOff: "Изключи звука", announce: "Сайтът записа предвиждане и го запечата.",
  seals: { first: "Кой проект ще отвориш първо", longest: "Къде ще останеш най-дълго", end: "Докъде ще стигнеш", why: "Защо си тук" },
  thoughts: {
    work: (n) => `${n}. Работно време. Може да е по работа.`, late: (n) => `${n}. Никой не разглежда портфолиа толкова късно без причина.`, free: (n) => `${n}. Свободното ти време. Значи ти е любопитно.`,
    mouse: () => "Размърдай мишката. Малко ми стига.", touch: () => "На сензорен екран си. Ще трябва да чета палеца ти.", keys: () => "Ползваш клавиатурата. И нея мога да чета.",
    weighing: () => "Три проекта, а още не отваряш нито един. Претегляш ги.", opened: (n) => `${n}. Записах си часа.`,
    guessGood: (n) => `${n} м разлика. Имаш усет за това.`, guessFar: (n) => `${n} м разлика. Сега ще запомниш какво прави половината гравитация.`,
    warned: () => "Предупреди го. И аз бих.", silent: () => "Довери се на числото. Така правят повечето хора.",
    wrongMove: () => "Морфи не изигра този ход. Погледни пак.", stubborn: () => "Още опитваш. Отбелязах си.", firstTry: () => "От първия път. Мислиш във форсирани ходове.", solved: () => "Реши я. Не се отказваш.", shown: () => "Поиска отговора. Практично.",
    ate: () => "Записа храна в чуждо приложение. Обичаш да пробваш.", over: () => "Над границата. Искаше да видиш какво ще стане.",
    tech: () => "Техническите бележки. Интересува те как, а не само какво.", read: () => "Четеш всичко. Повечето хора не го правят.", about: () => "Искаш да знаеш кой стои зад това.", cv: () => "CV-то ми. Стана сериозно.", back: () => "Излезе и се върна.", lang: () => "Смени езика. Ще се справя.",
  },
  end: {
    title: "Какво си записах", crossed: "Задраскано", more: (n) => `и още ${n}`, wrong: "Сгреших.", yourList: "Списъкът",
    firstHit: (s) => `Записано ${s} преди да го отвориш.`, firstMiss: (n) => `Отвори ${n}. Сгреших.`, quick: "Изпревари ме.", quickText: (n) => `Отвори ${n}, преди да запиша каквото и да е.`, direct: "Нищо", directText: (n) => `Дойде направо в ${n}. Още не бях започнал.`,
    touchable: "Частта, която можеш да пипнеш", stayHit: (s) => `Отдели ѝ ${s}, повече от всичко друго на страницата.`, stayMiss: (n, a, b) => `„${n}“ получи ${a}. Тази част получи ${b}. Сгреших.`,
    finished: "Ще стигнеш дотук", finishedText: "Разбира се, че познах. Който си е тръгнал, не е видял това.", last: "Това ще прецениш ти", lastText: "Продължи надолу.",
    whyAt: (t) => `Записах това в ${t}.`, why: { hire: "Търсиш човек за работа.", dev: "И ти създаваш неща.", thin: "Решаваш нещо за мен." },
    right: "Позна", wrongAnswer: "Не позна", yes: "Така си и мислех.", no: "Значи съм пропуснал нещо. Кажи ми кой си.", how: "Как познах", local: "Всичко това се случи в браузъра ти. Нищо за теб не е изпратено или запазено.",
    secs: (n, one) => `${n} ${one ? "секунда" : "секунди"}`, mins: (n, one) => `${n} ${one ? "минута" : "минути"}`,
    route: { home: "Списъкът", about: "За мен", cv: "CV", start: "Началото", exhibit: "Частта, която можеш да пипнеш", example: "Примерът", problem: "Проблемът", part: "Моята част", decisions: "Три решения", result: "Резултатът", pictures: "Снимките", tech: "Технически бележки" },
    test: "Тестов режим. Копирай това и го изпрати на Борис. Вътре има само резултати и времена.", testFirst: "Тестов режим. Първо отговори, после копирай кода.", copy: "Копирай кода", copied: "Копирано",
  },
  how: {
    size: "OmniLab беше първи и два пъти по-голям от всичко друго. Това беше заради теб.", resisted: "Сложих OmniLab първи и го направих два пъти по-голям. Не се хвана.",
    mouse: "Хората спират върху нещо, преди да го натиснат. Тогава го записах.", touch: "Плакатът, на който спираш, обикновено е този, който докосваш. Тогава го записах.", keys: "Клавиатурата ми каза на кой проект си. Тогава го записах.",
    rewrote: (n) => (n === 1 ? "Пренаписах първия печат веднъж, докато се колебаеше." : `Пренаписах първия печат ${n} пъти, докато се колебаеше.`),
    touchable: "Сложих на страницата само едно нещо за игра и направих така, че да отнеме време.", end: "Печатът за това докъде ще стигнеш не можеше да сгреши. Отваря го само който стигне дотук.",
    from: { cv: "Дойде от линка в моето CV.", job: "Дойде от линк, който сложих в кандидатура за работа.", uni: "Дойде от линк, който сложих в кандидатура за университет.", github: "Дойде от GitHub.", linkedin: "Дойде от LinkedIn." },
    tech: "Отвори техническите бележки.", cv: "Отвори CV-то ми.", thin: "За последното не бях сигурен, затова написах нещо, което важи за почти всеки.",
  },
};
export const mindText = { en, bg };

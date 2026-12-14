/**
 * ПОРТФОЛІО
 * ─────────
 * На старті — лише КОНЦЕПТ-проєкти для вигаданих брендів (isConcept: true → плашка «Концепт»).
 * Реальна робота: isConcept: false (лише за згоди клієнта). Такі роботи автоматично йдуть першими.
 * Покрокова інструкція — у README, розділ «Як додати реальний кейс».
 * Перші 6 робіт показуються на головній.
 */

import { fill } from "./placeholders";

export type PortfolioCategory = "logo" | "identity" | "social";

export const portfolioCategories: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "logo", label: "Логотипи" },
  { id: "identity", label: "Фірмовий стиль" },
  { id: "social", label: "Соцмережі" },
];

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Підпис під зображенням (необов'язково) */
  caption?: string;
};

/**
 * Повна історія кейсу: задача → бриф → напрями → обраний варіант і правки → фінал на макетах.
 * Якщо поля story немає, сторінка показує коротку версію «Задача / Рішення».
 */
export type CaseStory = {
  brief: string[];
  directions: PortfolioImage[];
  chosen: { image: PortfolioImage; revisions: string[] };
  mockups: PortfolioImage[];
  /** Скільки днів зайняла робота. Плейсхолдер = рядок не показується. */
  duration: string;
};

export type PortfolioItem = {
  slug: string;
  title: string;
  /** Сфера бізнесу (для концепту — вигаданого бренду) */
  industry: string;
  category: PortfolioCategory;
  isConcept: boolean;
  short: string;
  task: string;
  solution: string;
  /** Кольори концепту (показуються на сторінці проєкту) */
  palette: string[];
  cover: PortfolioImage;
  gallery: PortfolioImage[];
  /**
   * Необов'язкові секції для реальних кейсів. Якщо поля немає (або масив порожній),
   * секція на сторінці кейсу не показується.
   */
  /** «Що було до»: старий логотип, вивіска чи сторінка клієнта */
  before?: PortfolioImage;
  /** «Ескізи»: скани чи фото чернеток */
  sketches?: PortfolioImage[];
  /** «Логотип у житті»: фото вивіски, упаковки, Instagram */
  inLife?: PortfolioImage[];
  story?: CaseStory;
};

const img = (slug: string, name: string, alt: string, caption?: string): PortfolioImage => ({
  src: `/portfolio/${slug}/${name}.svg`,
  alt,
  width: 1200,
  height: 900,
  ...(caption ? { caption } : {}),
});

const portfolioItems: PortfolioItem[] = [
  {
    slug: "zerno",
    title: "Зерно",
    industry: "Кав'ярня біля дому",
    category: "logo",
    isConcept: true,
    short: "Теплий логотип для маленької кав'ярні",
    task: "Кав'ярня на 6 столиків у спальному районі хоче виглядати затишно, але сучасно, і щоб знак добре читався на стаканчиках і вивісці.",
    solution:
      "Кавове зерно, яке водночас нагадує усмішку. Кремово-коричнева палітра, округлий шрифт і спрощена версія знаку для дрібних носіїв.",
    palette: ["#3B2418", "#C8875A", "#F3E6D3"],
    cover: img("zerno", "cover", "Концепт логотипу кав'ярні «Зерно» на кремовому фоні"),
    gallery: [
      img("zerno", "mark", "Знак «Зерно» крупним планом"),
      img("zerno", "palette", "Кольорова палітра концепту «Зерно»"),
    ],
    story: {
      brief: [
        "Кав'ярня на 6 столиків у спальному районі. Більшість гостей — сусіди й люди дорогою на роботу.",
        "Затишно, але сучасно: без вензелів і складних ілюстрацій.",
        "Знак має читатися і на стаканчику, і на вивісці через дорогу.",
        "Друк в один-два кольори, щоб стаканчики й наклейки були недорогими.",
      ],
      directions: [
        img(
          "zerno",
          "case-direction-1",
          "Олівцевий ескіз: кавове зерно, борозна якого схожа на усмішку",
          "А. Зерно-усмішка: кавове зерно, борозна якого нагадує усмішку.",
        ),
        img(
          "zerno",
          "case-direction-2",
          "Олівцевий ескіз: чашка під дахом будиночка",
          "Б. Чашка-будиночок: «кава біля дому» буквально. Читається, але таких знаків багато.",
        ),
        img(
          "zerno",
          "case-direction-3",
          "Ескіз шрифтового логотипа «зерно» з маленьким зерном як акцентом",
          "В. Шрифтовий: назва й одне зерно як акцент. Добре на вивісці, слабше на аватарці.",
        ),
      ],
      chosen: {
        image: img(
          "zerno",
          "case-chosen",
          "Знак «Зерно»: контурний ескіз і фінальна версія після правок",
        ),
        revisions: [
          "Коло 1: товща лінія борозни, щоб знак не злипався на маленькому стаканчику.",
          "Коло 2: заливка замість контуру і кремовий фон замість білого.",
        ],
      },
      mockups: [
        img("zerno", "case-mock-cup", "Паперовий стаканчик зі знаком «Зерно»", "Стаканчик"),
        img("zerno", "case-mock-sign", "Вивіска кав'ярні «Зерно» над входом", "Вивіска"),
        img(
          "zerno",
          "case-mock-instagram",
          "Профіль кав'ярні «Зерно» в Instagram: аватарка й сітка постів",
          "Instagram: аватарка й шаблони постів",
        ),
        img(
          "zerno",
          "case-mock-card",
          "Візитки кав'ярні «Зерно», лицьовий і зворотний бік",
          "Візитки",
        ),
      ],
      duration: fill("скільки днів зайняв концепт «Зерно»"),
    },
  },
  {
    slug: "lavanda",
    title: "Лаванда",
    industry: "Салон краси",
    category: "identity",
    isConcept: true,
    short: "Ніжний фірмовий стиль для салону краси",
    task: "Салону потрібен стиль, який відрізнить його від десятків сусідніх студій і буде добре виглядати в Instagram.",
    solution:
      "Монограма «Л» у формі гілочки лаванди, пудрово-фіолетова палітра, шаблони візиток, прайсу й сторіс.",
    palette: ["#4B3A6B", "#B9A3E3", "#F4EFFA"],
    cover: img("lavanda", "cover", "Концепт фірмового стилю салону «Лаванда»"),
    gallery: [
      img("lavanda", "mark", "Монограма «Лаванда»"),
      img("lavanda", "palette", "Кольори й шрифти концепту «Лаванда»"),
    ],
  },
  {
    slug: "petlia",
    title: "Петля",
    industry: "Instagram-магазин в'язаних речей",
    category: "social",
    isConcept: true,
    short: "Оформлення Instagram для магазину ручної роботи",
    task: "Майстриня продає в'язані речі через Instagram. Стрічка виглядає хаотично, а пости губляться серед конкурентів.",
    solution:
      "Логотип-петелька, єдина сітка постів, шаблони для новинок, відгуків і розпродажів, обкладинки хайлайтів.",
    palette: ["#7A2E3A", "#E8A0A8", "#FFF4EC"],
    cover: img("petlia", "cover", "Концепт оформлення Instagram для магазину «Петля»"),
    gallery: [
      img("petlia", "mark", "Логотип «Петля»"),
      img("petlia", "palette", "Палітра концепту «Петля»"),
    ],
  },
  {
    slug: "khlibna-khata",
    title: "Хлібна хата",
    industry: "Сімейна пекарня",
    category: "identity",
    isConcept: true,
    short: "Стиль для сімейної пекарні з традиціями",
    task: "Пекарня відкриває другу точку й хоче оновити образ: зберегти відчуття домашності, але прибрати «бабусин» вигляд.",
    solution:
      "Знак-колосок у формі даху, теплий охристий колір, пакування, наліпки й меню в одному стилі.",
    palette: ["#5A3A12", "#E0A43A", "#FBF1DE"],
    cover: img("khlibna-khata", "cover", "Концепт фірмового стилю пекарні «Хлібна хата»"),
    gallery: [
      img("khlibna-khata", "mark", "Знак «Хлібна хата»"),
      img("khlibna-khata", "palette", "Палітра концепту «Хлібна хата»"),
    ],
  },
  {
    slug: "rytm",
    title: "Ритм",
    industry: "Фітнес-блогер",
    category: "social",
    isConcept: true,
    short: "Енергійний стиль для фітнес-блогу",
    task: "Тренерка веде блог і продає онлайн-марафони. Потрібен впізнаваний стиль для рилс, сторіс і обкладинок.",
    solution:
      "Динамічний логотип-пульс, контрастна лаймово-чорна палітра, шаблони обкладинок рилс і сторіс-опитувань.",
    palette: ["#0E0E10", "#C6F432", "#F2F2F2"],
    cover: img("rytm", "cover", "Концепт стилю для фітнес-блогу «Ритм»"),
    gallery: [
      img("rytm", "mark", "Логотип «Ритм»"),
      img("rytm", "palette", "Палітра концепту «Ритм»"),
    ],
  },
  {
    slug: "maister-kliuch",
    title: "Майстер Ключ",
    industry: "ФОП: дрібний ремонт",
    category: "logo",
    isConcept: true,
    short: "Надійний логотип для майстра на виклик",
    task: "Майстер на виклик хоче, щоб його візитки й наліпки викликали довіру і запам'ятовувалися з першого разу.",
    solution:
      "Ключ, що утворює літеру «М», упевнений синій колір і простий шрифт, який добре читається на авто й форменому одязі.",
    palette: ["#0F2A4A", "#2F7DF6", "#EAF2FF"],
    cover: img("maister-kliuch", "cover", "Концепт логотипу «Майстер Ключ»"),
    gallery: [
      img("maister-kliuch", "mark", "Знак «Майстер Ключ»"),
      img("maister-kliuch", "palette", "Палітра концепту «Майстер Ключ»"),
    ],
  },
  {
    slug: "kviten",
    title: "Квітень",
    industry: "Квіткова крамниця",
    category: "logo",
    isConcept: true,
    short: "Легкий логотип для квіткової крамниці",
    task: "Невеликій крамниці потрібен знак, який гарно виглядає на крафтовому папері, стрічках і листівках.",
    solution: "Лінійна квітка з однієї лінії, зелено-рожева палітра, версії для штампа й тиснення.",
    palette: ["#1F4D3A", "#F28DA8", "#FDF3F5"],
    cover: img("kviten", "cover", "Концепт логотипу квіткової крамниці «Квітень»"),
    gallery: [
      img("kviten", "mark", "Знак «Квітень»"),
      img("kviten", "palette", "Палітра концепту «Квітень»"),
    ],
  },
  {
    slug: "medova-pasika",
    title: "Медова пасіка",
    industry: "Сімейна пасіка",
    category: "social",
    isConcept: true,
    short: "Instagram і етикетки для меду",
    task: "Сімейна пасіка продає мед через Instagram і на ярмарках. Потрібні впізнавані етикетки й оформлення сторінки.",
    solution: "Знак-стільник із бджолою, медова палітра, шаблони етикеток, постів і сторіс.",
    palette: ["#3D2A05", "#F2B705", "#FFF8E1"],
    cover: img("medova-pasika", "cover", "Концепт оформлення для «Медової пасіки»"),
    gallery: [
      img("medova-pasika", "mark", "Знак «Медова пасіка»"),
      img("medova-pasika", "palette", "Палітра концепту «Медова пасіка»"),
    ],
  },
];

/** Реальні роботи (isConcept: false) йдуть першими, концепти — після них, порядок усередині зберігається. */
export const portfolio: PortfolioItem[] = [...portfolioItems].sort(
  (a, b) => Number(a.isConcept) - Number(b.isConcept),
);

export const portfolioPreviewCount = 6;

export function getPortfolioItem(slug: string): PortfolioItem | undefined {
  return portfolio.find((p) => p.slug === slug);
}

export function getCategoryLabel(id: PortfolioCategory): string {
  return portfolioCategories.find((c) => c.id === id)?.label ?? "";
}

/** Згенеровані макети «примірки» для концептів (scripts/generate-assets.mjs → mock-*.svg) */
function conceptMockups(item: PortfolioItem): PortfolioImage[] {
  const m = (name: string, what: string, caption: string) =>
    img(item.slug, name, `Знак «${item.title}» ${what} (макет)`, caption);
  return [
    m("mock-cup", "на паперовому стаканчику", "Стаканчик"),
    m("mock-sign", "на вивісці над входом", "Вивіска"),
    m("mock-card", "на візитках", "Візитки"),
    m("mock-story", "у сторіс в Instagram", "Сторіс"),
  ];
}

/**
 * «Логотип у житті»: для реального кейсу — фото з inLife, для концепту — згенеровані макети.
 */
export function lifeImages(item: PortfolioItem): PortfolioImage[] {
  if (item.inLife && item.inLife.length > 0) return item.inLife;
  return item.isConcept ? conceptMockups(item) : [];
}

/** Зображення, яке картка портфоліо показує при наведенні (вивіска або перше фото «у житті») */
export function hoverImage(item: PortfolioItem): PortfolioImage | null {
  const life = lifeImages(item);
  return life.find((i) => i.src.endsWith("mock-sign.svg")) ?? life[0] ?? null;
}

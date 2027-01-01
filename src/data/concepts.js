// 16 базовых понятий (Экран 3).
// links показывают, с какими осями связано понятие и в какую сторону:
// direction +1 — поддержка понятия означает высокое значение оси,
// direction -1 — поддержка понятия означает низкое значение оси.

export const CONCEPTS = [
  {
    id: "free-market",
    term: "Свободный рынок",
    definition:
      "Система, в которой цены, производство и выбор товаров определяются главным образом спросом, предложением и конкуренцией, а не указаниями центра.",
    links: [
      { axisId: 1, direction: 1 },
      { axisId: 2, direction: 1 },
      { axisId: 3, direction: 1 },
      { axisId: 4, direction: 1 },
      { axisId: 5, direction: 1 },
      { axisId: 6, direction: 1 },
    ],
  },
  {
    id: "welfare-state",
    term: "Социальное государство",
    definition:
      "Государство берёт на себя заметную долю заботы о людях: финансирует медицину, образование и поддержку через налоги.",
    links: [
      { axisId: 5, direction: -1 },
      { axisId: 6, direction: -1 },
      { axisId: 7, direction: 1 },
    ],
  },
  {
    id: "sovereignty",
    term: "Национальный суверенитет",
    definition:
      "Страна сама принимает ключевые решения внутри страны и во внешней политике, не передавая их наднациональным органам.",
    links: [
      { axisId: 12, direction: -1 },
      { axisId: 4, direction: -1 },
      { axisId: 8, direction: -1 },
      { axisId: 9, direction: -1 },
    ],
  },
  {
    id: "cosmopolitanism",
    term: "Космополитизм",
    definition:
      "Взгляд, при котором люди и страны рассматриваются как часть одного общего пространства с общими правилами и свободным перемещением.",
    links: [
      { axisId: 12, direction: 1 },
      { axisId: 8, direction: 1 },
      { axisId: 16, direction: 1 },
      { axisId: 4, direction: 1 },
    ],
  },
  {
    id: "secularism",
    term: "Секуляризм",
    definition:
      "Отделение государственных решений и публичных институтов от религиозных правил; вера остаётся личным делом.",
    links: [
      { axisId: 15, direction: 1 },
      { axisId: 13, direction: 1 },
    ],
  },
  {
    id: "traditionalism",
    term: "Традиционализм",
    definition:
      "Опора на устоявшиеся обычаи, семью и привычный уклад как на надёжную основу общественной жизни.",
    links: [
      { axisId: 14, direction: -1 },
      { axisId: 15, direction: -1 },
      { axisId: 16, direction: -1 },
    ],
  },
  {
    id: "technocracy",
    term: "Технократия",
    definition:
      "Управление, в котором ключевые решения готовят профессиональные эксперты, опираясь на расчёты и данные.",
    links: [
      { axisId: 10, direction: -1 },
      { axisId: 19, direction: 1 },
      { axisId: 20, direction: 1 },
      { axisId: 6, direction: 1 },
    ],
  },
  {
    id: "direct-democracy",
    term: "Прямая демократия",
    definition:
      "Порядок, при котором граждане сами голосуют по важным вопросам, а не только избирают представителей.",
    links: [
      { axisId: 10, direction: 1 },
      { axisId: 9, direction: 1 },
    ],
  },
  {
    id: "meritocracy",
    term: "Меритократия",
    definition:
      "Принцип, по которому положение и доход определяются личными способностями и результатами, а не происхождением или общим уровнем.",
    links: [
      { axisId: 6, direction: 1 },
      { axisId: 5, direction: 1 },
      { axisId: 2, direction: 1 },
    ],
  },
  {
    id: "egalitarianism",
    term: "Эгалитаризм",
    definition:
      "Стремление сократить разрыв между людьми по доходу и доступу к базовым благам.",
    links: [
      { axisId: 6, direction: -1 },
      { axisId: 5, direction: -1 },
      { axisId: 2, direction: -1 },
      { axisId: 7, direction: 1 },
    ],
  },
  {
    id: "libertarianism",
    term: "Либертарианство",
    definition:
      "Взгляд, при котором приоритет отдаётся личной свободе, частной собственности и минимальному вмешательству государства.",
    links: [
      { axisId: 1, direction: 1 },
      { axisId: 3, direction: 1 },
      { axisId: 5, direction: 1 },
      { axisId: 9, direction: 1 },
      { axisId: 11, direction: 1 },
      { axisId: 13, direction: 1 },
    ],
  },
  {
    id: "protectionism",
    term: "Протекционизм",
    definition:
      "Политика защиты местных производителей от иностранной конкуренции с помощью пошлин, квот и ограничений на импорт.",
    links: [
      { axisId: 4, direction: -1 },
      { axisId: 2, direction: -1 },
      { axisId: 8, direction: -1 },
    ],
  },
  {
    id: "multiculturalism",
    term: "Мультикультурализм",
    definition:
      "Порядок, при котором разные языковые и культурные сообщества могут сохранять свои обычаи, живя в одном обществе.",
    links: [
      { axisId: 16, direction: 1 },
      { axisId: 8, direction: 1 },
      { axisId: 14, direction: 1 },
    ],
  },
  {
    id: "eco-modernism",
    term: "Эко-модернизм",
    definition:
      "Взгляд, что экологические задачи решаются через развитие технологий, чистую энергию и новую организацию городов.",
    links: [
      { axisId: 17, direction: 1 },
      { axisId: 18, direction: 1 },
      { axisId: 19, direction: 1 },
      { axisId: 20, direction: 1 },
    ],
  },
  {
    id: "pacifism",
    term: "Пацифизм",
    definition:
      "Отказ от насилия и войны как способа решать споры; опора на переговоры и общие международные правила.",
    links: [
      { axisId: 12, direction: 1 },
      { axisId: 7, direction: 1 },
      { axisId: 8, direction: 1 },
    ],
  },
  {
    id: "algorithmic-governance",
    term: "Алгоритмическое управление",
    definition:
      "Использование программ и данных для помощи в принятии решений и автоматизации повседневных процессов.",
    links: [
      { axisId: 20, direction: 1 },
      { axisId: 19, direction: 1 },
      { axisId: 10, direction: -1 },
      { axisId: 11, direction: -1 },
    ],
  },
];

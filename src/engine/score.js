import { AXES, AXIS_BY_ID, SELF_SPHERES } from "../data/axes.js";
import { IDEOLOGIES } from "../data/ideologies.js";
import { CONCEPTS } from "../data/concepts.js";

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const round1 = (n) => Math.round(n * 10) / 10;
const avg = (list) =>
  list.length ? list.reduce((a, b) => a + b, 0) / list.length : 50;
const capitalize = (str) => (str ? str[0].toUpperCase() + str.slice(1) : str);

// ---------------------------------------------------------------------------
// 1. Перевод ответов на вопросы в 20 значений осей (0–100)
// ---------------------------------------------------------------------------

export function computeAxesFromAnswers(answers, questions) {
  const grouped = Array.from({ length: 20 }, () => []);
  for (const q of questions) {
    const answer = answers[q.id];
    if (typeof answer !== "number") continue;
    const value = 50 + 50 * answer * q.direction;
    grouped[q.axisId - 1].push(value);
  }
  return grouped.map((values) =>
    values.length ? Math.round(avg(values)) : 50,
  );
}

// ---------------------------------------------------------------------------
// 2. Евклидово расстояние и поиск ближайших идеологий
// ---------------------------------------------------------------------------

export function euclideanDistance(a, b) {
  let sum = 0;
  for (let i = 0; i < 20; i += 1) {
    const delta = (a[i] ?? 50) - (b[i] ?? 50);
    sum += delta * delta;
  }
  return Math.sqrt(sum);
}

export function matchPercent(distance) {
  if (distance < 0.5) return 100;
  return clamp(
    Math.round(100 * Math.exp(-Math.pow(distance / 230, 1.6))),
    1,
    99,
  );
}

export function rankIdeologies(axes) {
  return IDEOLOGIES.map((ideology) => {
    const distance = euclideanDistance(axes, ideology.vector);
    return { ideology, distance, match: matchPercent(distance) };
  }).sort((a, b) => a.distance - b.distance);
}

// ---------------------------------------------------------------------------
// 3. Конструктор сложного названия: [Приставка] + [База] + [Тенденция]
// ---------------------------------------------------------------------------

const PREFIXES = [
  {
    key: "cooperative",
    label: "Кооперативный",
    axisId: 1,
    pole: "A",
    antonyms: ["entrepreneurial"],
  },
  {
    key: "entrepreneurial",
    label: "Предпринимательский",
    axisId: 1,
    pole: "B",
    antonyms: ["cooperative"],
  },
  {
    key: "planned",
    label: "Плановый",
    axisId: 3,
    pole: "A",
    antonyms: ["free-trade"],
  },
  {
    key: "free-trade",
    label: "Фритредерский",
    axisId: 3,
    pole: "B",
    antonyms: ["planned", "protectionist"],
    conflicts: [
      "state-socialism",
      "national-conservatism",
      "democratic-socialism",
    ],
  },
  {
    key: "protectionist",
    label: "Протекционистский",
    axisId: 4,
    pole: "A",
    antonyms: ["open-trade"],
    conflicts: ["classical-liberalism", "libertarianism", "anarcho-capitalism"],
  },
  {
    key: "open-trade",
    label: "Свободноторговый",
    axisId: 4,
    pole: "B",
    antonyms: ["protectionist"],
  },
  {
    key: "egalitarian",
    label: "Эгалитарный",
    axisId: 5,
    pole: "A",
    antonyms: ["market"],
  },
  {
    key: "market",
    label: "Рыночный",
    axisId: 5,
    pole: "B",
    antonyms: ["egalitarian"],
  },
  { key: "rehabilitative", label: "Реабилитационный", axisId: 7, pole: "B" },
  {
    key: "isolationist",
    label: "Изоляционистский",
    axisId: 8,
    pole: "A",
    antonyms: ["open-borders"],
  },
  {
    key: "open-borders",
    label: "Открытых границ",
    axisId: 8,
    pole: "B",
    antonyms: ["isolationist"],
  },
  {
    key: "centralist",
    label: "Централистский",
    axisId: 9,
    pole: "A",
    antonyms: ["anarchic"],
    conflicts: ["libertarianism", "anarcho-capitalism", "anarcho-communism"],
  },
  {
    key: "anarchic",
    label: "Анархичный",
    axisId: 9,
    pole: "B",
    antonyms: ["centralist"],
    conflicts: [
      "state-socialism",
      "national-conservatism",
      "neoconservatism",
      "paleoconservatism",
      "christian-democracy",
    ],
  },
  {
    key: "expert",
    label: "Экспертный",
    axisId: 10,
    pole: "A",
    antonyms: ["referendum"],
  },
  {
    key: "referendum",
    label: "Референдумный",
    axisId: 10,
    pole: "B",
    antonyms: ["expert"],
  },
  {
    key: "controlled",
    label: "Контролируемый",
    axisId: 11,
    pole: "A",
    antonyms: ["private"],
  },
  {
    key: "private",
    label: "Приватный",
    axisId: 11,
    pole: "B",
    antonyms: ["controlled"],
  },
  {
    key: "sovereigntist",
    label: "Суверенистский",
    axisId: 12,
    pole: "A",
    antonyms: ["globalist"],
    conflicts: ["social-liberalism", "technocracy"],
  },
  {
    key: "globalist",
    label: "Глобалистский",
    axisId: 12,
    pole: "B",
    antonyms: ["sovereigntist"],
    conflicts: [
      "national-conservatism",
      "paleoconservatism",
      "state-socialism",
    ],
  },
  {
    key: "censored",
    label: "Регулируемого слова",
    axisId: 13,
    pole: "A",
    antonyms: ["unrestricted"],
  },
  {
    key: "unrestricted",
    label: "Безцензурный",
    axisId: 13,
    pole: "B",
    antonyms: ["censored"],
  },
  {
    key: "traditionalist",
    label: "Традиционалистский",
    axisId: 14,
    pole: "A",
    antonyms: ["progressive"],
    conflicts: [
      "social-democracy",
      "democratic-socialism",
      "green-politics",
      "anarcho-communism",
    ],
  },
  {
    key: "progressive",
    label: "Прогрессивистский",
    axisId: 14,
    pole: "B",
    antonyms: ["traditionalist"],
    conflicts: [
      "paleoconservatism",
      "national-conservatism",
      "state-socialism",
    ],
  },
  {
    key: "clerical",
    label: "Клерикальный",
    axisId: 15,
    pole: "A",
    antonyms: ["secular"],
    conflicts: [
      "social-democracy",
      "democratic-socialism",
      "anarcho-communism",
      "technocracy",
      "social-liberalism",
    ],
  },
  {
    key: "secular",
    label: "Светский",
    axisId: 15,
    pole: "B",
    antonyms: ["clerical"],
  },
  {
    key: "assimilationist",
    label: "Ассимиляционистский",
    axisId: 16,
    pole: "A",
    antonyms: ["multicultural"],
    conflicts: ["green-politics", "social-liberalism", "anarcho-communism"],
  },
  {
    key: "multicultural",
    label: "Мультикультурный",
    axisId: 16,
    pole: "B",
    antonyms: ["assimilationist"],
    conflicts: ["paleoconservatism", "national-conservatism"],
  },
  {
    key: "industrial",
    label: "Индустриальный",
    axisId: 17,
    pole: "A",
    antonyms: ["eco-urban", "decarbonized"],
    conflicts: ["green-politics"],
  },
  {
    key: "decarbonized",
    label: "Декарбонизационный",
    axisId: 17,
    pole: "B",
    antonyms: ["industrial"],
    conflicts: ["paleoconservatism", "national-conservatism"],
  },
  {
    key: "consumer",
    label: "Потребительский",
    axisId: 18,
    pole: "A",
    antonyms: ["eco-urban"],
  },
  {
    key: "eco-urban",
    label: "Эко-урбанистический",
    axisId: 18,
    pole: "B",
    antonyms: ["industrial", "consumer"],
  },
  {
    key: "bio-conservative",
    label: "Биоконсервативный",
    axisId: 19,
    pole: "A",
    antonyms: ["innovative"],
  },
  {
    key: "innovative",
    label: "Инновационный",
    axisId: 19,
    pole: "B",
    antonyms: ["bio-conservative"],
  },
  {
    key: "anthropocentric",
    label: "Антропоцентричный",
    axisId: 20,
    pole: "A",
    antonyms: ["algorithmic"],
    conflicts: ["technocracy", "green-politics"],
  },
  {
    key: "algorithmic",
    label: "Алгоритмический",
    axisId: 20,
    pole: "B",
    antonyms: ["anthropocentric"],
    conflicts: ["paleoconservatism", "anarcho-communism"],
  },
];

// Защита от антонимов и прямых противоречий с самой базой.
const ANTONYM_TENDENCIES = [
  ["market", "social"],
  ["assimilation", "multicultural"],
  ["anthropocentric", "algorithmic"],
  ["ecological", "industrial"],
  ["sovereigntist", "globalist"],
  ["direct-democracy", "expertise"],
  ["secular", "traditional"],
];

const TENDENCIES = [
  {
    key: "centrism",
    phrase: "с центристскими тенденциями",
    test: (axes) => {
      const centered = axes.filter((v) => v >= 38 && v <= 62).length;
      const spread = Math.sqrt(avg(axes.map((v) => (v - 50) ** 2)));
      return centered >= 9 && spread <= 22
        ? centered / 4 + (25 - spread) / 2
        : 0;
    },
    baseConflict: (base) => {
      const spread = Math.sqrt(avg(base.vector.map((v) => (v - 50) ** 2)));
      return spread > 28;
    },
  },
  {
    key: "market",
    phrase: "с рыночными тенденциями",
    test: (axes, base) => {
      const ids = [1, 2, 3, 4, 5, 6];
      const value = avg(ids.map((id) => axes[id - 1]));
      const baseValue = avg(ids.map((id) => base.vector[id - 1]));
      return value >= 62 && value <= 78 && baseValue < 72
        ? 80 - Math.abs(value - 70)
        : 0;
    },
  },
  {
    key: "social",
    phrase: "с социальными тенденциями",
    test: (axes, base) => {
      const ids = [5, 6, 7];
      const value = avg(ids.map((id) => axes[id - 1]));
      const baseValue = avg(ids.map((id) => base.vector[id - 1]));
      return value >= 22 && value <= 38 && baseValue > 38
        ? 80 - Math.abs(value - 30)
        : 0;
    },
  },
  {
    key: "assimilation",
    phrase: "с запросом на культурную ассимиляцию",
    test: (axes, base) => {
      const value = axes[15];
      return value >= 25 && value <= 38 && base.vector[15] > 38
        ? 80 - Math.abs(value - 31)
        : 0;
    },
  },
  {
    key: "multicultural",
    phrase: "с мультикультурными тенденциями",
    test: (axes, base) => {
      const value = axes[15];
      return value >= 62 && value <= 75 && base.vector[15] < 62
        ? 80 - Math.abs(value - 69)
        : 0;
    },
  },
  {
    key: "anthropocentric",
    phrase: "с антропоцентричными тенденциями",
    test: (axes, base) => {
      const value = axes[19];
      return value >= 25 && value <= 38 && base.vector[19] > 38
        ? 80 - Math.abs(value - 31)
        : 0;
    },
  },
  {
    key: "algorithmic",
    phrase: "с алгоритмическими тенденциями",
    test: (axes, base) => {
      const value = axes[19];
      return value >= 62 && value <= 75 && base.vector[19] < 62
        ? 80 - Math.abs(value - 69)
        : 0;
    },
  },
  {
    key: "ecological",
    phrase: "с экологическими тенденциями",
    test: (axes, base) => {
      const value = avg([axes[16], axes[17]]);
      const baseValue = avg([base.vector[16], base.vector[17]]);
      return value >= 62 && value <= 78 && baseValue < 68
        ? 80 - Math.abs(value - 70)
        : 0;
    },
  },
  {
    key: "industrial",
    phrase: "с индустриальными тенденциями",
    test: (axes, base) => {
      const value = avg([axes[16], axes[17]]);
      const baseValue = avg([base.vector[16], base.vector[17]]);
      return value >= 22 && value <= 38 && baseValue > 32
        ? 80 - Math.abs(value - 30)
        : 0;
    },
  },
  {
    key: "direct-democracy",
    phrase: "с запросом на прямую демократию",
    test: (axes, base) => {
      const value = axes[9];
      return value >= 62 && value <= 78 && base.vector[9] < 62
        ? 80 - Math.abs(value - 70)
        : 0;
    },
  },
  {
    key: "expertise",
    phrase: "с опорой на экспертов",
    test: (axes, base) => {
      const value = axes[9];
      return value >= 22 && value <= 38 && base.vector[9] > 38
        ? 80 - Math.abs(value - 30)
        : 0;
    },
  },
  {
    key: "globalist",
    phrase: "с глобалистскими тенденциями",
    test: (axes, base) => {
      const value = axes[11];
      return value >= 62 && value <= 78 && base.vector[11] < 65
        ? 80 - Math.abs(value - 70)
        : 0;
    },
  },
  {
    key: "sovereigntist",
    phrase: "с суверенистскими тенденциями",
    test: (axes, base) => {
      const value = axes[11];
      return value >= 22 && value <= 38 && base.vector[11] > 35
        ? 80 - Math.abs(value - 30)
        : 0;
    },
  },
  {
    key: "order",
    phrase: "с запросом на порядок и контроль",
    test: (axes, base) => {
      const value = avg([axes[8], axes[10], axes[12]]);
      const baseValue = avg([base.vector[8], base.vector[10], base.vector[12]]);
      return value >= 22 && value <= 38 && baseValue > 38
        ? 80 - Math.abs(value - 30)
        : 0;
    },
  },
  {
    key: "secular",
    phrase: "с секулярными тенденциями",
    test: (axes, base) => {
      const value = axes[14];
      return value >= 62 && value <= 78 && base.vector[14] < 70
        ? 80 - Math.abs(value - 70)
        : 0;
    },
  },
  {
    key: "traditional",
    phrase: "с традиционалистскими тенденциями",
    test: (axes, base) => {
      const value = avg([axes[13], axes[14]]);
      const baseValue = avg([base.vector[13], base.vector[14]]);
      return value >= 22 && value <= 38 && baseValue > 38
        ? 80 - Math.abs(value - 30)
        : 0;
    },
  },
  {
    key: "decentralization",
    phrase: "с запросом на самоуправление",
    test: (axes, base) => {
      const value = axes[8];
      return value >= 62 && value <= 78 && base.vector[8] < 70
        ? 80 - Math.abs(value - 70)
        : 0;
    },
  },
];

// Защита от тавтологий: если базовая идеология уже сама стоит на этой стороне
// по связанным осям, уточнение не добавляется.
const TENDENCY_CONTEXT = {
  market: { axes: [1, 2, 3, 4, 5, 6], side: "B" },
  social: { axes: [5, 6, 7], side: "A" },
  assimilation: { axes: [16], side: "A" },
  multicultural: { axes: [16], side: "B" },
  anthropocentric: { axes: [20], side: "A" },
  algorithmic: { axes: [20], side: "B" },
  ecological: { axes: [17, 18], side: "B" },
  industrial: { axes: [17, 18], side: "A" },
  "direct-democracy": { axes: [10], side: "B" },
  expertise: { axes: [10], side: "A" },
  globalist: { axes: [12], side: "B" },
  sovereigntist: { axes: [12], side: "A" },
  order: { axes: [9, 11, 13], side: "A" },
  secular: { axes: [15], side: "B" },
  traditional: { axes: [14, 15], side: "A" },
  decentralization: { axes: [9], side: "B" },
};

function hasBaseOverlap(tendency, base) {
  if (tendency.key === "centrism") return base.id === "centrism";
  const ctx = TENDENCY_CONTEXT[tendency.key];
  if (!ctx) return false;
  const baseMean = avg(ctx.axes.map((id) => base.vector[id - 1]));
  return ctx.side === "B" ? baseMean >= 58 : baseMean <= 42;
}

function findPrefix(axes, base) {
  const candidates = [];
  for (const entry of PREFIXES) {
    const value = axes[entry.axisId - 1];
    const baseValue = base.vector[entry.axisId - 1];
    const extreme = entry.pole === "A" ? value < 20 : value > 80;
    const deviation = Math.abs(value - baseValue);
    if (!extreme || deviation < 22) continue;
    if (base.forbiddenPrefixes.includes(entry.key)) continue;
    if (entry.conflicts?.includes(base.id)) continue;
    const extremityBonus = Math.abs(value - 50) - 30;
    candidates.push({ entry, score: deviation + extremityBonus });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.entry ?? null;
}

function findTendencies(axes, base, prefixKey) {
  const triggered = TENDENCIES.map((t) => ({
    key: t.key,
    phrase: t.phrase,
    score: t.test(axes, base),
    baseConflict: t.baseConflict ? t.baseConflict(base) : false,
  }))
    .filter((t) => t.score > 0 && !t.baseConflict && !hasBaseOverlap(t, base))
    .sort((a, b) => b.score - a.score);

  const picked = [];
  for (const item of triggered) {
    if (picked.length >= 2) break;
    if (item.key === prefixKey) continue;
    const conflictsWithPrefix = ANTONYM_TENDENCIES.some(
      ([a, b]) =>
        (a === prefixKey && b === item.key) ||
        (b === prefixKey && a === item.key),
    );
    if (conflictsWithPrefix) continue;
    const conflictsWithPicked = picked.some((p) =>
      ANTONYM_TENDENCIES.some(
        ([a, b]) =>
          (a === p.key && b === item.key) || (b === p.key && a === item.key),
      ),
    );
    if (conflictsWithPicked) continue;
    picked.push(item);
  }
  return picked;
}

export function buildTitle(axes, base) {
  const prefix = findPrefix(axes, base);
  const tendencies = findTendencies(axes, base, prefix?.key);
  const core = `${prefix ? `${prefix.label} ` : ""}${base.name}`;
  const phrases = tendencies.map((t) => t.phrase);
  const joined =
    phrases.length > 1
      ? `${phrases[0]} и ${phrases[1].replace(/^с /, "")}`
      : phrases[0] || "";
  const suffix = joined ? ` ${joined}` : "";
  return {
    title: capitalize(core + suffix),
    prefix,
    tendencies: tendencies.map((t) => t.key),
  };
}

// ---------------------------------------------------------------------------
// 4. «Перевод на обычный язык» — 4 динамических вывода
// ---------------------------------------------------------------------------

export function plainLanguageBullets(axes) {
  const mean = (ids) => avg(ids.map((id) => axes[id - 1]));
  const economy = mean([1, 2, 3, 4, 5, 6]);
  const society = mean([7, 8, 13, 14, 15, 16]);
  const power = mean([9, 10, 11, 12]);
  const tech = mean([17, 18, 19, 20]);

  const economyText =
    economy < 32
      ? "В экономике вы ближе к общим правилам: важная часть крупных активов под контролем общества, а базовые услуги и налоги выравнивают возможности."
      : economy > 68
        ? "В экономике вы делаете ставку на частную инициативу: меньше ограничений для бизнеса, свободные цены и индивидуальная ответственность за доход."
        : "В экономике вы выбираете смешанный баланс: рынок и частная инициатива сочетаются с общими гарантиями и регулированием.";

  const societyText =
    society < 35
      ? "В общественных вопросах вы чаще опираетесь на привычный уклад, порядок и строгие правила, осторожнее к быстрым переменам."
      : society > 65
        ? "В общественных вопросах вы за открытость: больше свободы высказываний, светские правила и уважение к разным укладам."
        : "В общественных вопросах вы занимаете умеренную позицию: часть традиций важна, но допустимы и постепенные перемены.";

  const powerText =
    power < 35
      ? "Во власти вы цените сильный центр, предсказуемость и безопасность — в том числе контроль в цифровой среде."
      : power > 65
        ? "Во власти вы за самостоятельность регионов, прямое участие граждан и неприкосновенность личных данных."
        : "Во власти вы ищете середину: нужны и рабочие общие институты, и пространство для местных решений.";

  const techDetail =
    axes[19] <= 35
      ? "к новым технологиям и ИИ вы относитесь осторожно"
      : axes[19] >= 65
        ? "развитие ИИ и автоматизации вы принимаете"
        : "к автоматизации вы относитесь сдержанно";

  const techText =
    tech < 35
      ? `В технологиях и среде вы делаете упор на осторожность и бережное отношение к природе; ${techDetail}.`
      : tech > 65
        ? `В технологиях и среде вы за ускорение прогресса; ${techDetail}.`
        : `В технологиях и среде вы поддерживаете обновление без резких разрывов; ${techDetail}.`;

  return [
    { key: "economy", label: "Экономика", text: economyText },
    { key: "society", label: "Общество", text: societyText },
    { key: "power", label: "Власть", text: powerText },
    { key: "tech", label: "Технологии", text: techText },
  ];
}

// ---------------------------------------------------------------------------
// 5. «Ожидание vs Реальность» (Экран 1 против Экрана 2)
// ---------------------------------------------------------------------------

function sphereValue(axisValue, direction) {
  return 1 + 9 * ((direction > 0 ? axisValue : 100 - axisValue) / 100);
}

export function computeExpectationGaps(axes, selfRatings) {
  return SELF_SPHERES.map((sphere) => {
    const self = selfRatings[sphere.id];
    const totalWeight = sphere.links.reduce((sum, l) => sum + l.weight, 0);
    const real =
      sphere.links.reduce(
        (sum, l) =>
          sum + sphereValue(axes[l.axisId - 1], l.direction) * l.weight,
        0,
      ) / totalWeight;

    const contributions = sphere.links
      .map((l) => ({
        axis: AXIS_BY_ID[l.axisId],
        value: sphereValue(axes[l.axisId - 1], l.direction),
        impact:
          Math.abs(
            sphereValue(axes[l.axisId - 1], l.direction) - (self ?? 5.5),
          ) * l.weight,
      }))
      .sort((a, b) => b.impact - a.impact);

    const diff = typeof self === "number" ? real - self : 0;
    const highlight = typeof self === "number" && Math.abs(diff) >= 2.5;
    const topAxes = contributions
      .slice(0, 2)
      .map((c) => c.axis.name.toLowerCase());

    return {
      sphere,
      self: typeof self === "number" ? self : null,
      real: round1(real),
      diff: round1(diff),
      highlight,
      topAxes,
      explanation: highlight
        ? `Вы оценили сферу «${sphere.title.toLowerCase()}» на ${self}/10, но по ответам на вопросы ваша позиция ближе к ${round1(real)}/10. Сильнее всего расходятся оси «${topAxes[0]}» и «${topAxes[1]}».`
        : `Самооценка (${self}/10) и ответы на вопросы (${round1(real)}/10) здесь совпадают.`,
    };
  });
}

// ---------------------------------------------------------------------------
// 6. Матрица концептов: когнитивные диссонансы
// ---------------------------------------------------------------------------

export function computeConceptMatches(axes, conceptRatings) {
  return CONCEPTS.map((concept) => {
    const entry = conceptRatings[concept.id] || {};
    const totalWeight = concept.links.reduce(
      (sum, l) => sum + (l.weight ?? 1),
      0,
    );
    const implied =
      concept.links.reduce((sum, l) => {
        const weight = l.weight ?? 1;
        return sum + sphereValue(axes[l.axisId - 1], l.direction) * weight;
      }, 0) / totalWeight;

    const linksDetail = concept.links
      .map((l) => ({
        axis: AXIS_BY_ID[l.axisId],
        value: sphereValue(axes[l.axisId - 1], l.direction),
        impact: Math.abs(
          sphereValue(axes[l.axisId - 1], l.direction) - (entry.rating ?? 5.5),
        ),
      }))
      .sort((a, b) => b.impact - a.impact);

    const unknown = Boolean(entry.unknown);
    const rating =
      typeof entry.rating === "number" && !unknown ? entry.rating : null;
    const diff = rating !== null ? rating - implied : 0;
    const dissonance = rating !== null && Math.abs(diff) >= 2.5;
    const topAxes = linksDetail
      .slice(0, 2)
      .map((l) => l.axis.name.toLowerCase());

    return {
      concept,
      rating,
      unknown,
      implied: round1(implied),
      diff: round1(diff),
      dissonance,
      topAxes,
      explanation: dissonance
        ? rating > implied
          ? `Вы оценили «${concept.term}» на ${rating}/10, но по осям «${topAxes[0]}» и «${topAxes[1]}» ваши ответы ближе к ${round1(implied)}/10. Само понятие вам ближе, чем связанные с ним практические решения.`
          : `Вы оценили «${concept.term}» на ${rating}/10, хотя по осям «${topAxes[0]}» и «${topAxes[1]}» ваши ответы ближе к ${round1(implied)}/10. На практике вы поддерживаете часть идей этого понятия.`
        : "",
    };
  });
}

// ---------------------------------------------------------------------------
// 7. Кодирование профиля для шаринга через URL-хэш
// ---------------------------------------------------------------------------

const BASE36_CHAR = /^[0-9a-z]$/i;

export function encodeProfile(values) {
  return values
    .slice(0, 20)
    .map((v) =>
      Math.round(clamp(Number(v) || 0, 0, 100))
        .toString(36)
        .padStart(2, "0"),
    )
    .join("")
    .toUpperCase();
}

export function decodeProfile(input) {
  if (!input || typeof input !== "string") return null;
  let raw = input.trim();
  // Принимаем и полную ссылку вида https://...#profile=..., и сам код
  const hashIndex = raw.indexOf("#");
  if (hashIndex !== -1) raw = raw.slice(hashIndex + 1);
  const queryIndex = raw.indexOf("?");
  if (queryIndex !== -1) raw = raw.slice(queryIndex + 1);
  if (raw.startsWith("#profile=")) raw = raw.slice("#profile=".length);
  if (raw.startsWith("profile=")) raw = raw.slice("profile=".length);
  raw = raw.replace(/\s+/g, "");
  if (!raw) return null;

  if (raw.includes("-")) {
    const parts = raw.split("-");
    if (parts.length !== 20) return null;
    const nums = parts.map((p) => Number(p));
    if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 100)) return null;
    return nums;
  }

  const compact = raw.toUpperCase();
  if (compact.length !== 40) return null;
  const nums = [];
  for (let i = 0; i < 40; i += 2) {
    const a = compact[i];
    const b = compact[i + 1];
    if (!BASE36_CHAR.test(a) || !BASE36_CHAR.test(b)) return null;
    const n = parseInt(a + b, 36);
    if (Number.isNaN(n) || n > 100) return null;
    nums.push(n);
  }
  return nums;
}

export function getProfileFromHash(hash = window.location.hash) {
  const match = /^#profile=(.+)$/i.exec(hash || "");
  if (!match) return null;
  return decodeProfile(match[1]);
}

export function buildShareUrl(values) {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#profile=${encodeProfile(values)}`;
}

// ---------------------------------------------------------------------------
// 8. Сводный расчёт результата
// ---------------------------------------------------------------------------

export function analyzeProfile(axes) {
  const ranked = rankIdeologies(axes);
  const primary = ranked[0];
  const alternative = ranked[1];
  const { title, prefix, tendencies } = buildTitle(axes, primary.ideology);
  return {
    axes,
    primary,
    alternative,
    ranked,
    title,
    prefix,
    tendencies,
    bullets: plainLanguageBullets(axes),
  };
}

export function getAxisGroupMean(axes, ids) {
  return Math.round(avg(ids.map((id) => axes[id - 1])));
}

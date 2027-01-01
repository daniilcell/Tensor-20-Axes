// Цветной цикл для нумерации блоков: teal → amber → violet
export const TONES = [
  "bg-poleA text-paper",
  "bg-poleB text-paper",
  "bg-violet text-violetOn",
];

export const SOLIDS = ["bg-poleA", "bg-poleB", "bg-violet"];

export const toneAt = (index) => TONES[index % TONES.length];

export const solidAt = (index) => SOLIDS[index % SOLIDS.length];

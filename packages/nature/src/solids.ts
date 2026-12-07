import { type Elements, elementsOf, type Mixture, metalsOf } from "./cloud.ts";
import * as Real from "./real.ts";

type Atom = keyof Elements | "hydrogen";

export interface Solids {
  iron: number;
  rock: number;
  water: number;
  ice: number;
  mass: number;
  bound: Record<Atom, number>;
}

type Formula = Partial<Record<Atom, number>>;
type Made = [name: Name, count: number][];

interface Species {
  formula: Formula;
  heat: number;
  frozen: "water" | "ice" | null;
}

const WEIGHTS: Record<Atom, number> = {
  hydrogen: 1.008,
  carbon: 12.011,
  oxygen: 15.999,
  magnesium: 24.305,
  silicon: 28.085,
  sulfur: 32.06,
  iron: 55.845,
};
const ATOMS: Atom[] = ["hydrogen", "carbon", "oxygen", "magnesium", "silicon", "sulfur", "iron"];
const METAL: Atom[] = ["iron", "sulfur"];
const DUST_TO_GAS = 0.0149;
const CARBON_SHARES = { monoxide: 0.45, dioxide: 0.1 };
const RUST_SHARES = { magnetite: 1 / 6, hematite: 1 / 4 };
const RUSTING = 371;
const SULFIDING = 672;

const SPECIES = {
  metal: { formula: { iron: 1 }, heat: 1338, frozen: null },
  troilite: { formula: { iron: 1, sulfur: 1 }, heat: SULFIDING, frozen: null },
  magnetite: { formula: { iron: 3, oxygen: 4 }, heat: RUSTING, frozen: null },
  hematite: { formula: { iron: 2, oxygen: 3 }, heat: RUSTING, frozen: null },
  olivine: { formula: { magnesium: 2, silicon: 1, oxygen: 4 }, heat: 1343, frozen: null },
  periclase: { formula: { magnesium: 1, oxygen: 1 }, heat: 1343, frozen: null },
  pyroxene: { formula: { magnesium: 1, silicon: 1, oxygen: 3 }, heat: 1314, frozen: null },
  quartz: { formula: { silicon: 1, oxygen: 2 }, heat: 1314, frozen: null },
  water: { formula: { hydrogen: 2, oxygen: 1 }, heat: 150, frozen: "water" },
  dioxide: { formula: { carbon: 1, oxygen: 2 }, heat: 47, frozen: "ice" },
  methane: { formula: { carbon: 1, hydrogen: 4 }, heat: 30, frozen: "ice" },
  monoxide: { formula: { carbon: 1, oxygen: 1 }, heat: 20, frozen: "ice" },
} satisfies Record<string, Species>;

type Name = keyof typeof SPECIES;

export const FREEZING: number[] = [
  ...new Set(Object.values(SPECIES).map(({ heat }: Species) => heat)),
].sort((left, right) => left - right);

const formulaOf = (name: Name): Formula => SPECIES[name].formula;

const oxygenIn = (made: Made) =>
  made.reduce((sum, [name, count]) => sum + count * (formulaOf(name).oxygen ?? 0), 0);

const scaled = (made: Made, share: number): Made =>
  made.map(([name, count]) => [name, count * share]);

const granted = (made: Made, oxygen: number) => Math.min(1, oxygen / oxygenIn(made) || 0);

function silicatesOf({ magnesium, silicon }: Elements): Made {
  if (magnesium <= silicon) {
    return [
      ["pyroxene", magnesium],
      ["quartz", silicon - magnesium],
    ];
  }
  return magnesium < 2 * silicon
    ? [
        ["pyroxene", 2 * silicon - magnesium],
        ["olivine", magnesium - silicon],
      ]
    : [
        ["olivine", silicon],
        ["periclase", magnesium - 2 * silicon],
      ];
}

function speciesOf(elements: Elements, heat: number): Made {
  const whole = silicatesOf(elements);
  const silicates = scaled(whole, granted(whole, elements.oxygen));
  const left = elements.oxygen - oxygenIn(silicates);
  const troilite = heat > SULFIDING ? 0 : Math.min(elements.sulfur, elements.iron);
  const free = elements.iron - troilite;
  const rust: Made =
    heat > RUSTING
      ? []
      : [
          ["magnetite", RUST_SHARES.magnetite * free],
          ["hematite", RUST_SHARES.hematite * free],
        ];
  const rusted = rust.length > 0 ? granted(rust, left) : 0;
  const spare = left - rusted * oxygenIn(rust);
  const gases: Made = [
    ["monoxide", CARBON_SHARES.monoxide * elements.carbon],
    ["dioxide", CARBON_SHARES.dioxide * elements.carbon],
  ];
  const burnt = granted(gases, spare);
  const { monoxide, dioxide } = CARBON_SHARES;
  return [
    ...silicates,
    ["troilite", troilite],
    ["metal", free * (1 - rusted)],
    ...scaled(rust, rusted),
    ...scaled(gases, burnt),
    ["methane", elements.carbon * (1 - (monoxide + dioxide) * burnt)],
    ["water", spare - burnt * oxygenIn(gases)],
  ];
}

const massOf = (formula: Formula) =>
  ATOMS.reduce((sum, atom) => sum + WEIGHTS[atom] * (formula[atom] ?? 0), 0);

const metalOf = (formula: Formula) =>
  METAL.reduce((sum, atom) => sum + WEIGHTS[atom] * (formula[atom] ?? 0), 0);

export function condensed(elements: Elements, heat: number): Solids {
  const parts = { iron: 0, rock: 0, water: 0, ice: 0 };
  const bound = { hydrogen: 0, carbon: 0, oxygen: 0, magnesium: 0, silicon: 0, sulfur: 0, iron: 0 };
  for (const [name, count] of speciesOf(elements, heat)) {
    const { formula, heat: least, frozen }: Species = SPECIES[name];
    if (heat > least) {
      continue;
    }
    for (const atom of ATOMS) {
      bound[atom] += count * (formula[atom] ?? 0);
    }
    if (frozen === null) {
      const metal = count * metalOf(formula);
      parts.iron += metal;
      parts.rock += count * massOf(formula) - metal;
    } else {
      parts[frozen] += count * massOf(formula);
    }
  }
  const mass = parts.iron + parts.rock + parts.water + parts.ice;
  const share = (part: number) => (mass > 0 ? part / mass : 0);
  return {
    iron: share(parts.iron),
    rock: share(parts.rock),
    water: share(parts.water),
    ice: share(parts.ice),
    mass,
    bound,
  };
}

export function solidsOf(mixture: Mixture, heat: number): Solids & { dust: number } {
  const elements = elementsOf(mixture);
  const solids = condensed(elements, heat);
  const whole = DUST_TO_GAS * Real.pow(10, metalsOf(mixture));
  return { ...solids, dust: (whole * solids.mass) / condensed(elements, 0).mass };
}

export function ironOf(elements: Elements): number {
  const metal = WEIGHTS.iron * elements.iron;
  const silicates = silicatesOf(elements).reduce(
    (sum, [name, count]) => sum + count * massOf(formulaOf(name)),
    0,
  );
  return metal / (metal + silicates);
}

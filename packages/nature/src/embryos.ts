export interface EmbryoPlace {
  aluminium: number;
  formed: number;
  radius: number;
  temperature: number;
  water: number;
}

export type EmbryoWater = (place: EmbryoPlace) => number | undefined;

export const embryoWater: EmbryoWater = () => undefined;

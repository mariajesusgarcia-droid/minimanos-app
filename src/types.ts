export type AgeRange = '0-2' | '3-5' | '6+';
export type Material = 'Reciclados' | 'Papel' | 'Pintura' | 'Naturaleza';
export type CraftType = 'Sensorial' | 'Decoración' | 'Juego' | 'Regalo';

export interface Craft {
  id: string;
  title: string;
  description: string;
  age: AgeRange;
  material: Material;
  type: CraftType;
  time: string;
  imageUrl: string;
  videoPlaceholder?: boolean;
}

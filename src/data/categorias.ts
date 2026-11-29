export type Categoria = {
  slug: string;
  nombre: string;
};

// Para agregar una categoría nueva: sumarla acá y usar su slug en productos.json
export const CATEGORIAS: Categoria[] = [
  { slug: "celulares", nombre: "Celulares" },
  { slug: "pc-y-partes", nombre: "PC y partes" },
  { slug: "audio", nombre: "Audio" },
  { slug: "accesorios", nombre: "Accesorios" },
];

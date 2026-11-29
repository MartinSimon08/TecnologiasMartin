export type Producto = {
  id: string;
  nombre: string;
  categoria: string;
  marca: string;
  precio: number;
  moneda?: "USD";
  descripcion: string;
  especificaciones?: Record<string, string>;
  imagenes: string[];
};

export const formatearPrecio = (p: Producto) =>
  p.moneda === "USD" ? `USD ${p.precio.toLocaleString("es-AR")}` : `$${p.precio.toLocaleString("es-AR")}`;

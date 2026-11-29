export const TIENDA = {
  nombre: "TecnologiasMartin",
  whatsapp: "5492942650552",
  whatsappVisible: "+54 9 2942 650552",
  zona: "Zona Plaza Rocha",
};

export const whatsappLink = (mensaje?: string) =>
  `https://wa.me/${TIENDA.whatsapp}` + (mensaje ? `?text=${encodeURIComponent(mensaje)}` : "");

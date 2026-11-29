import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import productosData from "../data/productos.json";
import { CATEGORIAS } from "../data/categorias";
import { whatsappLink } from "../config";
import type { Producto } from "../types";
import { formatearPrecio } from "../types";
import "./producto-detalle.css";

const PLACEHOLDER = "/img/placeholder.svg";

export default function ProductoDetalle() {
  const { id } = useParams();
  const producto = (productosData as Producto[]).find((p) => p.id === id);
  const [seleccionada, setSeleccionada] = useState(0);

  if (!producto) {
    return (
      <div className="producto-detalle-container">
        <div className="not-found">
          <h1>Producto no encontrado</h1>
          <Link to="/productos" className="back-link">Volver a la tienda</Link>
        </div>
      </div>
    );
  }

  const categoria = CATEGORIAS.find((c) => c.slug === producto.categoria);
  const imagenes = producto.imagenes.length ? producto.imagenes : [PLACEHOLDER];

  return (
    <div className="producto-detalle-container">
      <div className="breadcrumb">
        <Link to="/productos">Inicio</Link> /{" "}
        {categoria && <><Link to={`/productos/${categoria.slug}`}>{categoria.nombre}</Link> / </>}
        <span>{producto.nombre}</span>
      </div>

      <div className="detalle-content">
        <div className="detalle-imagenes">
          <div className="thumbnails">
            {imagenes.map((img, i) => (
              <img key={img + i} src={img} alt={`${producto.nombre} ${i + 1}`} className={i === seleccionada ? "activa" : ""} onClick={() => setSeleccionada(i)} />
            ))}
          </div>
          <div className="main-image">
            <img src={imagenes[seleccionada] ?? PLACEHOLDER} alt={producto.nombre} />
          </div>
        </div>

        <div className="detalle-info">
          <h1 className="detalle-nombre">{producto.nombre}</h1>
          <div className="detalle-meta">
            <span className="detalle-tipo">{producto.marca.toUpperCase()}</span>
          </div>
          <p className="detalle-precio">{formatearPrecio(producto)}</p>

          {producto.especificaciones && (
            <div className="detalle-caracteristicas">
              <h3>Características</h3>
              <ul>
                {Object.entries(producto.especificaciones).map(([k, v]) => (
                  <li key={k}><strong>{k}:</strong> {v}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="detalle-descripcion">
            <h3>Descripción</h3>
            <p>{producto.descripcion || "Consultanos por WhatsApp para más detalles."}</p>
          </div>

          <div className="detalle-acciones">
            <a href={whatsappLink(`Hola! Quiero consultar por ${producto.nombre}`)} target="_blank" rel="noopener noreferrer" className="btn-consultar">
              Consultar Disponibilidad
            </a>
            <Link to={categoria ? `/productos/${categoria.slug}` : "/productos"} className="btn-volver">Volver a la tienda</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import productosData from "../data/productos.json";
import { CATEGORIAS } from "../data/categorias";
import type { Producto } from "../types";
import { formatearPrecio } from "../types";
import "./catalogo.css";

export default function Catalogo() {
  const { categoria } = useParams();
  const categoriaActual = CATEGORIAS.find((c) => c.slug === categoria);

  const [ordenamiento, setOrdenamiento] = useState("destacados");
  const productos = useMemo(() => {
    const resultado = (productosData as Producto[]).filter(
      (p) => !categoriaActual || p.categoria === categoriaActual.slug
    );

    if (ordenamiento === "precio-asc") resultado.sort((a, b) => a.precio - b.precio);
    if (ordenamiento === "precio-desc") resultado.sort((a, b) => b.precio - a.precio);
    return resultado;
  }, [categoriaActual, ordenamiento]);

  if (categoria && !categoriaActual) return <Navigate to="/productos" replace />;

  return (
    <div className="catalogo-container">
      <div className="breadcrumb">
        <Link to="/productos">Inicio</Link>
        <span className="separator">/</span>
        <span>{categoriaActual ? categoriaActual.nombre : "Todos los productos"}</span>
      </div>

      <div className="content-wrapper">
        <aside className="sidebar">
          <h2 className="sidebar-title">Categorías</h2>
          <div className="filter-section">
            <div className="chips">
              <Link to="/productos" className={`chip${!categoriaActual ? " active" : ""}`}>Todos</Link>
              {CATEGORIAS.map((c) => (
                <Link key={c.slug} to={`/productos/${c.slug}`} className={`chip${categoria === c.slug ? " active" : ""}`}>
                  {c.nombre}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <main className="main-content">
          <div className="products-header">
            <p className="results-count">Mostrando {productos.length} productos</p>
            <select value={ordenamiento} onChange={(e) => setOrdenamiento(e.target.value)} className="sort-select">
              <option value="destacados">Destacados</option>
              <option value="precio-asc">Precio: Menor a Mayor</option>
              <option value="precio-desc">Precio: Mayor a Menor</option>
            </select>
          </div>

          <div className="products-grid">
            {productos.map((p) => (
              <Link key={p.id} to={`/producto/${p.id}`} className="product-card">
                <div className="product-image">
                  <img src={p.imagenes[0] || "/img/placeholder.svg"} alt={p.nombre} />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{p.nombre}</h3>
                  <p className="product-type">{p.marca.toUpperCase()}</p>
                  <p className="product-price">{formatearPrecio(p)}</p>
                </div>
              </Link>
            ))}
          </div>

          {productos.length === 0 && (
            <div className="no-results">
              <p>No se encontraron productos con los filtros seleccionados</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { TIENDA } from "../config";
import { CATEGORIAS } from "../data/categorias";
import "./Navbar.css";

const elementosMenu = [
  ...CATEGORIAS.map((c) => ({ nombre: c.nombre, enlace: `/productos/${c.slug}` })),
  { nombre: "Sobre nosotros", enlace: "/nosotros" },
];

const BarraNavegacion = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="barra-navegacion">
      <div className="contenedor-barra">
        <div className="lado-izquierdo">
          <Link to="/productos" className="logo-barra">{TIENDA.nombre}</Link>

          <div className="enlaces-barra">
            {elementosMenu.map((item) => (
              <div key={item.nombre} className="item-menu">
                <Link to={item.enlace} className="enlace-menu">{item.nombre}</Link>
              </div>
            ))}
          </div>
        </div>

        <div className="lado-derecho">
          <button onClick={() => setMenuAbierto(!menuAbierto)} className="boton-menu" aria-label="Menú">
            {menuAbierto ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuAbierto && (
        <div className="menu-movil">
          {elementosMenu.map((item) => (
            <Link key={item.nombre} to={item.enlace} className="enlace-movil" onClick={() => setMenuAbierto(false)}>
              {item.nombre}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default BarraNavegacion;

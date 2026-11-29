import React from "react";
import { whatsappLink } from "../config";
import "./botonwsp.css";

export default function Botonwsp() {
  return (
    <a href={whatsappLink()} className="btn-wsp" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
      <i className="fa fa-whatsapp"></i>
    </a>
  );
}

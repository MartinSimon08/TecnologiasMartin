import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from './components/navbar';
import Nosotros from './components/Nosotros';
import Botonwsp from './components/Botonwsp';
import Catalogo from './components/Catalogo';
import ProductoDetalle from './components/ProductoDetalle';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <Botonwsp />

        <Routes>
          <Route path="/" element={<Navigate to="/productos" replace />} />
          <Route path="/productos" element={<Catalogo />} />
          <Route path="/productos/:categoria" element={<Catalogo />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="*" element={<Navigate to="/productos" replace />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;

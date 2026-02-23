import React from 'react'
import { NavLink } from 'react-router-dom'

export const Header = () => {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark shadow sticky-top" style={{ backgroundColor: "#0f172a" }}>

      <div className="container">

        {/* LOGO */}
        <span className="navbar-brand fw-bold fs-4">🛒 Tienda de Compras</span>

        {/* BOTÓN HAMBURGUESA */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* CONTENIDO COLAPSABLE */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* RUTAS A LA DERECHA */}
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/Article">Articulos</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/Props">Props</NavLink>
            </li>

          </ul>

          {/* BUSCADOR */}
          <div className="d-flex align-items-center gap-2 ms-lg-3 mt-3 mt-lg-0">
            <input
              className="form-control"
              placeholder="Buscar productos..."
            />

            <button className="btn btn-primary d-flex align-items-center gap-2">
              <i className="bi bi-search"></i> Buscar
            </button>
          </div>

        </div>
      </div>

    </nav>

  )
}

export default Header



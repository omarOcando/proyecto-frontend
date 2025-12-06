import React from "react";
import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Header(){
  const { favorites } = useFavorites();

  return (
    <header className="header">
      <div className="brand">
        <div className="logo">RM</div>
        <div>
          <div style={{fontWeight:700, fontSize:21}}>ReactJS - Proyecto Frontend</div>
          <div style={{fontSize:14,color:"var(--muted)"}}>Demo con Rick & Morty API</div>
        </div>
      </div>

      <nav className="nav">
        <NavLink className="link" to="/">Inicio</NavLink>
        <NavLink className="link" to="/favorites">Favoritos ({favorites.length})</NavLink>
        <NavLink className="link" to="/contact">Contacto</NavLink>
      </nav>
    </header>
  );
}
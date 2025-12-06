import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_BASE } from "../api";
import { useFavorites } from "../context/FavoritesContext";

export default function CharacterDetail(){
  const { id } = useParams();
  const { data, loading, error } = useFetch(`${API_BASE}/character/${id}`);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if(loading) return <p className="info">Cargando...</p>;
  if(error) return <p className="info">Error: {error.message}</p>;
  if(!data) return <p className="info">No encontrado</p>;

  const fav = isFavorite(data.id);

  return (
    <div style={{display:"grid",gridTemplateColumns:"320px 1fr", gap:16}}>
      <div className="card">
        <img src={data.image} alt={data.name} />
        <h3>{data.name}</h3>
        <div className="badge">{data.status} - {data.species}</div>
        <div className="info">Gender: {data.gender}</div>
        <div className="info">Location: {data.location?.name}</div>
        <div className="controls">
          {fav ? (
            <button className="button ghost" onClick={()=>removeFavorite(data.id)}>Eliminar favorito</button>
          ) : (
            <button className="button" onClick={()=>addFavorite(data)}>Agregar a favoritos</button>
          )}
        </div>
      </div>

      <div>
        <h2>Detalles</h2>
        <p className="info">Origen: {data.origin?.name}</p>
        <p className="info">Creado: {new Date(data.created).toLocaleDateString()}</p>
        <h3>Apariciones (primeras 10)</h3>
        <ul className="info">
          {data.episode?.slice(0,10).map(ep => <li key={ep}>{ep}</li>)}
        </ul>
      </div>
    </div>
  );
}
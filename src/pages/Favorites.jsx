import React, { useMemo, useCallback } from "react";
import { useFavorites } from "../context/FavoritesContext";
import CharacterCard from "../components/CharacterCard";

export default function Favorites(){
  const { favorites, removeFavorite } = useFavorites();

  const list = useMemo(()=> favorites, [favorites]);

  const handleRemove = useCallback((id)=> {
    removeFavorite(id);
  }, [removeFavorite]);

  if(list.length === 0) return <p className="info">Aún no tienes favoritos — agrega desde un personaje.</p>;

  return (
    <div>
      <h1 style={{fontSize: 36}}>Favoritos</h1>
      <div className="grid">
        {list.map(ch => (
          <CharacterCard
            key={ch.id}
            character={ch}
            onRemove={()=>handleRemove(ch.id)}
            showRemove
          />
        ))}
      </div>
    </div>
  );
}
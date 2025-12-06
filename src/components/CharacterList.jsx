import React from "react";
import CharacterCard from "./CharacterCard";

export default function CharacterList({ characters = [], loading=false }) {
  if(loading) return <p className="info">Cargando personajes...</p>;
  if(!characters || characters.length === 0) return <p className="info">No hay personajes.</p>;

  return (
    <div className="grid">
      {characters.map(ch => (
        <CharacterCard key={ch.id} character={ch} />
      ))}
    </div>
  );
}
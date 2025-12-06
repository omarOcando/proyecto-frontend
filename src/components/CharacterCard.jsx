import React from "react";
import { Link } from "react-router-dom";

function CharacterCard({ character, onRemove, showRemove }) {
  return (
    <div className="card" role="article">
      <Link to={`/character/${character.id}`} style={{textDecoration:"none", color:"inherit"}}>
        <img src={character.image} alt={character.name} />
        <h3>{character.name}</h3>
      </Link>
      <div className="badge">{character.status} · {character.species}</div>
      <div className="controls">
        <Link to={`/character/${character.id}`} className="link">Ver</Link>
        {showRemove ? (
          <button className="button ghost" onClick={onRemove}>Eliminar</button>
        ) : null}
      </div>
    </div>
  );
}

export default React.memo(CharacterCard);
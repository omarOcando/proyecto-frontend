import React, { useState, useMemo, useCallback } from "react";
import CharacterList from "../components/CharacterList";
import useFetch from "../hooks/useFetch";
import { CHARACTERS_URL } from "../api";
import useDebounce from "../hooks/useDebounce";

export default function Home(){
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);

  const { data, loading, error } = useFetch(`${CHARACTERS_URL}/?page=${page}&name=${debouncedQuery}`);

  const characters = data?.results || [];
  const info = data?.info || null;

  const next = useCallback(()=> {
    if(info?.next) setPage(p => p + 1);
  }, [info]);

  const prev = useCallback(()=> {
    if(info?.prev) setPage(p => Math.max(1, p - 1));
  }, [info]);

  const listMemo = useMemo(()=> characters, [characters]);

  return (
    <div>
      <h1 style={{fontSize:36}}>Rick & Morty — Personajes</h1>

      <div className="controls">
        <input
          className="input"
          placeholder="Buscar por nombre..."
          value={query}
          onChange={(e)=>{ setQuery(e.target.value); setPage(1); }}
        />
        <button className="button ghost" onClick={()=>{ setQuery(""); setPage(1); }}>Limpiar</button>
        <div style={{marginLeft:"auto"}} className="info">
          Página {page} {loading && "· cargando..."}
        </div>
      </div>

      {error && <p className="info">Error: {error.message}</p>}

      <CharacterList characters={listMemo} loading={loading} />

      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button className="button ghost" onClick={prev} disabled={!info?.prev}>Anterior</button>
        <button className="button" onClick={next} disabled={!info?.next}>Siguiente</button>
      </div>
    </div>
  );
}
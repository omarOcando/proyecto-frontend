import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import CharacterDetail from "../pages/CharacterDetail";
import Favorites from "../pages/Favorites";
import Contact from "../pages/Contact";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/character/:id" element={<CharacterDetail />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
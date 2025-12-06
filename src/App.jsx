import React from "react";
import Router from "./routes/Router";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Router />
      </main>
      <Footer />
    </div>
  );
}
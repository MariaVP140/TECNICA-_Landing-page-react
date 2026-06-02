import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  const [filtro, setFiltro] = useState("Todas");

  const apps = [
    {
      id: 1,
      nombre: "Instagram",
      categoria: "Red Social",
      emoji: "📸",
      descripcion:
        "Comparte fotos, videos e historias con millones de usuarios.",
      usuarios: "2,000 millones de usuarios",
    },
    {
      id: 2,
      nombre: "WhatsApp",
      categoria: "Mensajería",
      emoji: "💬",
      descripcion:
        "Permite enviar mensajes, llamadas y videollamadas.",
      usuarios: "2,400 millones de usuarios",
    },
    {
      id: 3,
      nombre: "TikTok",
      categoria: "Entretenimiento",
      emoji: "🎵",
      descripcion:
        "Plataforma de videos cortos y contenido creativo.",
      usuarios: "1,500 millones de usuarios",
    },
  ];

  const categorias = [
    "Todas",
    "Red Social",
    "Mensajería",
    "Entretenimiento",
  ];

  const appsFiltradas =
    filtro === "Todas"
      ? apps
      : apps.filter(
          (app) => app.categoria === filtro
        );

  return (
    <>
      <Navbar />
      
      <Hero />
      

      <section id="apps" className="apps-section">
        <h2>📱 Aplicaciones Populares</h2>

        <div className="filtros">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltro(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid">
          {appsFiltradas.map((app) => (
            <Card key={app.id} app={app} />
          ))}
        </div>
      </section>

      <Footer />
      
    </>
  );
}

export default App;
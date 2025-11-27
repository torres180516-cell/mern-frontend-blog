import { useState } from "react";

const API_URL = "http://192.168.40.11:5000/posts"; // tu backend

export default function CreatePost({ onPostCreated }) {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo,
          contenido,
          usuario_id: 1,    // temporal, puedes cambiar por el usuario real
          categoria_id: 1,  // temporal
        }),
      });

      const newPost = await res.json();
      setTitulo("");
      setContenido("");
      onPostCreated(newPost); // para refrescar lista de posts
    } catch (error) {
      console.error("Error creando post:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="create-post-form">
      <h2>Crear Nuevo Post</h2>
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />
      <textarea
        placeholder="Contenido"
        value={contenido}
        onChange={(e) => setContenido(e.target.value)}
        required
      ></textarea>
      <button type="submit" disabled={loading}>
        {loading ? "Creando..." : "Crear Post"}
      </button>
    </form>
  );
}

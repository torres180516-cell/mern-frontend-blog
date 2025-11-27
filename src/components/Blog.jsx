import { useEffect, useState } from "react";
import CreatePost from "./CreatePost";

const API_URL = "http://192.168.40.11:5000/posts";

export default function Blog() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error al cargar posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]); // agregamos el nuevo post al inicio
  };

  return (
    <div className="blog-container">
      <CreatePost onPostCreated={handlePostCreated} />
      {posts.length === 0 ? (
        <p>No hay posts disponibles</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="post-card">
            <h2>{post.titulo}</h2>
            <p>
              <small>{new Date(post.fecha_publicacion).toLocaleDateString()}</small>
            </p>
            <p>{post.contenido}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}


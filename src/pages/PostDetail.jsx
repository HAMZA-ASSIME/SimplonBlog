import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import HeaderCom from '../components/HeaderCom';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const allArticles = JSON.parse(localStorage.getItem("localPosts")) || [];

    // Fetch from API if needed
    fetch(`https://newsapi.org/v2/top-headlines?country=us&apiKey=fa9e4be1e0e94b4baeec74117016da42`)
      .then((res) => res.json())
      .then((data) => {
        const combined = [...allArticles, ...data.articles];

        const found = combined.find(article =>
          article.id?.toString() === id ||
          encodeURIComponent(article.title) === id
        );

        setPost(found);
      });
  }, [id]);

  if (!post) return <p className="text-center mt-4">Chargement de l'article...</p>;

  return (
    <>
      <HeaderCom />
      <div className="container py-4">
        <div className="card shadow p-4">
          <img
            src={post.urlToImage || "https://writology.com/wp-content/uploads/2021/07/businessblog-1.jpg"}
            alt={post.title}
            className="img-fluid mb-3"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
          <h2 className="text-primary">{post.title}</h2>
          <p className="mt-3">{post.description}</p>
          <div className="mt-4">
            {post.url && post.url !== "#" && (
              <a href={post.url} target="_blank" rel="noreferrer" className="btn btn-secondary me-2">
                Voir l'article original
              </a>
            )}
            <Link to="/" className="btn btn-outline-primary">← Retour</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default PostDetail;

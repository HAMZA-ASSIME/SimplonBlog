import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderCom from '../components/HeaderCom';

function Homepage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', description: '', image: '' });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;

  const apiKey = "fa9e4be1e0e94b4baeec74117016da42";

  useEffect(() => {
    fetch(`https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`)
      .then((res) => res.json())
      .then((data) => {
        const localPosts = JSON.parse(localStorage.getItem("localPosts")) || [];
        setArticles([...localPosts, ...data.articles]);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des articles :", error);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const post = {
      title: newPost.title,
      description: newPost.description,
      urlToImage: newPost.image || null,
      url: "#"
    };

    const localPosts = JSON.parse(localStorage.getItem("localPosts")) || [];
    const updatedPosts = [post, ...localPosts];
    localStorage.setItem("localPosts", JSON.stringify(updatedPosts));
    setArticles([post, ...articles]);
    setNewPost({ title: '', description: '', image: '' });
    setShowForm(false);
  };

  // Pagination logic
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = articles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(articles.length / articlesPerPage);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <HeaderCom />

      <div className="container py-4">
        {loading ? (
          <p>Chargement des articles en cours...</p>
        ) : (
          <>
            <div className="row">
              {currentArticles.map((article, index) => (
                <div key={index} className="col-lg-4 col-md-6 col-12 mb-4">
                  <div className="card h-100 shadow-sm" style={{ background: "#f8f9fa", borderRadius: "12px", border: "none" }}>
                    <img
                      src={article.urlToImage ? article.urlToImage : "https://writology.com/wp-content/uploads/2021/07/businessblog-1.jpg"}
                      alt={article.title}
                      className="img-fluid mb-2"
                      style={{ height: "220px", objectFit: "cover", borderRadius: "12px 12px 0 0" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title" style={{ color: "#1a237e" }}>{article.title}</h5>
                      <p className="card-text">{article.description}</p>
                      {/* <a href={article.url} target="_blank" rel="noreferrer" className="btn btn-primary mt-auto" style={{ backgroundColor: "#1976d2", border: "none" }}>
                        Lire la suite
                      </a> */}
                      {article.url && article.url !== "#" ? (
  <a
    href={article.url}
    target="_blank"
    rel="noreferrer"
    className="btn btn-primary mt-auto"
    style={{ backgroundColor: "#1976d2", border: "none" }}
  >
    Lire la suite
  </a>
) : (
  <Link
    to={`/post/${encodeURIComponent(article.title)}`}
    className="btn btn-primary mt-auto"
    style={{ backgroundColor: "#1976d2", border: "none" }}
  >
    Lire la suite
  </Link>
)}




                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination controls */}
            <nav className="d-flex justify-content-center mt-4">
              <ul className="pagination">
                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => goToPage(i + 1)}>
                      {i + 1}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </>
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setShowForm(true)}
        className="btn btn-primary shadow"
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          fontSize: "24px",
          padding: '3px 6px 6px 6px',
          lineHeight: '17px',
          zIndex: 999,
          borderRadius: '50%',
          backgroundColor: "#1976d2"
        }}
      >+</button>

      {/* Add Post Modal */}
      {showForm && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1000 }}
        >
          <div className="bg-white p-4 rounded shadow" style={{ width: "90%", maxWidth: "500px" }}>
            <h4 className="mb-3 text-primary">Ajouter Un Nouveau Poste</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Titre</label>
                <input type="text" name="title" className="form-control" required onChange={handleInputChange} value={newPost.title} />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea name="description" className="form-control" rows="3" required onChange={handleInputChange} value={newPost.description}></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Lien de l'image (optionnel)</label>
                <input type="text" name="image" className="form-control" onChange={handleInputChange} value={newPost.image} />
              </div>
              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-primary">Enregistrer</button>
                <button type="button" className="btn btn-danger" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Homepage;
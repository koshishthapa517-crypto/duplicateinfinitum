import React, { useEffect, useState } from "react";

function Catalog() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/books.json") // fetch from public/books.json
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-4">Loading books...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Catalog</h2>
      <div className="row">
        {books.map((book) => (
          <div key={book.id} className="col-md-4 mb-3">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">Author: {book.author}</p>
                <p className="card-text">
                  <small className="text-muted">Year: {book.year}</small>
                </p>
                <button className="btn btn-primary">Borrow</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalog;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Catalog from "./Catalog";

// Pages
function Home() {
  return (
    <section className="hero text-center text-white">
      <div className="container">
        <h1>Welcome to Infinitum</h1>
        <p>Your gateway to an infinite world of books and knowledge.</p>
        <Link to="/catalog" className="btn btn-purple mt-3">
          Explore Catalog
        </Link>
      </div>
    </section>
  );
}

function Catalog() {
  const books = [
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "Pride and Prejudice", author: "Jane Austen" },
    { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  ];

  return (
    <div className="container mt-5 text-center">
      <h2>📚 Book Catalog</h2>
      <div className="row mt-4">
        {books.map((book) => (
          <div key={book.id} className="col-md-4 mb-3">
            <div className="p-3 border rounded bg-light">
              <h5>{book.title}</h5>
              <p><em>{book.author}</em></p>
              <button className="btn btn-purple">Borrow</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
useEffect(() => {
  fetch("/api/books")
    .then((res) => res.json())
    .then((data) => setBooks(data));
}, []);


function Login() {
  return (
    <div className="container mt-5 text-center">
      <h2>🔐 Login</h2>
      <p>Login form will go here.</p>
    </div>
  );
}

function Register() {
  return (
    <div className="container mt-5 text-center">
      <h2>📝 Register</h2>
      <p>Registration form will go here.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            📚 Infinitum
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/catalog">Catalog</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/register">Register</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        &copy; 2025 Infinitum Library. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;

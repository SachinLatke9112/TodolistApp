import React from 'react';
import { Link } from "react-router-dom";

export default function Header(props) {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm"
      style={{
        background: "linear-gradient(135deg, #0d6efd, #6610f2)"
      }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          📝 {props.title}
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto">
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/">
                🏠 Home
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link className="nav-link" to="/about">
                ℹ️ About
              </Link>
            </li>
          </ul>

          {props.searchbar && (
            <form className="d-flex">
              <input
                className="form-control me-2 rounded-pill"
                type="search"
                placeholder="Search Todos..."
              />
              <button
                className="btn btn-light rounded-pill px-3"
                type="submit"
              >
                🔍
              </button>
            </form>
          )}
        </div>
      </div>
    </nav>
  );
}
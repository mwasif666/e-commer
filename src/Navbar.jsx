import React from "react";
import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";

export const Navbar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Navbar
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav m-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/" className="nav-link active" aria-current="page">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">
                  Contact Us
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">
                  Sign Up
                </Link>
              </li>
            </ul>
            <form className="d-flex align-items-center gap-4" role="search">
              <div className="inputsSeacrh">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="What you are looking for?"
                  aria-label="Search"
                />
                <span className="search-icon search-icon1">
                  <FiSearch />
                </span>
              </div>
              <span className="search-icon1">
                <FaRegHeart />
              </span>
              <span className="search-icon1">
                <AiOutlineShoppingCart />
              </span>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
};

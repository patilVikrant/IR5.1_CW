import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function App() {
  return (
    <>
      <Header />
      <div className="container py-3">
        <section className="mt-5">
          <div className="row">
            <div className="col-md-12">
              <img
                src="https://placehold.co/400x300?text=Movies+Cover"
                alt="Movies Cover Image"
                className="img-fluid"
              />
            </div>
          </div>
        </section>
        <section className="mt-5">
          <div className="row">
            <div className="col-md-12">
              <h2>Our Movies</h2>
              <p>
                Explore our collection of movies spanning various genres and
                themes.
              </p>
              <Link to="/movies" className="btn btn-primary">
                View Movies
              </Link>
            </div>
          </div>
        </section>
        <section className="mt-5">
          <div className="row">
            <div className="col-md-12">
              <h2>Movie Report</h2>
              <p>Checkout our curated report on movies.</p>
              <Link to="/report" className="btn btn-primary">
                View Report
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

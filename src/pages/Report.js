import { moviesData } from "./Movies";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Report = () => {
  const mostWatchedMovie = moviesData.reduce((acc, curr) =>
    curr.views > acc.views ? curr : acc
  );

  const highestRatedMovie = moviesData.reduce((acc, curr) =>
    curr.rating > acc.rating ? curr : acc
  );

  const totalMovies = moviesData.length;

  return (
    <>
      <Header />
      <div className="container py-4">
        <h2>Movie Report</h2>
        <hr />
        <h3>Most Watched Movie</h3>
        {mostWatchedMovie && (
          <>
            <p>Title: {mostWatchedMovie.title}</p>
            <p>Views: {mostWatchedMovie.views}</p>
          </>
        )}
        <h3>Highest Rated Movie</h3>
        {highestRatedMovie && (
          <>
            <p>Title: {highestRatedMovie.title}</p>
            <p>Rating: {highestRatedMovie.rating}</p>
          </>
        )}
        <h3>Total Movies</h3>
        {totalMovies && <p>{totalMovies}</p>}
      </div>
      <Footer />
    </>
  );
};

export default Report;

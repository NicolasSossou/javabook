import Movie from "./models/Movie.js";

// Get movies from json-server
export async function loadMovies() {
  const response = await fetch("http://localhost:3000/movies");
  const data = await response.json();

  const movies = [];

  data.forEach((item) => {
    const movie = new Movie(item.title, item.price);
    movies.push(movie);
  });

  return movies;
}

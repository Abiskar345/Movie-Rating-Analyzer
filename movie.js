// Starting
const totalMovies = document.getElementById("totalMovies");
const avgRating = document.getElementById("avgRating");
const topMovie = document.getElementById("topMovie");
const topRated = document.getElementById("topRatedList");

const movies = [
  { title: "Inception", rating: 9 },
  { title: "Avatar", rating: 8 },
  { title: "Interstellar", rating: 10 },
  { title: "Batman", rating: 7 },
];

function analyzeMovie() {
  //Total Movies

  const getTotalMovies = movies.length;
  totalMovies.textContent = getTotalMovies;

  // Avg Rated Movies

  const sumMoviesRating = movies.reduce((acc, cur) => acc + cur.rating, 0);

  const getAvgRtedMovies = sumMoviesRating / getTotalMovies;
  avgRating.textContent = getAvgRtedMovies.toFixed(2);

  // Highest Rated Movie

  const highestRatedMovie = movies.reduce((acc, cur) => {
    return cur.rating > acc.rating ? cur : acc;
  });
  topMovie.textContent = `${highestRatedMovie.title} - ${highestRatedMovie.rating}`;

  //Top Rated Movies

  const getTopRatedMovies = movies.filter((movie) => movie.rating >= 8);

  topRated.innerHTML = getTopRatedMovies
    .map((movie) => `<li>${movie.title}.</li>`)
    .join("");

  //   topRated.textContent = getTopRatedMovies;
}

//END

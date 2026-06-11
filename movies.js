const MOVIE_API_KEY = "f198e49c";

const searchMovieBtn = document.getElementById("searchMovie");
const movieInput = document.getElementById("movieInput");
const movieResults = document.getElementById("movieResults");

const fetchMovies = async (title) => {
  const url = `https://www.omdbapi.com/?s=${title}&type=movie&apikey=${MOVIE_API_KEY}`;
  try {
    movieResults.innerHTML = "<p>Loading...</p>";

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error);
    }

    const cards = data.Search.map(movie => `
    <a href="https://www.imdb.com/title/${movie.imdbID}/" target="_blank" style="text-decoration:none;color:inherit;">  
      <div class="movie-card">
        <img 
  src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}"
  alt="${movie.Title}"
  onerror="this.src='https://via.placeholder.com/150';"
/>
        <h3>${movie.Title}</h3>
        <p>📅 ${movie.Year}</p>
      </div>
    </a>
    `).join("");

    movieResults.innerHTML = `
      <div class="movie-grid">
        ${cards}
      </div>
    `;

  } catch (error) {
    movieResults.innerHTML = `<p class="error">${error.message}</p>`;
  }
};

searchMovieBtn.addEventListener("click", () => {
  const title = movieInput.value.trim();

  if (title) {
    fetchMovies(title);
  }
});

movieInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchMovieBtn.click();
  }
});
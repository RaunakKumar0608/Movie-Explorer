const API_KEY = "http://www.omdbapi.com/?i=tt3896198&apikey=a8fe3475";
let moviesData = [];

async function searchMovie() {
    const query = document.getElementById("searchInput").value.trim();
    const container = document.getElementById("movieContainer");
    container.innerHTML = "";

    if (query === "") {
        alert("Please enter a movie name!");
        return;
    }

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?s=${query}&a8fe3475=${API_KEY}`
        );
        const data = await response.json();

        if (data.Response === "False") {
            container.innerHTML = `<h2>❌ Movie not found</h2>`;
            return;
        }

        moviesData = [];

        for (let movie of data.Search) {
            const details = await fetch(
                `https://www.omdbapi.com/?i=${movie.imdbID}&a8fe3475=${API_KEY}`
            );
            const movieData = await details.json();
            moviesData.push(movieData);
        }

        displayMovies(moviesData);

    } catch (error) {
        container.innerHTML = `<h2>⚠️ Something went wrong</h2>`;
    }
}

function displayMovies(movies) {
    const container = document.getElementById("movieContainer");
    container.innerHTML = "";

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}">
            <h3>${movie.Title}</h3>
            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>IMDb:</strong> ${movie.imdbRating}</p>
            <p>${movie.Plot}</p>
        `;

        container.appendChild(card);
    });
}

function sortMovies() {
    const option = document.getElementById("sortOption").value;

    let sortedMovies = [...moviesData];

    if (option === "year") {
        sortedMovies.sort((a, b) => b.Year - a.Year);
    }

    if (option === "rating") {
        sortedMovies.sort((a, b) => b.imdbRating - a.imdbRating);
    }

    displayMovies(sortedMovies);
}

const API_KEY = "a7f29446";

// Search movie function
async function searchMovie() {

    const movie =
        document.getElementById("movie").value;

    const movieDiv =
        document.getElementById("movieData");

    if (movie == "") {

        movieDiv.innerHTML =
            "<h2>Please enter a movie name</h2>";

        return;
    }

    // Loading message
    movieDiv.innerHTML =
        "<h2>Loading...</h2>";

    try {

        const response =
            await fetch(
                `https://www.omdbapi.com/?t=${movie}&apikey=${API_KEY}`
            );

        const data =
            await response.json();

        console.log(data);

        if (data.Response === "False") {

            movieDiv.innerHTML =
                "<h2>Movie not found</h2>";

            return;
        }

        movieDiv.innerHTML =

        `
        <div class="movie-card">

            <img
                src="${
                    data.Poster !== "N/A"
                    ? data.Poster
                    : "https://via.placeholder.com/300x450"
                }"
                alt="Poster">

            <div class="info">

                <h2>
                    ${data.Title}
                </h2>

                <div class="rating">
                    ⭐ ${data.imdbRating}/10
                </div>

                <p>
                    <b>Released:</b>
                    ${data.Released}
                </p>

                <p>
                    <b>Genre:</b>
                    ${data.Genre}
                </p>

                <p>
                    <b>Runtime:</b>
                    ${data.Runtime}
                </p>

                <p>
                    <b>Director:</b>
                    ${data.Director}
                </p>

                <p>
                    <b>Actors:</b>
                    ${data.Actors}
                </p>

                <p>
                    <b>Language:</b>
                    ${data.Language}
                </p>

                <p>
                    <b>Country:</b>
                    ${data.Country}
                </p>

                <p>
                    <b>Awards:</b>
                    ${data.Awards}
                </p>

                <p>
                    <b>Box Office:</b>
                    ${data.BoxOffice}
                </p>

                <p>
                    <b>Plot:</b>
                    ${data.Plot}
                </p>

            </div>

        </div>
        `;

    }
    catch (error) {

        console.log(error);

        movieDiv.innerHTML =
            "<h2>Something went wrong</h2>";
    }
}


// When user clicks a popular movie
function searchPopular(movie) {

    document
        .getElementById("movie")
        .value = movie;

    searchMovie();
}


// Search when Enter key is pressed
document
    .getElementById("movie")
    .addEventListener(
        "keypress",
        function(event) {

            if (event.key === "Enter") {
                searchMovie();
            }

        }
    );


// Show a default movie when page loads
window.onload = function() {

    searchPopular("Interstellar");

};
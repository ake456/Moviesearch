const movieSearchBox = document.getElementById("movie-search-box");
const searchList = document.getElementById("search-list");
const resultGrid = document.getElementById("result-grid");

// تحميل الأفلام من API
async function loadMovies(searchTerm) {
    try {
        const url = `https://www.omdbapi.com/?s=${searchTerm}&page=1&apikey=fc1fef96`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "True") {
            displayMovieList(data.Search);
        } else {
            searchList.innerHTML = `
                <div class="search-list-item">
                    <div class="search-item-info">
                        <h3>No Movies Found</h3>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error(error);

        searchList.innerHTML = `
            <div class="search-list-item">
                <div class="search-item-info">
                    <h3>Connection Error</h3>
                </div>
            </div>
        `;
    }
}

// البحث
function findMovies() {
    const searchTerm = movieSearchBox.value.trim();

    if (searchTerm.length > 0) {
        searchList.classList.remove("hide-search-list");
        loadMovies(searchTerm);
    } else {
        searchList.classList.add("hide-search-list");
        searchList.innerHTML = "";
    }
}

// عرض قائمة الأفلام
function displayMovieList(movies) {
    searchList.innerHTML = "";

    movies.forEach((movie) => {
        let moviePoster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "image_not_found.png";

        const movieListItem = document.createElement("div");

        movieListItem.classList.add("search-list-item");
        movieListItem.dataset.id = movie.imdbID;

        movieListItem.innerHTML = `
            <div class="search-item-thumbnail">
                <img src="${moviePoster}" alt="${movie.Title}">
            </div>

            <div class="search-item-info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
            </div>
        `;

        searchList.appendChild(movieListItem);
    });

    loadMovieDetails();
}

// تحميل تفاصيل الفيلم
function loadMovieDetails() {
    const searchListMovies =
        searchList.querySelectorAll(".search-list-item");

    searchListMovies.forEach((movie) => {
        movie.addEventListener("click", async () => {
            try {
                searchList.classList.add("hide-search-list");
                movieSearchBox.value = "";

                const response = await fetch(
                    `https://www.omdbapi.com/?i=${movie.dataset.id}&apikey=fc1fef96`
                );

                const movieDetails = await response.json();

                displayMovieDetails(movieDetails);

            } catch (error) {
                console.error(error);
            }
        });
    });
}

// عرض تفاصيل الفيلم
function displayMovieDetails(details) {

    const poster =
        details.Poster !== "N/A"
            ? details.Poster
            : "image_not_found.png";

    resultGrid.innerHTML = `
        <div class="movie-poster">
            <img src="${poster}" alt="movie poster">
        </div>

        <div class="movie-info">

            <h3 class="movie-title">${details.Title}</h3>

            <ul class="movie-misc-info">
                <li class="year">
                    Year: ${details.Year}
                </li>

                <li class="rated">
                    ${details.Rated}
                </li>

                <li class="released">
                    ${details.Released}
                </li>
            </ul>

            <p class="genre">
                <b>Genre:</b> ${details.Genre}
            </p>

            <p class="writer">
                <b>Writer:</b> ${details.Writer}
            </p>

            <p class="actors">
                <b>Actors:</b> ${details.Actors}
            </p>

            <p class="plot">
                <b>Plot:</b> ${details.Plot}
            </p>

            <p class="language">
                <b>Language:</b> ${details.Language}
            </p>

            <p class="awards">
                <i class="fas fa-award"></i>
                ${details.Awards}
            </p>

        </div>
    `;
}

// إخفاء قائمة البحث عند الضغط خارجها
window.addEventListener("click", (event) => {

    if (
        event.target.id !== "movie-search-box" &&
        !searchList.contains(event.target)
    ) {
        searchList.classList.add("hide-search-list");
    }

});
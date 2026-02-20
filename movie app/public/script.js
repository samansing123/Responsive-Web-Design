const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');
const modal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

searchBtn.addEventListener('click', async () => {
    const query = searchInput.value;
    if (!query) return;

    try {
        const response = await fetch(`/api/movies?search=${query}`);
        const data = await response.json();
        if (data.Response === "True") displayMovies(data.Search);
    } catch (err) { console.error("Search failed", err); }
});

function displayMovies(movies) {
    resultsDiv.innerHTML = '';
    movies.forEach(movie => {
        const div = document.createElement('div');
        div.className = 'movie-card';
        div.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/300'}" alt="poster">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <button class="read-more" onclick="showDetails('${movie.imdbID}')">Read More</button>
            </div>
        `;
        resultsDiv.appendChild(div);
    });
}

// Function to fetch more details using the IMDB ID
async function showDetails(id) {
    modal.style.display = "block";
    modalBody.innerHTML = "Loading...";

    try {
        
        const response = await fetch(`http://www.omdbapi.com/?apikey=e2fa7a41&i=${id}`);
        const movie = await response.json();

        modalBody.innerHTML = `
            <div style="display:flex; gap:20px;">
                <img src="${movie.Poster}" style="width:200px">
                <div>
                    <h2>${movie.Title} (${movie.Year})</h2>
                    <p><strong>Actors:</strong> ${movie.Actors}</p>
                    <p><strong>Plot:</strong> ${movie.Plot}</p>
                    <p><strong>IMDB Rating:</strong> ⭐ ${movie.imdbRating}</p>
                </div>
            </div>
        `;
    } catch (err) { modalBody.innerHTML = "Error loading details."; }
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };
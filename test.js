const API_KEY = '6a6ef6c42dba61f52ad9b38fc6dd973a';
const BASE_URL = 'https://api.themoviedb.org/3/';

const API_URL = BASE_URL + 'discover/movie?sort_by=popularity.desc&' + 'api_key=' + API_KEY + '&page=1';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const searchURL = BASE_URL + 'search/movie?api_key=' + API_KEY + '&query=';

const div_main = document.getElementById('movie-grid');
const div_search = document.getElementById('search-bar');
const search_input = document.getElementById('search-input');
const button_search = document.getElementById('button_search');

if (!div_main) {
    console.error('Element with id "movie-grid" not found in the DOM.');
}

getMovies(API_URL);
function getMovies(url) {
    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error('Network response was not ok: ' + res.status);
            return res.json();
        })
        .then(data => {
            showMovies(data.results);
        })
        .catch(err => {
            console.error('Failed to fetch movies:', err);
            if (div_main) div_main.innerHTML = '<p class="error">Failed to load movies.</p>';
        });
}

function showMovies(data) {
    if (!div_main) return;
    div_main.innerHTML = '';

    if (!data || !Array.isArray(data) || data.length === 0) {
        div_main.innerHTML = '<p>No movies found.</p>';
        return;
    }

    data.forEach(movie => {
        const { original_title, poster_path, release_date, vote_average } = movie;
        console.log(original_title, poster_path);

        const imdbRating = (vote_average !== undefined && vote_average !== null) ? Number(vote_average).toFixed(1) : 'N/A';
        const rtRating = (vote_average !== undefined && vote_average !== null) ? (Number(vote_average) * 10).toFixed(0) + '%' : 'N/A';
        const posterSrc = poster_path ? IMG_URL + poster_path : 'https://via.placeholder.com/500x750?text=No+Image';

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        movieEl.innerHTML = `<img src="${posterSrc}" class="movie-poster">
                    <div class="movie-info">
                        <p class="movie-release-date">${release_date || ''}</p>
                        <h3 class="movie-title">${original_title || 'Untitled'}</h3>
                        <div class="movie-rating">
                            <div class="imdb-rating">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/6/69/IMDB_Logo_2016.svg" alt="imdb"
                                    class="rating-logo">
                                <span>${imdbRating}</span>/10
                            </div>
                            <div class="rotten-tomatoes-rating">
                                <img src="./rt.png"
                                    alt="rotten-tomatoes" class="rating-logo">
                                <span>${rtRating}</span>
                            </div>
                        </div>
                    </div>`;
        div_main.appendChild(movieEl);
    });
}

// Attach search handler only if the button exists
if (button_search) {
    button_search.addEventListener('click', (e) => {
        e.preventDefault();
        const searchTerm = search_input ? search_input.value.trim() : '';
        if (searchTerm) {
            getMovies(searchURL + encodeURIComponent(searchTerm));
        } else {
            getMovies(API_URL);
        }
    });
} else if (search_input) {
    // fallback: allow Enter key on input to trigger search
    search_input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = search_input.value.trim();
            if (searchTerm) {
                getMovies(searchURL + encodeURIComponent(searchTerm));
            } else {
                getMovies(API_URL);
            }
        }
    });
}


// testing
const API_KEY = '6a6ef6c42dba61f52ad9b38fc6dd973a';
const BASE_URL = 'https://api.themoviedb.org/3/';

const API_URL = BASE_URL + 'discover/movie?sort_by=popularity.desc&' + 'api_key=' + API_KEY + '&page=1';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const searchURL = BASE_URL + 'search/movie?api_key=' + API_KEY + '&query=';

const div_main = document.getElementById('movie-grid');
const div_search = document.getElementById('search-bar');
const search_input = document.getElementById('search-input');
const button_search = document.getElementById('button_search');


const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YTZlZjZjNDJkYmE2MWY1MmFkOWIzOGZjNmRkOTczYSIsIm5iZiI6MTc1OTY2MDQyNS4wOTMsInN1YiI6IjY4ZTI0OTg5ZjlhMGE3ZWU1YTM2ZTEwOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.B1fRsu7nfZjmf1s8zEq_gL-O2Zd7bfNgNcwSHgaI7Z4'
    }
};


if (!div_main){
    console.error('Element with id "movie-grid" not found in the DOM.');
}

getMovies(API_URL);
function getMovies(url){
    fetch(url)
        .then(res => {
            if(!res.ok) throw new Error("Network response was not ok: " + res.status);
            return res.json();
        } )
        
        .then(data=> {
        showMovies(data.results);
    })
    .catch(err => {
        console.error('Failed to fetch movies:', err);
        if (div_main) div_main.innerHTML = '<p class="error">Failed to load movies.</p>';
    });
}

function showMovies(data){
    if(!div_main)return;
    div_main.innerHTML = '';
    if (!data || !Array.isArray(data) || data.length === 0){
        div_main.innerHTML = '<p> No Movies found</p>';
        return;
    }

    data.forEach(movie => {
        const {original_title, poster_path, release_date, vote_average} = movie;
        console.log(original_title, poster_path);

        const imdbRating = (vote_average !== undefined && vote_average !== null) ? Number(vote_average).toFixed(1) : 'N/A';
        const rtRating = (vote_average !== undefined && vote_average !== null) ? (Number(vote_average) * 10).toFixed(0) + '%' : 'N/A';
        const posterSrc = poster_path ? IMG_URL + poster_path : 'https://via.placeholder.com/500x750?text=No+Image';

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        movieEl.innerHTML = `<img src="${posterSrc}" id="movie-poster">
                    <div class="movie-info" id="movie-info">
                        <p class="movie-release-date" id="movie-release-date">${release_date}</p>
                        <h3 class="movie-title" id="movie-title">${original_title}</h3>
                        <div class="movie-rating" id="movie-rating">
                            <div class="imdb-rating">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/6/69/IMDB_Logo_2016.svg" alt="imdb"
                                    class="rating-logo">
                                <span>${imdbRating}</span>/10
                            </div>
                            <div class="rotton-tomatoes-rating">
                                <img src="./rt.png"
                                    alt="rotten-tomatoes" class="rating-logo">
                                <span>${rtRating}</span>
                            </div>
                        </div>`
        div_main.appendChild(movieEl);

    })
}
if (button_search){
    button_search.addEventListener('click', (e)=>{
        e.preventDefault();
        const searchTerm = search_input ? search_input.value.trim() : '';
        if(searchTerm){
            getMovies(searchURL + encodeURIComponent(searchTerm));
        }else{
            getMovies(API_URL);
        }
    });
 } else if (search_input){
        search_input.addEventListener('keydown', (e)=>{
            if (e.key == 'Enter'){
                e.preventDefault();
                const searchTerm = search_input ? search_input.value.trim() : '';
                if (searchTerm){
                    getMovies(searchURL + encodeURIComponent(searchTerm));
                }else{
                    getMovies(API_URL);
                }
            }
        })
    }



const heroTitleEl = document.querySelector('#hero-content h1');
const heroIMDBEl = document.querySelector('.imdb-rating span');
const heroRTEl = document.querySelector('.rotten-tomatoes-rating span');
const heroDescriptionEl = document.getElementById('hero-description');
const paginationNumbers = document.querySelectorAll('.page-number');

let topMovies = [];
let currentIndex = 0;
let intervalId;

fetch(API_URL, options)
    .then(res => {
        if (!res.ok) throw new Error("Network response was not ok: " + res.status);
        return res.json();
    })
    .then(data => {
        topMovies = (data && data.results) ? data.results.slice(0, 5) : [];
        if (topMovies.length === 0) return;
        showHeroMovie(0);
        startHeroSlideshow();
    })
    .catch(err => console.error(err));

function showHeroMovie(index){
    const movie = topMovies[index];
    if (!movie) return;

    const { original_title, overview, poster_path, backdrop_path, vote_average } = movie;

    // update text content of existing hero elements (if present)
    if (heroTitleEl) heroTitleEl.textContent = original_title || '';
    if (heroIMDBEl) heroIMDBEl.textContent = (vote_average !== undefined && vote_average !== null) ? vote_average.toFixed(1) : 'N/A';
    if (heroRTEl) heroRTEl.textContent = (vote_average !== undefined && vote_average !== null) ? `${Math.round(vote_average * 10)}%` : 'N/A';
    if (heroDescriptionEl) heroDescriptionEl.textContent = overview || "No description available.";

    // update hero section background (prefer existing hero section if available)
    const heroSectionEl = document.getElementById('hero-section') || document.querySelector('.hero-section') || document.body;
    const bgPath = backdrop_path || poster_path;
    if (heroSectionEl) {
        heroSectionEl.style.backgroundImage = `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url(${bgPath ? IMG_URL + bgPath : ''})`;
    }

    // update pagination active state
    if (paginationNumbers && paginationNumbers.length) {
        paginationNumbers.forEach((num, i) => {
            num.classList.toggle('active', i === index);
        });
    }
}


function startHeroSlideshow(){
    intervalId = setInterval(()=>{
        currentIndex = (currentIndex + 1) % topMovies.length;
        showHeroMovie(currentIndex);

    }, 3000);
}

paginationNumbers.forEach((num, index) =>{
    num.addEventListener('click', () => {
        clearInterval(intervalId);
        showHeroMovie(index);
        currentIndex = index;
        startHeroSlideshow();
    })
})


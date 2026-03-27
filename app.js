// App state
const state = {
  currentView: 'home', // home, movie-details, favorites
  darkMode: localStorage.getItem('darkMode') === 'true',
  currentMovie: null, // Default to null, will be updated dynamically
  userRatings: JSON.parse(localStorage.getItem('userRatings')) || {},
  favorites: JSON.parse(localStorage.getItem('favorites')) || {}
};

// DOM Elements
const homeView = document.getElementById('home-view');
const movieDetailsView = document.getElementById('movie-details-view');
const favoritesView = document.getElementById('favorites-view');
const homeLink = document.getElementById('home-link');
const favoritesLink = document.getElementById('favorites-link');
const backButton = document.getElementById('back-button');
const featuredMovieCard = document.getElementById('featured-movie-card');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const saveRatingBtn = document.getElementById('save-rating');
const ratingStars = document.querySelectorAll('.stars i');
const reviewText = document.getElementById('review-text');
const ratingText = document.querySelector('.rating-text');
const searchButton = document.getElementById('search-button'); // Assuming you have a search button
const movieNameInput = document.getElementById('movie-name'); // Assuming you have an input field for movie name

// Initialize the app
function init() {
  // Apply dark mode setting
  if (state.darkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.checked = true;
  }

  // Set up event listeners
  setupEventListeners();

  // Show the initial view
  showView(state.currentView);
}

// Set up event listeners
function setupEventListeners() {
  // Navigation
  homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    showView('home');
  });

  favoritesLink.addEventListener('click', (e) => {
    e.preventDefault();
    showView('favorites');
  });

  backButton.addEventListener('click', () => {
    showView('home');
  });

  // Dark mode toggle
  darkModeToggle.addEventListener('change', () => {
    state.darkMode = darkModeToggle.checked;
    document.body.classList.toggle('dark-mode', state.darkMode);
    localStorage.setItem('darkMode', state.darkMode);
  });

  // Rating stars
  ratingStars.forEach(star => {
    star.addEventListener('click', () => {
      const value = parseInt(star.getAttribute('data-value'));
      setRating(value);
    });
  });

  // Save rating button
  saveRatingBtn.addEventListener('click', saveRating);

  // Add event listener for fetching movie data
  searchButton.addEventListener('click', () => {
    const movieName = movieNameInput.value;
    if (movieName) {
      fetchMovieData(movieName);
    } else {
      alert('Enter the movie name');
    }
  });
}

// Fetch movie data from the API
async function fetchMovieData(movie) {
  const apikey = '47ca0738';
  const url = `http://www.omdbapi.com/?apikey=${apikey}&t=${movie}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.Response === 'True') {
      state.currentMovie = data; // Update the app state with the fetched movie data
      renderFeaturedMovie(); // Re-render the featured movie card
      showView('movie-details'); // Navigate to the movie details view
    } else {
      alert('The movie was not found');
    }
  } catch (error) {
    alert('Some error occurred');
  }
}

// Show the specified view
function showView(view) {
  state.currentView = view;

  // Hide all views
  homeView.classList.add('hidden');
  movieDetailsView.classList.add('hidden');
  favoritesView.classList.add('hidden');

  // Show the active view
  if (view === 'home') {
    homeView.classList.remove('hidden');
    homeLink.classList.add('active');
    favoritesLink.classList.remove('active');
  } else if (view === 'movie-details') {
    movieDetailsView.classList.remove('hidden');
    renderMovieDetails();
    homeLink.classList.remove('active');
    favoritesLink.classList.remove('active');
  } else if (view === 'favorites') {
    favoritesView.classList.remove('hidden');
    renderFavorites();
    homeLink.classList.remove('active');
    favoritesLink.classList.add('active');
  }

  // Scroll to top
  window.scrollTo(0, 0);
}

// Render the featured movie card
function renderFeaturedMovie() {
  const movie = state.currentMovie;
  if (!movie) return;

  featuredMovieCard.innerHTML = `
    <div class="poster">
      <img src="${movie.Poster}" alt="${movie.Title}">
    </div>
    <div class="content">
      <h4 class="title">${movie.Title} (${movie.Year})</h4>
      <div class="meta">${movie.Runtime} | ${movie.Genre}</div>
      <p>${truncateText(movie.Plot, 150)}</p>
      <div class="actions">
        <div class="rating">
          <i class="fas fa-star"></i>
          <span>${movie.imdbRating}/10</span>
        </div>
        <button class="details-btn" data-id="${movie.imdbID}">View Details</button>
      </div>
    </div>
  `;

  // Add event listener to the details button
  featuredMovieCard.querySelector('.details-btn').addEventListener('click', () => {
    state.currentMovie = movie;
    showView('movie-details');
  });
}

// Render movie details
function renderMovieDetails() {
  const movie = state.currentMovie;
  const userRating = state.userRatings[movie.imdbID] || null;
  const isFavorite = state.favorites[movie.imdbID] || false;

  // Render poster
  document.querySelector('.movie-poster').innerHTML = `
    <img src="${movie.Poster}" alt="${movie.Title}">
  `;

  // Render movie info
  document.querySelector('.movie-info').innerHTML = `
    <div class="title">
      ${movie.Title} (${movie.Year})
      <button class="favorite ${isFavorite ? 'active' : ''}" data-id="${movie.imdbID}">
        <i class="fas fa-heart"></i>
      </button>
    </div>
    <div class="meta">
      <span>${movie.Rated}</span>
      <span>${movie.Runtime}</span>
      ${movie.Genre.split(', ').map(genre => `<span>${genre}</span>`).join('')}
      <span>${movie.Released}</span>
    </div>
    <div class="plot">
      ${movie.Plot}
    </div>
    <div class="details">
      <div class="detail-item">
        <i class="fas fa-user"></i>
        <span><strong>Director:</strong> ${movie.Director}</span>
      </div>
      <div class="detail-item">
        <i class="fas fa-users"></i>
        <span><strong>Actors:</strong> ${movie.Actors}</span>
      </div>
      <div class="detail-item">
        <i class="fas fa-globe"></i>
        <span><strong>Country:</strong> ${movie.Country}</span>
      </div>
      <div class="detail-item">
        <i class="fas fa-language"></i>
        <span><strong>Language:</strong> ${movie.Language}</span>
      </div>
      ${movie.Awards !== 'N/A' ? `
        <div class="detail-item">
          <i class="fas fa-award"></i>
          <span><strong>Awards:</strong> ${movie.Awards}</span>
        </div>
      ` : ''}
      ${movie.BoxOffice !== 'N/A' ? `
        <div class="detail-item">
          <i class="fas fa-dollar-sign"></i>
          <span><strong>Box Office:</strong> ${movie.BoxOffice}</span>
        </div>
      ` : ''}
    </div>
  `;

  // Render rating chart
  renderRatingChart(movie.Ratings);

  // Setup user rating area
  if (userRating) {
    setRating(userRating.rating);
    reviewText.value = userRating.review || '';
  } else {
    resetRating();
  }

  // Add event listener to favorite button
  document.querySelector('.favorite').addEventListener('click', toggleFavorite);
}

// Render rating comparison chart
function renderRatingChart(ratings) {
  const chartContainer = document.querySelector('.ratings-chart');
  chartContainer.innerHTML = '';

  if (!ratings || ratings.length === 0) {
    chartContainer.innerHTML = '<p>No ratings available</p>';
    return;
  }

  // Process ratings to a standard scale (0-100)
  const processedRatings = ratings.map(rating => {
    let value = 0;
    const source = rating.Source;
    
    // Process IMDb ratings (x/10)
    if (source === 'Internet Movie Database') {
      const match = rating.Value.match(/(\d+\.\d+)\/10/);
      if (match && match[1]) {
        value = parseFloat(match[1]) * 10;
      }
    }
    // Process Rotten Tomatoes (x%)
    else if (source === 'Rotten Tomatoes') {
      const match = rating.Value.match(/(\d+)%/);
      if (match && match[1]) {
        value = parseInt(match[1]);
      }
    }
    // Process Metacritic (x/100)
    else if (source === 'Metacritic') {
      const match = rating.Value.match(/(\d+)\/100/);
      if (match && match[1]) {
        value = parseInt(match[1]);
      }
    }
    
    return {
      source: source,
      value: value,
      originalValue: rating.Value,
      cssClass: source === 'Internet Movie Database' ? 'imdb' : 
                source === 'Rotten Tomatoes' ? 'rotten-tomatoes' : 
                'metacritic'
    };
  });

  // Create chart items
  processedRatings.forEach(rating => {
    const chartItem = document.createElement('div');
    chartItem.className = `chart-item ${rating.cssClass}`;
    chartItem.innerHTML = `
      <div class="chart-label">${rating.source}</div>
      <div class="chart-bar">
        <div class="chart-bar-fill" style="width: ${rating.value}%"></div>
        <span class="chart-value">${rating.originalValue}</span>
      </div>
    `;
    chartContainer.appendChild(chartItem);
  });
}

// Render favorites view
function renderFavorites() {
  const favoritesContainer = document.querySelector('.favorites-container');
  const favoriteIds = Object.keys(state.favorites).filter(id => state.favorites[id]);

  if (favoriteIds.length === 0) {
    favoritesContainer.innerHTML = `
      <div class="no-favorites">
        <p>You haven't added any movies to your favorites yet.</p>
        <button id="browse-movies-btn">Browse Movies</button>
      </div>
    `;
    document.getElementById('browse-movies-btn').addEventListener('click', () => {
      showView('home');
    });
    return;
  }

  favoritesContainer.innerHTML = '';

  favoriteIds.forEach(async (id) => {
    const apikey = '47ca0738';
    const url = `http://www.omdbapi.com/?apikey=${apikey}&i=${id}`;
    try {
      const response = await fetch(url);
      const movie = await response.json();
      if (movie.Response === 'True') {
        const movieCard = createMovieCard(movie);
        favoritesContainer.appendChild(movieCard);
      }
    } catch (error) {
      console.error('Error fetching favorite movie:', error);
    }
  });
}

// Create movie card element
function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.innerHTML = `
    <div class="poster">
      <img src="${movie.Poster}" alt="${movie.Title}">
    </div>
    <div class="content">
      <h4 class="title">${movie.Title} (${movie.Year})</h4>
      <div class="meta">${movie.Runtime} | ${movie.Genre.split(',')[0]}</div>
      <div class="actions">
        <div class="rating">
          <i class="fas fa-star"></i>
          <span>${movie.imdbRating}/10</span>
        </div>
        <button class="favorite active">
          <i class="fas fa-heart"></i>
        </button>
      </div>
    </div>
  `;

  // Add event listeners
  card.addEventListener('click', (e) => {
    // Ignore click if it's on the favorite button
    if (!e.target.closest('.favorite')) {
      state.currentMovie = movie;
      showView('movie-details');
    }
  });

  card.querySelector('.favorite').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(movie.imdbID);
    renderFavorites();
  });

  return card;
}

// Toggle favorite status for a movie
function toggleFavorite(e) {
  const movieId = e.target.closest('.favorite').getAttribute('data-id') || state.currentMovie.imdbID;
  state.favorites[movieId] = !state.favorites[movieId];
  
  // Update UI
  document.querySelectorAll(`.favorite[data-id="${movieId}"]`).forEach(btn => {
    btn.classList.toggle('active', state.favorites[movieId]);
  });
  
  // Save to localStorage
  localStorage.setItem('favorites', JSON.stringify(state.favorites));
}

// Set rating stars
function setRating(value) {
  ratingStars.forEach(star => {
    const starValue = parseInt(star.getAttribute('data-value'));
    if (starValue <= value) {
      star.classList.remove('far');
      star.classList.add('fas', 'active');
    } else {
      star.classList.remove('fas', 'active');
      star.classList.add('far');
    }
  });
  
  ratingText.textContent = value ? `${value}/5 stars` : 'Click to rate';
}

// Reset rating input
function resetRating() {
  setRating(0);
  reviewText.value = '';
}

// Save user rating
function saveRating() {
  const movie = state.currentMovie;
  const ratingValue = document.querySelectorAll('.stars i.active').length;
  
  if (!ratingValue) {
    alert('Please select a rating');
    return;
  }
  
  // Save the rating
  state.userRatings[movie.imdbID] = {
    movieId: movie.imdbID,
    movieTitle: movie.Title,
    rating: ratingValue,
    review: reviewText.value,
    date: new Date().toISOString()
  };
  
  // Save to localStorage
  localStorage.setItem('userRatings', JSON.stringify(state.userRatings));
  
  // Show confirmation
  alert('Your rating has been saved!');
}

// Helper function to truncate text
function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
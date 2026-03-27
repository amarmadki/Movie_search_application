# Simple Movie Database Application

A lightweight movie database application that allows users to view movie details, rate movies, and save favorites. This application is built using HTML, CSS, and JavaScript with data stored in browser localStorage.

## Features

- **Movie Details:** View comprehensive movie information (title, cast, plot, ratings, etc.)
- **Rating Comparison:** Visual chart comparing IMDb, Rotten Tomatoes, and Metacritic ratings
- **User Ratings:** Add your own ratings and reviews for movies
- **Favorites:** Save movies to your favorites list
- **Dark/Light Mode:** Toggle between dark and light theme
- **Responsive Design:** Works on both desktop and mobile devices
- **Local Storage:** All user data is stored in the browser's localStorage

## How to Use

1. **Open the application:**
   - Simply open the `index.html` file in a web browser.
   - No server or installation is required.

2. **View Movie Details:**
   - Click on the "View Details" button on the featured movie card.

3. **Rate a Movie:**
   - Navigate to the movie details page.
   - Click on the stars to select your rating (1-5).
   - Optionally add a review.
   - Click "Save Rating" to store your rating.

4. **Add to Favorites:**
   - Click the heart icon on a movie card or in the movie details view.
   - The heart will turn red to indicate the movie is in your favorites.

5. **View Favorites:**
   - Click on "Favorites" in the navigation menu to see your saved movies.

6. **Toggle Dark Mode:**
   - Use the toggle switch in the header to switch between light and dark modes.

## Technical Details

- The application uses vanilla JavaScript (no frameworks).
- All user data (ratings, favorites, theme preference) is stored in the browser's localStorage.
- The sample movie data is hardcoded but structured to match the format from a movie API.
- In a real-world scenario, you would connect to an API like OMDB or TMDB to fetch movie data.

## Structure

```
movie-database-app/
├── index.html      # Main HTML file
├── styles.css      # CSS styles
├── app.js          # JavaScript functionality
└── README.md       # This documentation
```

## Credits

- Sample movie data: "Guardians of the Galaxy Vol. 2" from OMDB API
- Icons: Font Awesome 
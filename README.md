# Disney Clone

A responsive streaming platform interface inspired by Disney+. It features an image slider, production house cards with hover video previews, and horizontally scrolling movie rows grouped by genre. Movie data comes from the [TMDB API](https://www.themoviedb.org/documentation/api).

> This is a non-commercial learning project and is not affiliated with, endorsed by, or connected to Disney.

## Screenshots

### Home

![Home page with navbar, slider, and production houses](./docs/screenshots/01-home.png)

### Genre rows

![Action and Adventure movie rows](./docs/screenshots/02-action-adventure.png)

![Animation and Comedy movie rows](./docs/screenshots/03-animation-comedy.png)

![Comedy and Crime movie rows](./docs/screenshots/04-comedy-crime.png)

## Features

- Responsive navbar with a collapsible menu on small screens
- Trending slider with left and right arrow buttons that scroll one slide at a time on any screen size
- Production house cards (Disney, Pixar, Marvel, Star Wars, National Geographic) that play a video preview on hover
- Movie rows for each genre, fetched from TMDB and scrollable horizontally
- Clean API layer with the API key stored in an environment variable

## Tech Stack

- [React](https://react.dev/) with [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [tailwind-scrollbar-hide](https://www.npmjs.com/package/tailwind-scrollbar-hide)
- [TMDB API](https://www.themoviedb.org/documentation/api) for movie data and images

## Getting Started

### Prerequisites

- Node.js 18 or later
- A free TMDB account and API key

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/Saad-Idrees-dev/disney-clone.git
   cd disney-clone
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Get your TMDB API key

   Create a free account at [themoviedb.org](https://www.themoviedb.org/), then go to **Settings → API** and copy your **API Key** (the 32-character one, not the Read Access Token).

4. Create a `.env` file in the project root

   ```
   VITE_TMDB_KEY=your_api_key_here
   ```

   The `.env` file is listed in `.gitignore`, so your key is not uploaded to GitHub.

5. Start the development server

   ```bash
   npm run dev
   ```

   Open the local URL shown in your terminal (usually `http://localhost:5173`). If you change `.env` later, restart the dev server.

## Project Structure

```
disney-clone/
├── docs/
│   └── screenshots/     README screenshots
├── public/
└── src/
    ├── assets/
    │   ├── Images/          Production house logos
    │   └── Videos/          Hover preview videos
    ├── components/
    │   ├── GenreMovieList.jsx
    │   ├── Header.jsx
    │   ├── HeaderItem.jsx
    │   ├── HrMovieCard.jsx
    │   ├── MovieCard.jsx
    │   ├── MovieList.jsx
    │   ├── ProductionHouse.jsx
    │   └── Slider.jsx
    ├── Constant/
    │   └── GenresList.jsx   Genre names and TMDB genre IDs
    ├── services/
    │   └── GlobalApi.jsx    Axios instance and API calls
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

## How the API Layer Works

`GlobalApi.jsx` creates a single Axios instance with the TMDB base URL and the API key, so every request includes the key automatically:

```js
const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { api_key: import.meta.env.VITE_TMDB_KEY },
});

const getTrendingVideos = () => tmdb.get("/trending/all/day");
const getMovieByGenreId = (id) =>
  tmdb.get("/discover/movie", { params: { with_genres: id } });
```

Poster and backdrop images use a separate base URL, `https://image.tmdb.org/t/p/`, followed by the image size and the file path returned by TMDB.

## Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Create a production build         |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run ESLint                        |

## Acknowledgements

- Movie data and images provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.

## Author

**Saad Idrees** — [GitHub](https://github.com/Saad-Idrees-dev)

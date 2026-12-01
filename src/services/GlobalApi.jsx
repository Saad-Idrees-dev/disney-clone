import axios from "axios";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: import.meta.env.VITE_TMDB_KEY,
  },
});

const getTrendingVideos = () => tmdb.get("/trending/all/day");

const getMovieByGenreId = (id) =>
  tmdb.get("/discover/movie", { params: { with_genres: id } });

export default {
  getTrendingVideos,
  getMovieByGenreId,
};
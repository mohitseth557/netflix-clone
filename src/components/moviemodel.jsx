
import React, { useState, useEffect } from "react";
import { IMG_CDN_URL, API_OPTIONS } from "../utils/component";

const Moviemodel = ({
  movie,
  onClose,
  myList,
  toggleMyList
}) => {

  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerStatus, setTrailerStatus] = useState("loading");

  // Fetch trailer whenever selected movie changes
  useEffect(() => {

    if (!movie) return;

    const controller = new AbortController();

    const getTrailer = async () => {
      setTrailerKey(null);
      setShowTrailer(false);
      setTrailerStatus("loading");

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}/videos`,
          {
            ...API_OPTIONS,
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch trailer");
        }

        const data = await response.json();

        const videos = data.results || [];

        // Prefer official YouTube trailers
        const trailer =
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official === true
          ) ||
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          ) ||
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Teaser"
          );

        if (trailer) {
          setTrailerKey(trailer.key);
          setTrailerStatus("ready");
        } else {
          setTrailerStatus("unavailable");
        }

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Trailer error:", error);
          setTrailerStatus("error");
        }
      }
    };

    getTrailer();

    return () => {
      controller.abort();
    };

  }, [movie?.id]);

  if (!movie) return null;

  // Check whether movie is already added
  const isAdded = myList.some(
    (item) => item.id === movie.id
  );

  const backdrop = movie.backdrop_path || movie.poster_path;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-3 sm:p-5"
      onClick={onClose}
    >

      <div
        className="bg-zinc-900 w-full max-w-5xl rounded-xl overflow-hidden relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/70 rounded-full w-10 h-10 text-white text-2xl hover:bg-black z-20"
        >
          ✕
        </button>

        {/* Trailer Player */}
        {showTrailer && trailerKey ? (

          <div className="relative w-full aspect-video bg-black">

            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title={`${movie.title} trailer`}
              className="w-full h-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />

            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-3 left-3 bg-black/80 text-white px-4 py-2 rounded-lg hover:bg-black z-10"
            >
              ← Back to Details
            </button>

          </div>

        ) : (

          /* Movie Backdrop */
          <div className="relative">

            <img
              src={
                backdrop
                  ? `${IMG_CDN_URL}${backdrop}`
                  : ""
              }
              alt={movie.title}
              className="w-full h-[220px] sm:h-[300px] md:h-[400px] object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent"></div>

          </div>

        )}

        {/* Movie Content */}
        <div className="p-5 sm:p-8 text-white">

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {movie.title}
          </h1>

          {/* Movie Information */}
          <div className="flex flex-wrap gap-4 sm:gap-6 text-sm sm:text-lg text-gray-300 mb-6">

            <span>
              ⭐ {movie.vote_average?.toFixed(1)}
            </span>

            <span>
              {movie.release_date || "Release date unavailable"}
            </span>

          </div>

          {/* Overview */}
          <p className="text-base sm:text-lg leading-7 sm:leading-8 text-gray-200">
            {movie.overview || "No description available."}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            {/* Watch Trailer */}
            <button
              onClick={() => setShowTrailer(true)}
              disabled={trailerStatus !== "ready"}
              className="bg-white text-black px-6 sm:px-8 py-3 rounded font-bold hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {trailerStatus === "loading"
                ? "Loading Trailer..."
                : trailerStatus === "ready"
                ? "▶ Watch Trailer"
                : "Trailer Unavailable"}
            </button>

            {/* My List */}
            <button
              onClick={() => toggleMyList(movie)}
              className="bg-gray-700 px-6 sm:px-8 py-3 rounded font-bold hover:bg-gray-600 transition"
            >
              {isAdded ? "✓ Added" : "+ My List"}
            </button>

          </div>

          {/* Trailer Messages */}
          {trailerStatus === "unavailable" && (
            <p className="text-gray-400 mt-4">
              No YouTube trailer is available for this movie.
            </p>
          )}

          {trailerStatus === "error" && (
            <p className="text-red-400 mt-4">
              Unable to load trailer. Please try again later.
            </p>
          )}

        </div>

      </div>

    </div>
  );
};

export default Moviemodel;

import React from "react";
import { IMG_CDN_URL } from "../utils/component";

const Moviemodel = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 w-[90%] max-w-5xl rounded-xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/60 rounded-full w-10 h-10 text-white text-2xl hover:bg-black z-10"
        >
          ✕
        </button>

        {/* Backdrop */}
        <img
          src={`${IMG_CDN_URL}${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-[400px] object-cover"
        />

        {/* Content */}
        <div className="p-8 text-white">

          <h1 className="text-5xl font-bold mb-4">
            {movie.title}
          </h1>

          <div className="flex gap-6 text-lg text-gray-300 mb-6">
            <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>{movie.release_date}</span>
          </div>

          <p className="text-lg leading-8 text-gray-200">
            {movie.overview}
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 transition">
              ▶ Play
            </button>

            <button className="bg-gray-700 px-8 py-3 rounded font-bold hover:bg-gray-600 transition">
              + My List
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Moviemodel;
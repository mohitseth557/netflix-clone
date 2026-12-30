
import React from "react";
import Moviecard from "../components/moviecard";

const movies = [
  {
    id: 1,
    title: "Stranger Things",
    image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
  },
  {
    id: 2,
    title: "Wednesday",
    image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
  },
  {
    id: 3,
    title: "Extraction 2",
    image: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg",
  },
  {
    id: 4,
    title: "The Witcher",
    image: "https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg",
  },
  {
    id: 5,
    title: "Money Heist",
    image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
  },
  {
    id: 6,
    title: "Stranger Things",
    image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
  },
  {
    id: 7,
    title: "Wednesday",
    image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
  },
  {
    id: 8,
    title: "Extraction 2",
    image: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg",
  },
  {
    id: 9,
    title: "The Witcher",
    image: "https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg",
  },
  {
    id: 10,
    title: "Money Heist",
    image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
  },
];

const Trending = () => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-8 md:py-12">

      <h3 className="text-[clamp(1.5rem,2.5vw,2.5rem)] font-bold mb-5 md:mb-8">
        Trending Now
      </h3>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5 py-4">

        {movies.map((element) => (
          <Moviecard
            key={element.id}
            movie={element}
          />
        ))}

      </div>

    </section>
  );
};

export default Trending;

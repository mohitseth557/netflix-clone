import React from 'react'
import Moviecard from '../components/moviecard';

const movies = [
    {
      id: 1,
      title: "Stranger Things",
      image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"
    },
    {
      id: 2,
      title: "Wednesday",
      image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"
    },
    {
      id: 3,
      title: "Extraction 2",
      image: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg"
    },
    {
      id: 4,
      title: "The Witcher",
      image: "https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg"
    },
    {
      id: 5,
      title: "Money Heist",
      image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"
    },
    {
        id: 1,
        title: "Stranger Things",
        image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"
      },
      {
        id: 2,
        title: "Wednesday",
        image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"
      },
      {
        id: 3,
        title: "Extraction 2",
        image: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg"
      },
      {
        id: 4,
        title: "The Witcher",
        image: "https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg"
      },
      {
        id: 5,
        title: "Money Heist",
        image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"
      }
    
    
  ];

const Trending = () => {
 
  return (
  <section className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-8 md:py-12">

    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 md:mb-8">
      Trending Now
    </h3>

    <div className="flex gap-3 sm:gap-4 md:gap-5 overflow-x-auto scrollbar-hide py-4">
      {movies.map((element, index) => (
        <Moviecard
          key={`${element.id}-${index}`}
          movie={element}
        />
      ))}
    </div>

  </section>
)
}

export default Trending
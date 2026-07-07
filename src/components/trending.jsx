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
    <div className='p-20'>
        <h3 className='text-5xl  mb-10 px-10'>Trending Now</h3>
        <div className="flex gap-15 overflow-x-auto scrollbar-hide py-6">
  {movies.map((element) => (
    <Moviecard
      key={element.id}
      movie={element}
    />
  ))}
</div>
    </div>
  )
}

export default Trending
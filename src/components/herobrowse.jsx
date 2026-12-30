import React from 'react'
import Movierow from './movierow'
import { API_OPTIONS } from '../utils/component';
import { useState ,useEffect ,useMemo} from 'react';



const Herobrowse = ({searchText , setSelectedMovie}) => {

  console.log(searchText);
  const[searchResults ,setSearchResults]=useState([]);
  const[nowplayingMovies, setNowplayingMovies]=useState([]);
  const [movies, setMovies] =useState([]);
  const [popularMovies ,setPopularMovies] =useState([]);
  const [upcomingMovies ,setUpcomingMovies] =useState([]);
  const[topratedMovies , setTopratedMovies] =useState([]);
  const [loading, setLoading] = useState(false);


useEffect(() => {
  if (searchText.trim() === "") {
    setSearchResults([]);
    setLoading(false);
    return;
  }

  setLoading(true);

  const timer = setTimeout(() => {
    fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchText.trim())}`,
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((data) => {
        setSearchResults(data.results || []);
      })
      .catch((error) => {
        console.error("Search error:", error);
        setSearchResults([]);
      })
      .finally(() => {
        setLoading(false);
      });

  }, 500);

  return () => {
    clearTimeout(timer);
  };

}, [searchText]);


   

  useEffect(()=>{
    fetch(
      "https://api.themoviedb.org/3/movie/now_playing",
      API_OPTIONS
    )
     .then((res) => res.json())
     .then((data) =>{
       console.log(data.results);
       setNowplayingMovies(data.results);
     });
   } ,[]);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/trending/movie/day",
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results);
        setMovies(data.results);
      });
  }, []);
   
   useEffect(()=>{
    fetch(
      "https://api.themoviedb.org/3/movie/top_rated",
      API_OPTIONS
    )
     .then((res) => res.json())
     .then((data) =>{
       console.log(data.results);
       setTopratedMovies(data.results);
     });
   } ,[]);
    
   useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/popular",
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results);
        setPopularMovies(data.results);
      });
  }, []);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/upcoming",
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results);
        setUpcomingMovies(data.results);
      });
  }, []);





 const featuredMovie = useMemo(() => {
  if (movies.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * movies.length);

  return movies[randomIndex];
}, [movies]);

  return (      
    <div>
 
<div className="bg-black min-h-screen text-white">

  {/* HERO SECTION */}
  <div
    className="relative min-h-[75vh] sm:min-h-[85vh] lg:min-h-[90vh] bg-cover bg-center"
    style={{
      backgroundImage:
        `linear-gradient(to right, rgba(0,0,0,0.88) 15%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.05) 100%), url(https://image.tmdb.org/t/p/original${featuredMovie?.backdrop_path})`,
    }}
  >

    {/* LEFT CONTENT */}
     <div className="absolute left-4 right-4 sm:left-8 sm:right-8 md:left-12 lg:left-16 bottom-24 sm:bottom-28 md:bottom-32 max-w-2xl">

      <h1 className="text-7xl font-black mb-6 drop-shadow-lg">
        {featuredMovie?.title}
      </h1>

      <p className="text-xl leading-relaxed text-white/90 mb-8">
        {featuredMovie?.overview}
      </p>

      <div className="flex gap-4">

        <button className="flex items-center gap-3 bg-white text-black px-10 py-4 rounded font-bold text-xl hover:bg-gray-200 transition">
          <i className="ri-play-fill text-3xl"></i>
          Play
        </button>

        <button className="flex items-center gap-3 bg-gray-700/80 text-white px-10 py-4 rounded font-bold text-xl hover:bg-gray-600 transition">
          <i className="ri-information-line text-3xl"></i>
          More Info
        </button>

      </div>

    </div>

    {/* RIGHT SIDE CONTROLS */}
    <div className="absolute right-0 bottom-40 flex items-center gap-4">

      <button className="bg-black/60 border border-white rounded-full p-3 hover:bg-black/80 transition">
        <i className="ri-volume-mute-line text-white text-2xl"></i>
      </button>

      <div className="bg-gray-800/90 border-l-4 border-gray-300 px-8 py-3 text-xl font-bold">
       <span>U/A </span> {featuredMovie?.vote_average?.toFixed(1)}
      </div>

    </div>

    {/* BOTTOM GRADIENT */}
    <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

  </div>

  {/* MOVIE ROWS */}
  <div className="-mt-28 relative z-20 px-6">

   {
 searchText.trim() ? (
    loading ? (
      <p className="text-white text-xl py-10 text-center">
        Loading movies...
      </p>
    ) : (
      <Movierow
        title={`Search result for "${searchText}"`}
        movies={searchResults}
        setSelectedMovie={setSelectedMovie}
      />
    )
  ) :
    (
      <> 
      <Movierow title="Picked For You"  movies={nowplayingMovies}
       setSelectedMovie={setSelectedMovie}/>

      <div className="mt-8">
        <Movierow title="Trending Now"  movies={movies}
         setSelectedMovie={setSelectedMovie}/>
      </div>
  
      <div className="mt-8">
        <Movierow title="Top Rated"  movies={topratedMovies}
         setSelectedMovie={setSelectedMovie}/>
      </div>
  
      <div className="mt-8">
        <Movierow title="Upcoming Movies"  movies={upcomingMovies}
         setSelectedMovie={setSelectedMovie}/>
      </div>
  
      <div className="mt-8 pb-10">
        <Movierow title="Populer Movies"  movies={popularMovies}
         setSelectedMovie={setSelectedMovie}/>
      </div>
      </>
    )
   }

  </div>

</div>
</div>
  )
}

export default Herobrowse
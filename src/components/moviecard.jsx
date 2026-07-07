import { IMG_CDN_URL } from "../utils/component";
const Moviecard = ({ movie  ,setSelectedMovie}) => {
    return (
      <div 
      onClick={()=>setSelectedMovie(movie)}
      className="flex-shrink-0 ">
        <img
  src={IMG_CDN_URL + movie.poster_path}
  alt={movie.title}
  className="
    w-[420px]
    object-cover
    rounded-lg
    cursor-pointer
    transition-transform
    duration-300
    hover:scale-110
  "
/>
      </div>
    );
  };
  
  export default Moviecard;
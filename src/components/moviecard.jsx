import { IMG_CDN_URL } from "../utils/component";

const Moviecard = ({ movie, setSelectedMovie }) => {

  const imageSrc = movie.image || (
    movie.poster_path
      ? IMG_CDN_URL + movie.poster_path
      : ""
  );

  return (
    <div
      onClick={() => setSelectedMovie?.(movie)}
      className="flex-shrink-0 w-[130px] sm:w-[150px] md:w-[180px] lg:w-[220px] cursor-pointer"
    >
      <img
        src={imageSrc}
        alt={movie.title}
        className="
          w-full
          aspect-[2/3]
          object-cover
          rounded-lg
          transition-transform
          duration-300
          hover:scale-105
        "
      />
    </div>
  );
};

export default Moviecard;
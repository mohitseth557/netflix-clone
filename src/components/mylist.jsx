
import React from "react";
import Moviecard from "./moviecard";

const MyList = ({ myList, setSelectedMovie }) => {
  return (
    <section className="px-6 sm:px-10 py-10 text-white">

      <h2 className="text-2xl sm:text-3xl font-bold mb-6">
        My List
      </h2>

      {myList.length === 0 ? (
        <p className="text-gray-400">
          Your list is empty. Add movies to watch later!
        </p>
      ) : (
        <div className="flex gap-5 overflow-x-auto pb-5">
          {myList.map((movie) => (
            <Moviecard
              key={movie.id}
              movie={movie}
              setSelectedMovie={setSelectedMovie}
            />
          ))}
        </div>
      )}

    </section>
  );
};

export default MyList;

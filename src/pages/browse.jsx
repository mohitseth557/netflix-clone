
import React, { useState, useEffect } from 'react'
import Navbar2 from '../components/navbar2.jsx'
import Herobrowse from '../components/herobrowse.jsx'
import Moviemodel from '../components/moviemodel.jsx'
import MyList from '../components/mylist.jsx'

const Browse = () => {

  const [searchText, setSearchText] = useState("");

  const [selectedMovie, setSelectedMovie] = useState(null);

  // Load My List from localStorage
  const [myList, setMyList] = useState(() => {
    const savedList = localStorage.getItem("myList");

    return savedList ? JSON.parse(savedList) : [];
  });

  // Add or remove movies from My List
  const toggleMyList = (movie) => {
    setMyList((prevList) => {

      const alreadyAdded = prevList.some(
        (item) => item.id === movie.id
      );

      if (alreadyAdded) {
        return prevList.filter(
          (item) => item.id !== movie.id
        );
      }

      return [...prevList, movie];

    });
  };

  // Save My List whenever it changes
  useEffect(() => {
    localStorage.setItem("myList", JSON.stringify(myList));
  }, [myList]);

  return (
    <div>

      <Navbar2
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <Herobrowse
        searchText={searchText}
        setSelectedMovie={setSelectedMovie}
      />

      <MyList
        myList={myList}
        setSelectedMovie={setSelectedMovie}
      />

      <Moviemodel
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
        myList={myList}
        toggleMyList={toggleMyList}
      />

    </div>
  )
}

export default Browse

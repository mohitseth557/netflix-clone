import React ,{useState} from 'react'
import Navbar2 from '../components/navbar2.jsx'
import Herobrowse from '../components/herobrowse.jsx'
import Moviemodel from '../components/moviemodel.jsx' 

const Browse = () => {
  const [searchText ,setSearchText]=useState("");
  const [selectedMovie ,setSelectedMovie ]=useState(null);
  return (
    <div >
        
        <Navbar2
         searchText ={searchText}
         setSearchText={setSearchText}
         />
        <Herobrowse
        searchText ={searchText}
        setSelectedMovie={setSelectedMovie}
        />
        <Moviemodel
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
         />

    </div>
  )
}

export default Browse
import React from 'react'
import Moviecard from './moviecard'

const Movierow = ({title , movies ,setSelectedMovie}) => {


  return (
    <div className='flex flex-col gap-5  justify-center '>
        <h2 className='text-white font-bold ml-20 text-3xl p-2 ' >{title}</h2>
        <div className='flex  overflow-x-auto  gap-4 rounded' >
         { movies.map((movie )=>
             <Moviecard
              key={movie.id}
              movie={movie}
              setSelectedMovie ={setSelectedMovie}
              />
            
          )}
        



        </div>
        
    </div>
  )
}

export default Movierow
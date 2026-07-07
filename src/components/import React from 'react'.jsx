import React from 'react'

const Freq_asked_question = () => {
  return (
    <div>
      
        <div  className='flex flex-col gap-4 p-15'>
           <h3 className='text-5xl mb-10 px-10 '>More Reasons to Join</h3>
            <div onClick={()=>{
                console.log();
            }} className='flex p-10 justify-between items-center bg-gray-700'>
                <h3 className='text-5xl text-white '>What is Netflix?</h3>
                <span className='text-white text-7xl text-bold '>+</span>
               
            </div>
            <div  className='flex p-10 justify-between items-center bg-gray-700'>
                <h3 className='text-5xl text-white '>How much does Netflix cost?</h3>
                <span className='text-white text-7xl text-bold '>+</span>
            </div>
            <div className='flex p-10 justify-between items-center bg-gray-700'>
                <h3 className='text-5xl text-white '>Where can i watch?</h3>
                <span className='text-white text-7xl text-bold '>+</span>
            </div>
            <div className='flex p-10 justify-between items-center bg-gray-700'>
                <h3 className='text-5xl text-white '>How do i cancel?</h3>
                <span className='text-white text-7xl text-bold '>+</span>
            </div>
            <div className='flex p-10 justify-between items-center bg-gray-700'>
                <h3 className='text-5xl text-white '>What can i watch on Netflix?</h3>
                <span className='text-white text-7xl text-bold '>+</span>
            </div>
            <div className='flex p-10 justify-between items-center bg-gray-700'>
                <h3 className='text-5xl text-white '>Is Netflix good for kids?</h3>
                <span className='text-white text-7xl text-bold '>+</span>
            </div>
         
        </div>
    </div>
  )
}

export default Freq_asked_question
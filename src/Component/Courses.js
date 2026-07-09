import React from 'react'

function Courses() {
  return (
    
    <div className='bg-white rounded-2xl  lg:h-125 md:h-100 sm:h-80 h-80 gap-20 mr-10  lg:ml-30 ml-5 mt-20'>
      <div>
      <h1 className=' ml-20 font-bold lg:text-2xl md:text-lg sm:text-md text-sm text-black'> Top Courses</h1>
      </div>
      <div className='flex bg-gray-200  ml-5 lg:h-25 md:h-25 sm:h-15 h-10 gap-20 mr-10  mt-2 rounded-xl'>
        <img src='/Image/web1.jpg' className='lg:h-17 md:h-25 sm:h-10 h-10 ml-5 mt-2 rounded-xl' />
        <div>
        <h2 className='ml-5  text-black font-bold lg:text-2xl  mt-2 md:text-lg sm:text-md text-sm' >Web Development</h2>
        <h3 className='ml-5 text-gray-500 lg:text-2xl md:text-lg sm:text-md text-sm  '>2567 Students</h3>
        </div>
      </div>
       <div className='flex bg-gray-200  ml-5 lg:h-25 md:h-25 sm:h-15 h-15 gap-20 mr-10 mt-2 rounded-xl'>
        <img src='/Image/ulux.jpg' className='mt-2 lg:h-17 md:h-25 sm:h-10 h-10 ml-5 rounded-xl ' />
        <div>
        <h2 className='ml-5  text-black font-bold lg:text-2xl  mt-2  md:text-lg sm:text-md text-sm'>UI/UX Design</h2>
        <h3 className='ml-5 text-gray-500 lg:text-2xl md:text-lg sm:text-md text-sm  '>2667 Students</h3>
        </div>
      </div>
      <div className='flex bg-gray-200  ml-5 lg:h-25 md:h-25 sm:h-15 h-15 gap-20 mr-10  mt-2 rounded-xl'>
        <img src='/Image/data.jpg' className=' mt-2 lg:h-17 md:h-25 sm:h-10 h-10 ml-5 rounded-xl' />
        <div>
        <h2 className='ml-5 mt-2 text-black font-bold lg:text-2xl mt-5md:text-lg sm:text-md text-sm'>Data Science</h2>
        <h3 className='ml-5 text-gray-500 lg:text-2xl md:text-lg sm:text-md text-sm mt-1 '>2767 Students</h3>
        </div>
      </div>
       <div className='flex bg-gray-200  ml-5 lg:h-25 md:h-25 sm:h-15 h-15 gap-20 mr-10 mt-2 rounded-xl'>
        <img src='/Image/digital (2).jpg' className=' mt-2 lg:h-17 md:h-25 sm:h-10 h-10 ml-5 rounded-xl' />
        <div>
        <h2 className='ml-5  text-black font-bold lg:text-2xl  mt-2  md:text-lg sm:text-md text-sm'>Digital Marketing</h2>
        <h3 className='ml-5 text-gray-500 lg:text-2xl md:text-lg sm:text-md text-sm  mt-1 '>2867 Students</h3>
        </div>
      </div>
    </div>
  )
}

export default Courses

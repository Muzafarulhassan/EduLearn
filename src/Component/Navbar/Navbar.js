import React from 'react'

function Navbar() {
  return (
    <div className='bg-white h-20 '>
        <div className='flex'>
        <img src='/Image/cap.png' className='lg:h-10 md:h-8 sm:h-6 h-6  mt-2'/>
        <h1 className='text-black  mt-3 font-bold lg:text-2xl md:text-lg sm:text-md text-sm'>EduLearn</h1>
        <a href='#home' className=' lg:ml-40 md:ml-30 sm:ml-20 ml-2 text-black lg:text-2xl md:text-lg sm:text-md text-sm mt-3'> Home</a>
        <a href='/About' className=' lg:ml-10 md:ml-5 sm:ml-3 ml-2 text-black lg:text-2xl md:text-lg sm:text-md text-sm mt-3'> About</a>
      <div>
          <input type='search' placeholder=' Search cuorses ' className='lg:ml-10 md:ml-5 sm:ml-3 text-black text-md lg:text-2xl md:text-xl sm:text-lg mt-3 border-3 rounded-xl  border-gray-200  lg:w-70 md:w-50 sm:w-40 w-32'/>
          </div>
           <div className='inline-block gap-40 ml-1 mt-2' >
       <button  type="submit" className='border rounded-2xl  h-9 w-15 text-black '>Log Out</button>
         <button  type="submit"className='border rounded-2xl  h-9 w-14 bg-indigo-700 text-white '>Sign In</button>
      </div>
        </div>
    </div>
  )
}

export default Navbar

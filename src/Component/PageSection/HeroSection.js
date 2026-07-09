import React from 'react'

function HeroSection() {
  return (
    <div className="bg-[url('/Image/boy.jpg')] h-[100vh] w bg-cover bg-center bg-no-repeat   flex items-center"id='home' >
      <div>
        <div>
        <p className=' text-black lg:ml-10 md:ml-5 sm:ml-3 ml-5 text-indigo-800 font-bold h-7 lg:text-2xl md:text-xl sm:text-lg text-md round-xl rounded-xl lg:w-90 md:w-80 sm:w-70 w-60 '>#1 Online Learning platfoarm</p>
        </div>
        <div>
        <h1 className='lg:text-7xl md:text-lg sm:text-md text-sm lg:w-90 md:w-80 sm:w-70 w-60 lg:ml-10 md:ml-5 sm:ml-3 ml-5 '>Learn New Skills Anytime,<span className='text-indigo-800 '>Anywhere</span></h1>     
        </div> 
        <div>
          <p className='lg:w-150 md:w-100 sm:w-70 w-50 lg:ml-10 md:ml-5 sm:ml-3 ml-5 mt-5  lg:text-xl md:text-lg sm:text-md text-sm text-gray-300'>Education is one of the most important parts of life. It helps people gain knowledge, develop skills, and make better decisions. </p>
        </div>
        <div className='mt-5'>
          <button><a href='#courses' className=' rounded-2xl text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 lg:ml-50 md:ml-35 sm:ml-23 ml-15 0'>Exploe courses</a></button>
        </div>
      </div>
      
    </div>
  )
}

export default HeroSection

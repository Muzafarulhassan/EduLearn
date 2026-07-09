import React from 'react'

function AboutNavbar() {
  return (
        <div className='bg-white rounded-4xl    w-full m-auto  gap-2'>
        <div className='display-inline flex h-15 mt-2 pt-2   lg-text-md md:text-sm sm:text-xs   '>
    <p className="  text-yellow-400  ml-5 text-md lg-text-xl md:text-lg sm:text-md">EduLearn</p> 
        <a href="/" className=" lg-ml-100 md:ml-80 sm:ml-50 ml-5 transition-shadow duration-300 hover:scale-105  text-md lg-text-xl md:text-lg sm:text-md text-black">Home</a>
        <a href="/# CardData" className="pl-5  duration-300 hover:scale-105   text-md lg-text-xl md:text-lg sm:text-md text-black">Courses</a>
        <a href="/# Booking" className="pl-5    duration-300 hover:scale-105  text-md lg-text-xl md:text-lg sm:text-md text-black">Popular Courses</a>


    </div>
    </div>
  )
}

export default AboutNavbar

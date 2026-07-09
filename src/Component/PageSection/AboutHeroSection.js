import React from 'react'

function AboutHeroSection() {
  return (
        <div>
      <div className='bg-white  h-25 ml-5 lg:w-380 md:w-300 sm:w-200 w-70 rounded-2xl '>
        <div className='flex '>
           <h1 className='text-black lg:text-2xl md:text-lg sm:text-md text-sm ml-1 flex'>Welcome Back Admin</h1>
            <img src='/Image/notification.png' className=' lg:ml-290 md:ml-250 sm:ml-150 ml-10 lg:h-10 md:h-8 sm:h-6 h-10 lg:w-10 md:w-8 sm:w-5 w-15  '/>
            <img src='/Image/human.jpg' className='ml-5 lg:h-10 md:h-8 sm:h-6 h-10 lg:w-10 md:w-8 sm:w-5 w-15   rounded-4xl' />
        </div>
        <p className='lg:text-2xl md:text-lg sm:text-md text-sm '>Here's whats heapping what you platform today.</p>
      </div>
      <div>
       
      </div>
    </div>
  )
}

export default AboutHeroSection

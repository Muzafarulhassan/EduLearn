import React from 'react'

function Enroilment() {
  return (
    <div className='bg-white lg:h-100 md:h-150 sm:h-120 h-90 gap-20 mr-10  lg:ml-30 ml-5 mt-20  rounded-2xl  mt-5'>
        <div className='mt-5'>
      <h1 className=' font-bold text-2xl text-black ml-20 mt-5'>Recent Enrollment</h1>
        </div>
        <div className='flex bg-gray-200  ml-5 lg:h-75 md:h-25 sm:h-10 h-70 gap-20 mr-10 mt-2 rounded-xl'>
        <div className=' text-gray-600  sm:ml-3 mt-5 text-xl '>
            <h1 className='font-bold text-black'>Student </h1>
            <h2 className='mt-10'>Hussan</h2>
            <h2 className='mt-10'>Ahmad</h2>
            <h2 className='mt-10'>Moeed</h2>
            
        </div>
        <div className=' text-gray-600 lg:ml-10 sm:ml-3 ml-5  mt-5 text-xl '>
            <h1 className='font-bold text-black'>Courses </h1>
            <h2 className='mt-10'>Web</h2>          
            <h2 className='mt-10'>Data </h2>
            <h2 className='mt-10'>Algorithms</h2>
  
            
        </div>
       
            <div className=' text-gray-600 lg:ml-10 sm:ml-3 mt-5 text-xl '>
            <h1 className='font-bold text-black ml-3'>Status </h1>
            <h2 className='mt-10 ml-3'>working</h2>
            <h2 className='mt-10 ml-3'> Started</h2>
            <h2 className='mt-10 ml-3'> Progress</h2>
            
        </div>
        </div>
    </div>
  )
}

export default Enroilment

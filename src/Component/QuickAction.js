import React from 'react'

function QuickAction() {
  return (
    <div  className='bg-white   rounded-2xl lg:h-100 md:h-150 sm:h-120 h-100 gap-10 mr-10 lg:ml-30 ml-5 mt-20'>
        <h1 className='mt-10 ml-5 font-bold text-2xl text-black'>Quick Action</h1>
      <div className='flex bg-gray-200  ml-5 rounded-2xl h-20 mt-5 gap-10 mr-5'>
        <img src="/Image/add.png" alt="Add" className='w-10 h-10 ml-5 mt-5'/>
        <h1 className='mt-6 ml-5  text-2xl text-black'>Add New Courses</h1>
      </div>
            <div className='flex bg-gray-200  ml-5 rounded-2xl h-20 mt-5 gap-10 mr-5'>
        <img src="/Image/driving-instructor.png" alt="Add" className='w-10 h-10 ml-5 mt-5'/>
        <h1 className='mt-6 ml-5  text-2xl text-black'>Add New instructor</h1>
      </div>
      <div className='flex bg-gray-200 ml-5 rounded-2xl h-20 mt-5 gap-10 mr-5 '>
        <img src="/Image/overview.png" alt="Add" className='w-10 h-10 ml-5 mt-5'/>
        <h1 className='mt-6 ml-5  text-2xl text-black'>Add New instructor</h1>
      </div>
    </div>
  )
}

export default QuickAction

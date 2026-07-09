import React from 'react'

function AboutCard({id,title,number,profit,text}) {
  return (
    <div className='bg-white text-black ml-5 h-30  rounded-2xl p-5 mt-5'>
      <h3 className='text-gray-300'>{title}</h3>
      <p className='text-2xl font-bold'>${number}</p>
      <div className='flex'>
      <p className='text-green-500 font-bold'>{profit}</p>
      <p className='text-gray-500'>{text}</p>
      </div>
    </div>
  )
}

export default AboutCard

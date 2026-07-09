import React from 'react'

function CoursesCard({id,image,text,icon,img,rating ,prize}) {
  return (
    <div>
    
    <div className='  rounded-2xl bg-white text-black   bg-neutral-primary-soft p-6   pshadow-md  hover:shadow-xl transition-shadow  hover:scale-105  ' >
      
      <img src={image} className='h-60 w-90 '/>
      <h1 className='text-2xl text-blue-900'>{text}</h1>
      <img src={icon}  className='h-10 w-10 rounded-4xl'/>
       <div className='flex'>
      <img src={img}  className='h-10 w-10 rounded-4xl'/>
      <h1 className='mt-2 ml-30 text-2xl text-blue-900'>{rating}</h1>
      </div>
      <h2 className='text-2xl text-blue-900'>{prize}</h2>
    </div>
    </div>
  )
}

export default CoursesCard

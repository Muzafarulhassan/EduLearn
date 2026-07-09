import React from 'react'

function PopularCard({id,image,text,number}) {
  return (
    <div className='text-black    rounded-2xl bg-white text-black   bg-neutral-primary-soft p-6   pshadow-md  hover:shadow-xl transition-shadow  hover:scale-105' >
        <div className='text-black flex '>
        <img src={image} className='h-10 w-10'/>
        <p className='ml-5 mt-1'>{text}</p>
        </div>
        <div>
        <h1 className='ml-15 '>{number}</h1>
      </div>
    </div>
  )
}

export default PopularCard

import React from 'react'

function CardData({id,image,number,text}) {
  return (

    <div className=''>
      <div className='w-full  rounded-2xl bg-white text-black   bg-neutral-primary-soft p-6   pshadow-md  hover:shadow-xl transition-shadow  hover:scale-105'>
      <div className='text-black flex  '>
        <img src={image} className='mt-5 h-10 w-10'/>
        <h1 className='text-3xl ml-5 mt-5'>{number}</h1>
        </div>
        <div>
          <p className='text-black ml-10 text-gray-400'>{text}</p>  
          </div>
          </div>
    </div>
  )
}

export default CardData

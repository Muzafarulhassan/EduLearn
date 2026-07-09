import PopularData from '@/Data/PopularData'
import React from 'react'
import PopularCard from '../Cards/PopularCard'

function PopularSection() {
  return (
    <div className='grid  grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6  gap-4' >
        {PopularData.map((item) =>(
            <PopularCard 
            key={item.id}
            image={item.image}
            text={item.text}
            number={item.number}
            />
        ))}
    </div>
  )
}

export default PopularSection

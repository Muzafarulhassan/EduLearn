import Data from '@/Data/Data'
import React from 'react'
import CardData from '../Cards/CardData'

function DataSection() {
  return (
    <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'>
        {Data.map((item) =>(
            <CardData 
            key={item.id}
            image={item.image}
            number={item.number}
            text={item.text}
            />
        ))}
    </div>
  )
}

export default DataSection

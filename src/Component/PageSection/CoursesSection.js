import CoursesData from '@/Data/CoursesData'
import React from 'react'
import CoursesCard from '../Cards/CoursesCard'


function CoursesSection() {

  return ( 
    <div>
      
    <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ' id='courses'>
        
      {CoursesData.map((item) =>(
        <CoursesCard
            key={item.id}
            image={item.image}
            text={item.text}
            icon={item.icon}
            img={item.img}
            rating={item.rating}
            prize={item.prize}

        />
      ))}
    </div>
    </div>
  )
}

export default CoursesSection

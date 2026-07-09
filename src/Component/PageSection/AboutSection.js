import AboutData from '@/Data/AboutData'
import React from 'react'
import AboutCard from '../Cards/AboutCard'

function AboutSection() {
  return (
    <div className='flex flex-wrap justify-content grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-1  '>
      {AboutData.map((item)=>(
        <AboutCard
          key={item.id}
          id={item.id}
          title={item.title}
          number={item.number}
          profit={item.profit}
          text={item.text}
        />
      ))}
    </div>
  )
}

export default AboutSection

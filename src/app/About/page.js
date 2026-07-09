import AboutGraph from '@/Component/AboutGraph'
import Courses from '@/Component/Courses'
import Enroilment from '@/Component/Enroilment'
import AboutNavbar from '@/Component/Navbar/AboutNavbar'
import AboutSection from '@/Component/PageSection/AboutSection'
import QuickAction from '@/Component/QuickAction'
import React from 'react'

function page() {
  return (
    <div className='bg-gray-200  '>
      
        <AboutNavbar/>
        <AboutSection/>
        <AboutGraph/>
        <Courses/>
        <Enroilment/>
        <QuickAction/>
      
       
      
</div>
  )
}

export default page

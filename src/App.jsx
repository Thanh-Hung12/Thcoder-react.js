import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CardItem from './componemts/CardItem'
import CaseStudiesSection from './componemts/CaseStudiesSection'
function App() {

  return (
    <div className='pt-[10px] pr-[40px] pb-[20px] pl-[40px]'>
      <div className='text-center text-5xl font-bold text-[#62893b]'>Success Stories</div>
      <div className='text-center text-xl pt-2.5 pb-10'>We are thankful for being given chances to be a part of our customer's success stories and to unleash our potential. With all of our thoroughness in every software project, we believe we can create more and more stories like these.</div>
      <CaseStudiesSection />
    </div>
  )
}

export default App

import { useState } from 'react'
import { Routes,Route } from 'react-router-dom'
// import Home from './Page/Home'
import Navbar from './Component/Navbar'
import About from './Page/About'
import Layout from './Component/Layout'
import Home from './Page/Home'
import Contact from './Page/Contact'
import TractorService from './Component/TractorService'
import ThresherService from './Component/ThresherService'
import TrolleySet from './Component/TrolleySet'
import MeetFounder from './Component/MeetFounder'
import MakkaThresher from './Component/MakkaThreshers'
import Planner from './Component/Planner'
import Tractor from './Footer/Tractor'




function App() {
  

  return (
    <>
    <Navbar/>
     <Routes >
      <Route path='/' element={<Home/>} />
      <Route path='/home' element={<Layout/>} />
       <Route path='/about' element={<About/>} />
       <Route path='/tractor-service' element={<TractorService/>}/>
       <Route path='/thresher-service' element={<ThresherService/>}/>
       <Route path='/trolley-set' element={<TrolleySet/>}/>
       <Route path='/makka-threshers' element={<MakkaThresher/>}/>
        <Route path='/planner' element={<Planner/>}/>
       <Route path='/contact' element={<Contact/>} />
       <Route path='/meet-expert' element={<MeetFounder/>}/>
       <Route path='/tractor' element={<Tractor/>}/>

       
       

     </Routes>
    </>
  )
}

export default App

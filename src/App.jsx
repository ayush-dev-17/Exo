import React from 'react'
import Navbar from "./Components/Navbar"
import Landing from './Components/Landing'
import Work from "./Components/Work"
import Playreel from './Components/Playreel'
import ImageSection from './Components/ImageSection'
import Spread from './Components/Spread'
import Footer from './Components/Footer'
import LocomotiveScroll from "locomotive-scroll";
function App() {

  const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='w-full overflow-x-hidden '>
      <Navbar/>
      <Landing/>
      <Work/>
      <Playreel/>
      <ImageSection/>
      <Spread/>
      <Footer/>
    </div>
  )
}

export default App

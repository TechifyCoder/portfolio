import { useState } from 'react'
import About from "./Components/About/About"
import Skills from "./Components/Skills/Skills"
import Contact from "./Components/Contact/Contact"
import Education from "./Components/Education/Education"
import Fotter from "./Components/Fotter/Fotter"
import Navbar from "./Components/Navbar/Navbar"
import Work from "./Components/Work/Work"
import Experience from "./Components/Experience/Experience"
import BlurBlob from './Components/BlurBlob'


function App() {
  const [count, setCount] = useState(0)

  return (
        <div className="bg-[#050414]">

       <BlurBlob position={{ top: '35%', left: '20%' }} size={{ width: '30%', height: '40%' }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
    <div className="relative pt-20">
     <Navbar />
    <About />
    <Skills />
    {/* <Experience /> */}
    <Education />
    <Work /> 
    {/* <Contact /> */}
    <Fotter />
    </div>

  </div>
  )
}

export default App



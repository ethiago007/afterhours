import MarqueeStrip from './Components/MarqueeStrip'
import Hero3 from './Hero/Hero3'
import Hero4 from './Hero/Hero4'
import Hero5 from './Hero/Hero5'
import Hero6 from './Hero/Hero6'
import Footer from './Components/Footer'
import './index.css'

function App() {

  return (
    <>
       <div className="overflow-x-clip bg-[#171717] text-white">
      <div className="flex flex-col gap-20 pt-20 md:gap-[144px] md:pt-[142px]">
        <Hero3 />
        <Hero4 />
        <Hero5 />
        <Hero6 />
      </div>
      <div className="mt-10 md:mt-[39px]">
        <Footer />
      </div>
    </div>
    </>
  )
}

export default App

import Banner from "./components/Banner/Banner"
import ContactWithMe from "./components/ContactWithMe/ContactWithMe"
import Features from "./components/Features/Features"
import Footer from "./components/Footer/Footer"
import MyProjects from "./components/MyProjects/MyProjects"
import MyResume from "./components/MyResume/MyResume"
import Navbar from "./components/Navbar/Navbar"
import Testimonial from "./components/Testimonial/Testimonial"



function App() {


  return (
    <div className="bg-[#212528]">
    <Navbar/>
    <Banner/>
    <Features/>
    <MyProjects/>
    <MyResume/>
    <Testimonial/>
    <ContactWithMe/>
    <Footer/>
    </div>
  )
}

export default App

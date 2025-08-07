import Header from "./Components/Header"
import Contact from "./Pages/Contact"
import Home from "./Pages/Home"
import About from "./Pages/About"
import { Route, Routes } from "react-router-dom"
import Footer from "./Footer"


function App(){
  return <div>
    {/* <h1>Hello World!</h1> */}

   <>
    <Header/>
    

<Routes>

    <Route path="/" element={<Home />}/>
       <Route path="/About" element={ <About />}/>
       <Route path="/Contact" element={<Contact />}/>
</Routes>
    
    <Footer />
   </>
   
    
   

  </div>
}
export default App
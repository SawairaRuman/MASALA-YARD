import React from "react";
import Navbar from'./components/Navbar'
import Header from './components/Header';
import About from "./components/About";
import Menu from "./components/Menu";
import Location from "./components/Location";
import Gallery from "./components/Gallery";
import TestimonialsAndReserve from "./components/TestimonialsAndReserve";
import Footer from "./components/Footer";

function app(){

  return(
    <>
<Navbar/>
<Header/>
<About/>
<Menu/>
<Location/>
<Gallery/>
<TestimonialsAndReserve/>
<Footer/>
    </>
  )
    
  
}
 export default app
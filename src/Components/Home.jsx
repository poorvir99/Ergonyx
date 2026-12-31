// src/Components/Home.jsx

import CategoryProducts from "./CategoryProducts"
import Footer from "./Footer"
import GalleryCarousel from "./GalleryCarousel"
import Header from "./Header"
import Hero from "./Hero"
import NewReleases from "./NewReleases"

 
const Home =() => {
  return (
    <div className="min-h-screen bg-[#F9F8F6]"> 
    
        <Hero/>
        <NewReleases/>
        <CategoryProducts/>
        <GalleryCarousel/>
    

    </div>
  )
}

export default Home;
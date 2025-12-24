import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/home/Home'
import Footer from './components/Footer'
import Bottom from './components/Bottom'
import MobileNav from './components/MobileNav'
import { Route, Routes } from 'react-router-dom'
import Services from './pages/services/Services'
import Policy from './pages/policy/Policy'
import Menu from './pages/menu/Menu'
import Gallery from './pages/gallery//Gallery'
import Booking from './pages/booking/Booking'
import Blog from './pages/blog/Blog'
import About from './pages/about/About'
import ScrollToTop from './components/ScrollToTop'
import Acrylic from './pages/services/Acry'
import Gel from './pages/services/Gel'
import Builder from './pages/services/Builder'
import Spa from './pages/services/Spa'
import Mainpop from './components/Popup'
import Glendale from './pages/cities/Glendale'
import Surprise from './pages/cities/Surprise'
import Village from './pages/cities/Village'
import Elmirage from './pages/cities/Elmirage'
import Pebblecreek from './pages/cities/Pebblecreek'
import Peoria from './pages/cities/Peoria'
import Maryvale from './pages/cities/Maryvale'
import Goodyear from './pages/cities/Goodyear'
import Litchfield from './pages/cities/Litchfield'
import Tolleson from './pages/cities/Tolleson'
import Suncity from './pages/cities/Suncity'
import Btn from './components/Btn'
function App() {

  const [OpenNav, setOpenNav] = useState(false)

  return (
    <>
    <Navbar setOpenNav={setOpenNav} />
    <Btn />
    <Mainpop />
    {OpenNav && <MobileNav OpenNav={OpenNav} setOpenNav={setOpenNav} />}
    <ScrollToTop/>
    <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/dip-nails" element={<Services />} />
        <Route path="/acrylic-nails" element={<Acrylic />} />
        <Route path="/gel-x-nails" element={<Gel />} />
        <Route path="/builder-gel" element={<Builder />} />
        <Route path="/spa-pedicure" element={<Spa />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/glendale" element={<Glendale />} />
        <Route path="/goodyear" element={<Goodyear />} />
        <Route path="/litchfield" element={<Litchfield />} />
        <Route path="/maryvale" element={<Maryvale />} />
        <Route path="/pebblecreek" element={<Pebblecreek />} />
        <Route path="/peoria" element={<Peoria />} />
        <Route path="/el-mirage" element={<Elmirage />} />
        <Route path="/sun-city" element={<Suncity />} />
        <Route path="/tolleson" element={<Tolleson />} />
        <Route path="/surprise" element={<Surprise />} />
        <Route path="/village" element={<Village />} />
      </Routes>

    <Footer/>
    <Bottom />
    </>
  )
}

export default App

import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import FloatingWhatsapp from './components/FloatingWhatsapp';
import Hero from './components/Hero';
import Info1 from './components/Info1';
import BlogsCont from './components/BlogsCont'
import Navbar from './components/Navbar';
import './index.css';
import BlogPage from './components/Blogpage'
import Gallery from './components/Gallery';
import Facility from './components/Facility';
import About from './components/About';
import Contact from './components/Contact';
import AbtCont from './components/AbtCont';
import Foot from './components/Foot';
import Googlemap from './components/Googlemap';
import GalleryCont from './components/GalleryCont';
import Scrolled from './components/Scrolled';

function App() {
  
  return (<>

<BrowserRouter>

<Scrolled/>

<header>
<Navbar/>

</header>    
<FloatingWhatsapp/>
<Routes>

        < Route path="/"element={<><main>
          <Hero/>
          <Info1/>
          <BlogsCont/>
          <AbtCont/>
          <GalleryCont/>
          <Googlemap/>

        </main>
        </>}/>
              {/* Changing pages */}
              <Route path='/contact'element={<Contact/>}/>
<Route path='/about'element={<About/>}/>
<Route path='/facility' element={<Facility/>}/>
<Route path='/blog' element={<BlogPage/>}/>
<Route path='/gallery' element={<Gallery/>}/>

      </Routes>
<footer> 
   <Foot/> </footer>
</BrowserRouter>

    </>
    
  );
}

export default App;

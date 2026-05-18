import React,{useState} from 'react';
import { Link } from "react-router-dom";

export default function Navbar() {
  const [activatedot,setdot]=useState(false);
  let dotContaint=()=>{
    console.log("hello");
    setdot(true);
    setMenu(false)
  }
  const [closeMenu,setMenu]=useState(false);
  let close=()=>{
    setMenu(true);
    setdot(false)
  }
  
  
  return (
    <>
        
        <div className='flexbox upperNav bg-[#002B6B]' >
      <div className="nav-left flex" >
  <a href="https://www.youtube.com/">
    <span>98000000000</span>
  </a>
  <a href="https://www.youtube.com/">
  <i class="fa-solid fa-envelope"></i>
  <span>sha9880@gmail.com</span>
  </a>
  <a href="https://www.youtube.com/">
  
  <i class="fa-solid fa-location-dot"></i>
  <span >JanakpurDham-7</span>
  </a>
  
</div>
<div className="nav-right flexbox">
  <a href="https://www.youtube.com/">
  <i class="fa-brands fa-facebook-messenger"></i>
  </a>
  <a href="#"><i class="fa-brands fa-facebook"></i></a>
  <a href="#"><i class="fa-brands fa-instagram"></i></a>
</div>


        </div>
        <div className='mainNav fixed lg:static  w-full flexbox justify-evenly z-50' >
          <div className="main-navLeft flexbox">
            <div className="navLogo imgProp"></div>
            <div className="navText">
              <h1 className='font-extrabold text-red-500 text-2xl' >SHUBHATARA</h1>
            <h3 className="font-bold text-indigo-600" >SEC.BRGD.SCHOOL</h3>
            <h5 className='semibold'>JANAKPURDHAM-7</h5>
            </div>
          </div>
          <div className="main-navRight ">
          <div className=" threeDot  lg:hidden" >  
          
          <span> <button type="button" onClick={dotContaint}>
            <i class="fa-solid fa-bars fa-bounce"></i></button>
          </span>
          </div>
          <div className={` hidden ${activatedot?"activeDot":""} ${closeMenu?"hidden":""} ` }>
            <div className="menu-top w-full h-fited bg-white flexbox justify-between">
              <div className="menuLogo w-[100px] h-[100px] imgProp "></div>
              <div className="menuClose mr-[30px]"><span><button type="button" onClick={close}>
                <i class="fa-regular fa-x fa-fade fa-2x text-black"></i>

                </button></span></div>
            </div>
            <div className="menu-down">
            <div className="box m-[5px]"><span><Link to='/' onClick={close}>Home</Link></span></div>
            <div className="box m-[5px]"><span><Link to='/contact' onClick={close}> Contact Us</Link></span></div>
            <div className="box m-[5px] "><span><Link to='/about' onClick={close}> About Us</Link></span></div>
            <div className="box m-[5px] "><span><Link to='/facility' onClick={close}>Facilities</Link></span></div>
            <div className="box m-[5px] "><span><Link to='/blog' onClick={close}>Blogs</Link></span></div>
            <div className="box m-[5px]"><span><Link to='/gallery' onClick={close}> Our Gallery</Link></span></div>
            </div>


          </div>
            <  div className="navContent flexbox">
            <div className="home toggle"><span><Link to='/' className='text-black'>Home</Link></span></div>
            <div className="contact toggle"><span><Link to='/contact' className='text-black'>Contact Us</Link></span></div>
            <div className="about toggle"><span> <Link to='/about' className='text-black'>About Us</Link></span></div>
            <div className="facility toggle"> <span><Link to="/facility"className='text-black'>Our Facilities</Link></span></div>
            <div className="blogs toggle" > <span>
              <Link to='/blog' className='text-black'>Blogs</Link></span></div>
          
            <div className="gallery toggle"><span><Link to='/gallery'className='text-black'>Gallery</Link></span></div>
          </div>
          </div>
        </div>
  </>
  )}
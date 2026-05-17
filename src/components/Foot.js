import React from 'react';
import { Link } from "react-router-dom";


export default function Foot() {
  return (
    <>
    <section className='bg-[#002B6B]'>
    <div className="footControl">
        {/*uppeer div*/}
        <div className="up flexbox w-full flex-col sm:flex-row justify-evenly 
         ">
            <div className=""><svg className='text-white fill-current' xmlns="http://www.w3.org/2000/svg" height="10vh" viewBox="0 -960 960 960" width="10vw" fill="#1f1f1f"><path d="M480-120 200-272v-240L40-600l440-240 440 240v320h-80v-276l-80 44v240L480-120Zm0-332 274-148-274-148-274 148 274 148Zm0 241 200-108v-151L480-360 280-470v151l200 108Zm0-241Zm0 90Zm0 0Z"/></svg></div>
            
            <div className="flexbox flex-col">
              <h1 className='text-xl text-center font-bold text-red-500'>Shubhatara Secondary Boarding School</h1>
            <p className='text-white'>Build Your Child Future With Us</p>
            </div>
            <div className="text-white"> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sahprem651@gmail.com
" target="_blank" rel='noopener noreferrer' className='bg-red-500 p-2 rounded-lg 
inline-block '>Email Us</a></div>
        </div>
        {/*lower div*/}
        <div className="low flexbox text-white flex-col py-2 sm:flex-row border-t-2 border-gray-200 justify-evenly">
          <div className="part1 m-1 flexbox flex-col sm:flex-row w-screen sm:w-1/2
          justify-evenly ">
            <div className="menuLogo imgProp bg-white mx-3 h-56 sm:h-28 w-1/2"></div>
            <div className="txt text-white"><p>Shubhatara Secondary Boarding School is Certified educatioal
              institute which is committed to provide quality
              education and overall development in a safe and friendly environment.  </p></div>
            </div> 
          <div className="part2 m-1 flexbox flex-col "><h2 className='font-semibold text-xl'>QUICK 
          LINKS</h2>

          <ol>
            <li>
            <Link to='/'>Home</Link>

            </li>
            <li>
            <Link to='/about'>About</Link>

            </li>
            <li>
            <Link to='/blog'>Our Blogs</Link>

            </li>
            <li>
            <Link to='/gallery'>Our Gallery</Link>

            </li>
          </ol>
          </div>
          <div className="part3 p-2 m-1 flexbox flex-col ">
            <div className="">   <h2 className='text-xl font-semibold'>CONTACT INFO</h2>
</div>
          <div className="flexbox flex-col">
            <a href="#" className='m-0'>
            <i class="fa-solid fa-location-dot"></i>

              <span>JanakpurDham-7</span>
            </a>
            <a href="#" className='m-0'>
            <i class="fa-solid fa-phone"></i>

              <span>980000000</span>
            </a>
            <a href="#"className='m-0'>
            <i class="fa-solid fa-envelope"></i>

              <span>info@gmail.com</span>
            </a>
          </div>
          </div>
          <div className="part4 flexbox m-1 flex-col">
            <div className="">  <h2> FOLLOW US</h2></div>
            <div className="flexbox">
              
          <a href="#"><i class="fa-brands fa-facebook"></i></a>
          <a href="#"><i class="fa-brands fa-instagram"></i></a>
<a href="#">  <i class="fa-brands fa-facebook-messenger"></i>
</a>            </div>

             </div>
        </div>

    </div>
    </section>
    
    </>
  )
}


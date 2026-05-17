import React from 'react';
import { Link } from "react-router-dom";


export default function Hero() {

  return (
    <>
<div className="heroBanner imgProp h-screen flexbox  ">
  <div className="herocontaint flex flex-col ml-[5px] lg:ml-[20px]">
  <div className="heroText  ">
    <div className="heroBold_text leading-[1.2]  ">
      <h1 className='text-red-500 font-bold text-[32px]'>THE SMART WAY</h1>
      <h1 className='text-purple-800 font-bold text-[32px] '>OF LEARNING</h1>
    </div>
    <div className="heroPara font-semibold hidden lg:block">
      <p>Shubhatara Secondary Boarding School is committed to providing

      </p>
      <p>   quality education, strong values, and practical 
</p>
<p>        learning for a better tomorrow.
</p>
    </div>
  </div>
  <div className="heroBtns  m-[5px]">
    <Link to='/about' className='inline-block m-[3px] border-2 border-white rounded-lg p-3 
    bg-red-700 text-white  active:bg-blue-500'>Discover More</Link>
    <Link to='/blog' className=' inline-block border-2 border-red-500 rounded-lg p-3 bg-white/50 
    text-red-700 active:bg-blue-500 '> Our Blogs</Link>
  </div>
  </div>
  
  </div>    
    </>
  )
}

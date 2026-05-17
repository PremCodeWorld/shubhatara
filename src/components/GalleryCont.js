import React from 'react';
import { Link } from "react-router-dom";


export default function GalleryCont() {
  return (
    <>
      <section className='bg-gray-700 h-fit py-5 px-2 flexbox justify-center flex-col sm:flex-row'>
        <div className="container relative w-full overflow:hidden  sm:flex flex-row ">
            {/*Pic section*/}
            <div className="galPic1 h-64 mx-auto imgProp rotate-[-3deg] rouded-xl
             hover:scale-110 transition-transform duration-300 w-full 
              border-4 border-white shadow-lg"></div>
            <div className="galPic2 h-64 imgProp rotate-[2deg] mx-auto rounded-xl  w-full border-4 hover:scale-110 transition-transform duration-300 border-white shadow-lg"></div>
            <div className="galPic3 h-80 imgProp rotate[-4deg] mx-auto rouded-xl  w-full border-4 border-white hover:scale-110 transition-transform duration-300 shadow-lg"></div>
        </div>
        {/*btn*/}
         <Link to='/gallery' className='bg-red-500 p-1 active:bg-blue-500  border-2 rounded-full border-white text-center'> View Our Gallery</Link>
      </section>
    </>
  )
}

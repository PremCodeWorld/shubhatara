import React from 'react';
import { Link } from "react-router-dom";


export default function AbtCont() {
  return (
    <> <section>

      <div className="abtBox bg-gray-200 ">
        {/*text side*/}

<div className="flexbox flex-col py-2">
  <h3 className='text-red-500 font-semibold text-xl '> ABOUT US</h3>
  <h1 className='font-bold sm:text-2xl lg:text-3xl'>Building Strong Foundations For a Bright Future </h1>
  <p>At Shubhatara Secondary Boarding School, we believe in nuturing young mind with 
    knowledge,discipline,and successful individuals who contribute positively to society.
      </p>
      <div className="">
        <Link to='/about' className='bg-red-500 p-2 inline-block rounded-lg activ:opacity-75'>Learn More About Us</Link>
      </div>
</div>
{/*pic side*/}
<div className="flexbox py-4 sm:px-1 md:px-5 pt-1 ">
    <div className="pic1 imgProp w-1/2 aspect-video rounded-lg m-2"></div>
    <div className="pic2 imgProp w-1/2 aspect-video rounded-lg"></div>
</div>

      </div>  
        </section>

    </>
  )
}

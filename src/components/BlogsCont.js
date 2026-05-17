import React from 'react';
import { Link } from "react-router-dom";

export default function BlogsCont() {
  return (
    <>
    <section className='blogSection py-2 w-full bg-grey-100 '>
        <div className="blogHeading m-auto p-6">
            {/*heading*/} 
            <div className="text-center">
                <h1 className='f-bold text-3xl text-blue-900 '>
                SHUBHATARA SECONDARY BOARDING SCHOOL</h1>
                <p className=''>Our school is dedicated to providing quality education in a safe, supportive, and inspiring environment. We focus on academic excellence, discipline, creativity, and overall personality development to help students build a bright future.
                </p>
            </div>
            {/*blogs*/}
            <div className="cards py-12  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
                <div className="card1  bg-white rouded-xl shadow-lg ">
                    <div className="card1_up  border-2 min-h-[300px] md:min-h-[360px] lg:min-h-[420px] imgProp"></div>
                    <div className="card1_down flexbox flex-col">
                        <h1 className='text-blue-900  font-bold text-2xl'>Community Participation</h1>
                        <p >Our school encourages community participation through activities like social service, awareness programs, and local events, helping students learn responsibility, teamwork, and respect for society.

                        </p>
             
                     <Link to='/blog'className='readBlog active:opacity-75 mt-6 p-[6px] border-2 rounded-lg m-[5px] text-white bg-blue-700'> Read More</Link>

                    </div>

                </div>
                <div className="card2 bg-white rounded-xl shadow-lg ">
                    <div className=
                    "card2_up  border-2 imgProp  min-h-[300px] md:min-h-[360px] lg:min-h-[420px] "></div>
                    <div className="card2_down flexbox flex-col">
                        <h1 className='text-blue-900 font-bold text-2xl'>Yoga Day</h1>
                        <p>Our school celebrates Yoga Day to promote physical and mental well-being among students. Through simple yoga exercises and guided sessions, students learn focus, discipline, and a healthy lifestyle while staying connected to traditional wellness practices.

                        </p>
                        <Link to='blog' className='readBlog active:opacity-75 p-[6px] border-2 rounded-lg m-[5px] text-white bg-blue-700'>
                            Read More</Link>
                    </div>

                </div>
                <div className="card3 w-full bg-white rounded-xl shadow-lg  ">
                    <div className="card3_up  border-2 imgProp min-h-[300px] md:min-h-[360px] lg:min-h-[420px]
                    "></div>
                    <div className="card3_down flexbox flex-col">
                        <h1 className='text-blue-900 font-bold text-2xl'>Sports Day</h1>
                        <p> Our school celebrates Sports Day to encourage fitness, teamwork, and sportsmanship among students. Various games and competitions are organized where students actively participate, showcase their talents, and enjoy a spirit of healthy competition and unity.

                        </p>
                        <Link to='/blog' className='readBlog active:opacity-75 p-[6px] border-2 rounded-lg  m-[5px] text-white bg-blue-700'>Read More</Link>
                    </div>
                </div>
            </div>

        </div>


    </section>
    </>
  )
}

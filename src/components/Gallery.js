import React, { Component } from 'react';
 
class Gallery extends Component {

  gal=[{
 id:1,
 imgurl:"./a.png"

 },{
   id:2,
   imgurl:'./pr.jpeg'


 },
 {
  id:3,
  imgurl:'./s1.jpeg'
 },
 {
  id:4,
  imgurl:'./s2.jpeg'
 },
 {
  id:5,
  imgurl:'./what.jpeg'
 },
 {
  id:6,
  imgurl:'./s3.jpeg'

 }

]
 constructor(props) {
   super(props);
   this.state={
      gal:this.gal
   }
 }

 render() { 
   return ( 
     <div className="flex flex-wrap justify-evenly bg-gray-500 pt-10 py-5  px-5 sm:grid grid-cols-3 gap-4 ">

      {this.state.gal.map((e)=>{

      return(
       <div className="" key={e.id}>
         <img src={e.imgurl} alt="pic"className='sm:h-80 m-2 rounded-lg border-4 border-white shadow-lg transition 
        duration-[2000ms]  hover:scale-110 active:scale-110 overflow-hidden object-cover ' />
       </div>)
     })}
           </div>

   );
 }
}

export default Gallery;
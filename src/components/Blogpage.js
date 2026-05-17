import React, { Component } from 'react'

export default class Blogpage extends Component {
  blog=[
    {
      heading:"Social Activity",
      blogUrl:'./s1.jpeg',
      discription:'Our school actively participates in social events that inspire students to serve the community and build strong values of kindness, teamwork, and responsibility. Through activities like cleanliness campaigns, tree plantation programs, charity support, awareness rallies, and cultural celebrations, students learn the importance of helping society while developing leadership and social skills. These events create a positive connection between the school and the community, encouraging students to become responsible and caring citizens. '
    },{
      heading:"Saraswati Puja",
      blogUrl:"./b1.png",
      discription:'Saraswati Puja is celebrated with great devotion and enthusiasm in our school. The festival honors Goddess Saraswati, the symbol of wisdom, knowledge, learning, and arts. Students and teachers gather together to offer prayers and seek blessings for success in education and creativity. The school environment becomes vibrant with cultural activities, decorations, and spiritual harmony, helping students understand the importance of education, discipline, and cultural traditions.'
    },{
      heading:"Farwell Program",
      blogUrl:'./b2.jpeg',
      discription:'The farewell program for the tenth-grade students was celebrated with great joy and emotion in our school. The event was organized to honor the graduating students and wish them success in their future journey. Juniors presented cultural performances, speeches, and heartfelt memories to make the occasion special. The program created a beautiful atmosphere of happiness, gratitude, and encouragement, leaving unforgettable memories for both students and teachers.'

    },
    {
      heading:'Pre School',
      blogUrl:"./b3.png",
      discription:'The Pre-School section of Subtara provides a joyful, safe, and caring environment where young children begin their learning journey with confidence and happiness. Through fun activities, creative learning, games, music, and interactive teaching methods, children develop their basic skills, creativity, and social values. Our dedicated teachers focus on nurturing every child with love and attention, helping them build a strong foundation for their future education.'
    }
    ,{
      heading:"Teacher's team",
      blogUrl:'./what.jpeg',
      discription:"Our teacher's team is dedicated, experienced, and passionate about guiding students toward academic excellence and personal growth. With a caring and supportive approach, they create a positive learning environment where every student feels encouraged and motivated. The team works together with commitment, discipline, and innovation to provide quality education and inspire students to achieve their full potential."
    }
  ]

  constructor(props) {
    super(props)
  
    this.state = {
     blog: this.blog
    }
  }
  
  render() {
    return (
      <div   className="flex flex-wrap justify-evenly bg-gray-500 pt-40 lg:pt-10 py-5 px-5 sm:grid grid-cols-3 gap-4 bor ">
        {
this.blog.map((event)=>{

  return <div className=" bg-white text-center border-white border-4 rounded-lg  " key={event.heading}>
    <div className="up">
      <img src={event.blogUrl} alt="" srcset=""className='lg:h-80 w-full' />
    </div>
    <div className="low ">
      <h1 className='font-bold text-xl text-red-700'>{event.heading}</h1>
      <p className=''>{event.discription}</p>
    </div>
  </div>
})
        }
      </div>
        
    )
  }
}

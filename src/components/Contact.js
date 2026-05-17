import React,{useState} from 'react';

export default function Contact() {
  

  const [message, setMessage] = useState("");

  // form submit function
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    try {
      const response = await fetch(
        "https://formspree.io/f/xeevppzg",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        }
      );

      if (response.ok) {
        alert("Message sent successfully!");
        e.target.reset();
      } else {
        alert("Failed to send message!");
      }

    } catch (error) {
      console.log(error);
      setMessage("Something went wrong!");
    }
  };




        

  return (
    <>
    <section className=''>

{/*gmail*/}
<div className="   py-10  bg-gray-300 ">

<form action=    "https://formspree.io/f/xeevppzg" method='post'
 onSubmit={handleSubmit} className='flexbox flex-col  mx-5 mt-[125px] sm:mt-[0px] justify-center'>
    <h1 className='text-2xl font-bold text-red-700 text-center lg:text-4xl md:text-3xl '>Mail Us</h1>

  <textarea name="message" id="" cols="30" rows="10" placeholder='Your msg for us' required className='m-4 w-full  border-1 rounded-lg'></textarea>
  <input type="email" name="email" id="" placeholder='Enter your Email'  required className='m-4 p-6 border-1 rounded-lg 
  '/>

  <button type="submit" className='m-4 p-2 bg-red-700 text-white rounded-full active:bg-blue-500 '>Send Message</button>
</form>
</div>
{/*table*/}
 {/* Mendatory disclose */}
 <div className="bg-gray-200  ">
      <h1 className='text-center text-red-500 font-bold text-2xl'>
Mendatory Disclosure

      </h1>

<h2 className='text-red-500 text-xl font-bold px-2 '>Information</h2>
<div className="overflow-x-auto">
<table className=" min-w-full border border-gray-300 text-sm md:text-base  text-center">
  <thead className="bg-blue-600 text-white">
    <tr>
      <th className="border border-gray-300 px-4 py-2">
      </th>
      <th className="border border-gray-300 px-4 py-2">
</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td className="border border-gray-300 px-4 py-2">Name of the school</td>
      <td className="border border-gray-300 px-4 py-2 ">Shubhatara Secondary 
      Boarding School</td>
    </tr>

    <tr>
      <td className="border border-gray-300 px-4 py-2">Address</td>
      <td className="border border-gray-300 px-4 py-2">Janakpurdham Sub-Metropolitan City- 07, janakinagar, dhanusha, Madhesh Pradesh </td>
    </tr>

    <tr>
      <td className="border border-gray-300 px-4 py-2">Affiliation No.</td>
      <td className="border border-gray-300 px-4 py-2">118342</td>
    </tr>

    <tr>
      <td className="border border-gray-300 px-4 py-2">Principal </td>
      <td className="border border-gray-300 px-4 py-2">Mr.Binod Das</td>
    </tr>

    <tr>
      <td className="border border-gray-300 px-4 py-2">Principal's Qualification </td>
      <td className="border border-gray-300 px-4 py-2">MA(English & Political Science)</td>
    </tr>

    <tr>
      <td className="border border-gray-300 px-4 py-2">School Email Id</td>
      <td className="border border-gray-300 px-4 py-2"> shubhataraebsschool@gmail.com</td>
    </tr>

    <tr>
      <td className="border border-gray-300 px-4 py-2">Mobile/landline No.</td>
      <td className="border border-gray-300 px-4 py-2">041-421328/9814807412/9804814215</td>
    </tr>
  </tbody>
</table>
  </div> 
  </div>
    </section>
      
    </>
  )
}

import React from 'react'

export default function Googlemap() {
  return (
    <>
      <div className="w-full bg-gray-100 p-5 rounded-3xl shadow-lg">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.1377540622366!2d85.295486974828!3d27.68213697660408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18474e1cbdf1%3A0x52d31982bfc9f4c9!2sKumari%20Club%20Building!5e0!3m2!1sen!2snp!4v1776830615369!5m2!1sen!2snp"
    title="School Location"
    className="w-full h-[450px] rounded-3xl border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>

  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-5">
    
    <p className="text-lg md:text-xl font-semibold text-gray-800">
      📍 Balkhu, Kathmandu, Nepal
    </p>

    <a
      href="https://maps.app.goo.gl/xogHSd1vmGw1YGyg7"
      target="_blank"
      rel="noreferrer"
      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 text-center shadow-md hover:-translate-y-1"
    >
      Get Directions
    </a>

  </div>
</div>
    </>
  )
}

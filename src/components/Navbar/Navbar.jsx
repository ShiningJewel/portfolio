import React from 'react'
import logo from '../../assets/logo.jpg'
const Navbr = () => {
  return (
    <section className='py-[15px] bg-[#212528] border-b border-gray-500'>
      <div className='flex items-center justify-between'>
      <div className='w-[20%] ml-0'>
        <div className='flex justify-center items-center'>
          <div className='h-[50px]  border-2 border-gray-600 flex overflow-hidden justify-center items-center relative w-[50px] bg-red-200 rounded-full'>
          <img className='h-[65px] w-[50px] absolute top-[.01px] ' src={logo} alt="" />
        </div>
        <div className='ml-2'>
          <p className='font-primary font-medium text-lg text-[#B2B8C0]'>JEWEL</p>
        </div>
        </div>

      </div>
      <div className='w-[80%] flex justify-end mr-5'>
        <ul className='flex gap-x-10'>
          <li className='font-primary text-[#6B7585]'><a href="">Home</a></li>
          <li className='font-primary text-[#6B7585]'><a href="">Features</a></li>
          <li className='font-primary text-[#6B7585]'><a href="">Projects</a></li>
          <li className='font-primary text-[#6B7585]'><a href="">Resume</a></li>
          <li className='font-primary text-[#6B7585]'><a href="">Testimonial</a></li>
          <li className='font-primary text-[#6B7585]'><a href="">Contacts</a></li>
        </ul>
      </div>
    </div>
    </section>
  )
}

export default Navbr

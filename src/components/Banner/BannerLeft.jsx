import React from 'react'
import { FaFacebookF } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFigma } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiNextdotjs } from "react-icons/si";
import { FaReact } from "react-icons/fa";

const BannerLeft = () => {
  return (
    <div className='w-1/2'>
      <div>
        <div>
          <p className='text-[#C4CFDE] font-pro text-[18px]'>WELCOME TO MY WORLD</p>
          <h3 className='text-white text-[60px] font-pro'>Hi, I'm <span className='text-[#ff014fd9]'>Jewel</span></h3>
          <h4 className='text-white font-pro mt-2 text-[36px]'>a Front-end web developer</h4>
          <p className='text-[#C4CFCD] w-[600px] mt-2 font-primary'>I use animation as a third dimension by which to simplify experiences and kuiding thro each and every interaction. I'm not adding motion just to spruce things up, but doing it in ways that.</p>
        </div>
        <div className='flex items-center mt-10 '>
          <div className='w-1/2'>
          <p className='text-[#BDC7CB]  font-pro'>FIEND ME IN</p>
          <div className='flex gap-x-2 mt-2'>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <FaFacebookF className='absolute text-white'/>
          </div>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <FaTwitter className='absolute text-white'/>
          </div>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <FaLinkedinIn className='absolute text-white'/>
          </div>
          </div>
          </div>
          <div className='w-1/2'>
          <p className='text-[#BDC7CB] font-pro '>BEST SKILL ON</p>
          <div className='flex items-center gap-x-2 mt-2 '>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <FaReact className='absolute text-white'/>
          </div>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <SiNextdotjs className='absolute text-white'/>
          </div>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <RiTailwindCssFill className='absolute text-white'/>
          </div>
            <div className='w-[40px] rounded h-[40px] relative flex justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#141618]'>
          <FaFigma className='absolute text-white'/>
          </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerLeft

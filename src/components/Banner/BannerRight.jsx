import React from 'react'
import profile from '../../assets/profile.png'

const BannerRight = () => {
  return (
    <div className='w-1/2 '>
    <div className='ml-[100px] w-[400px] relative flex outline-0 rounded h-[400px] justify-center items-center  shadow-[0_0px_4px_rgba(0,0,0,0.25)]  bg-[#1E2024]'>
    <img src={profile} className='absolute top-[-150px]  h-[600px]' alt="" />
    </div>  
    </div>
  )
}

export default BannerRight

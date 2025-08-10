import React from 'react'
import BannerLeft from './BannerLeft'
import BannerRight from './BannerRight'
import Container from '../Layout/Container'

const Banner = () => {
  return (
    <div >
      <Container>
        <div className='flex pt-[200px] pb-[200px] border-b border-black'>
      <BannerLeft/>
      <BannerRight/>
        </div>
      
      </Container>
    </div>
  )
}

export default Banner

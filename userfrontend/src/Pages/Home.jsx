import React from 'react'
import { Banner } from '../Components/Banner/Banner'
import { PopularProduct } from '../Components/PopularProduct/PopularProduct'
import { Bannertwo } from '../Components/Banner/Bannertwo'
import { LatestCollection } from '../Components/LatestCollection/LatestCollection'
import { Footer } from '../Components/Footer/Footer'
import { Subscribe } from '../Components/Subscribe/Subscribe'
export const Home = () => {
  return (
    <div>
       <Banner/>
       <PopularProduct/>
       <Bannertwo/>
      <LatestCollection/>
      <Subscribe/>
    </div>
  )
}

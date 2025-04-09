import React, { useEffect, useState } from 'react'
import './Bannertwo.css'
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
export const Bannertwo = () => {
    
  const [banner, setBanner]=useState([]);

  useEffect(()=>{

    const accessBanner=(async()=>{
         try {

           const response = await axios.get("http://localhost:5000/newbanner");
           setBanner(response.data) ;
           
           if(response.status === 200){
             console.log("Popular Banner Ok");
           }
           
         } catch (error) {
           alert(error);
         }

    });

    accessBanner();

 },[banner]);

  const BannerSetting ={
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  }
  return (
    <div className='secondBanner'>
        <Slider {...BannerSetting}>
           {banner.map((Banners)=>(
            <div key = {Banners.imageid} className='banner-slide'>
              <img src={Banners.imageUrl} alt="Popular Banner" className="banner-image" />
            </div>
           ))}
        </Slider>

    </div>
  )
}

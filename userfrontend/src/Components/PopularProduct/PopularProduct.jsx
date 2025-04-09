import React ,{useEffect,useState} from 'react'
import './PopularProduct.css'
import {Item} from '../ProductItem/Item';
import axios from "axios";

import { Link } from 'react-router-dom';
export const PopularProduct = () => {
  
  const [popularproduct, setPopularProduct]=useState([]);

  useEffect(()=>{

     const UsePopularProduct=(async()=>{
          try {

            const response = await axios.get("http://localhost:5000/popularproduct");
            setPopularProduct(response.data) ;
            
          } catch (error) {
            alert(error);
          }

     });

     UsePopularProduct();

  },[]);
  
  
  return (
    <div className='popularproduct'>
      <h1>Popular Products</h1>
      <hr />
      <div className="popular-item">
        {popularproduct.map((item, i) => (
           <Link to={`/ProductDetails/${item.category}/${item.productid}`} key={item.productid} style={{ textDecoration: "none", color: "inherit" }}>
          <Item 
            stok ={item.stok}
            productid={item.productid}
            name={item.name}
            imageUrl={item.imageUrl}
            newprice={item.newprice}
            oldprice={item.oldprice}
            description={item.description}
            category ={item.category}
          />
          </Link>
        ))}
      </div>
    </div>
  )
}

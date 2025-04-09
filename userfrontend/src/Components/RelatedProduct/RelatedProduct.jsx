import React, { useEffect, useState } from 'react'
import { Item } from '../ProductItem/Item'
import { Link } from 'react-router-dom';
import axios from 'axios';
import './RelatedProduct.css'
export const RelatedProduct = ({category}) => {
    const [relatedproduct, setRelatedProduct]=useState([]);

  useEffect(()=>{

     const accessRelatedProduct=(async()=>{
          try {

            const response = await axios.get(`http://localhost:5000/${category}product`);
            setRelatedProduct(response.data) ;
            
          } catch (error) {
            alert(error);
          }

     });

     accessRelatedProduct();

  },[]);
  return (
    <div className='Related-product'>
            <h1>More Products</h1>
            <hr />

            <div className='related'>
            {relatedproduct.map((item, i) => (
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

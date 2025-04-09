import React ,{useEffect,useState}from 'react'
import {Item} from '../ProductItem/Item';
import './LatestCollection.css'
import { Link } from 'react-router-dom';
import axios from "axios";

export const LatestCollection = () => {
    const [latestproduct, setLatestProduct]=useState([]);

  useEffect(()=>{

     const LatestProduct=(async()=>{
          try {

            const response = await axios.get("http://localhost:5000/latestproduct");
            setLatestProduct(response.data) ;
            
          } catch (error) {
            alert(error);
          }

     });

     LatestProduct();

  },[]);

  return (
    <div className='latest'>
        <h1>Latest Collection</h1>
              <hr />
              <div className="latest-item">
                {latestproduct.map((item, i) => (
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

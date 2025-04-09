import React, { useEffect, useState } from 'react'
import axios from "axios";

import { Menu } from '../ProductItem/Menu';
import './Orderlist.css';
import search from '../Assets/search.png'

export const Orderlist = () => {
  
  const[data,setOrderData]=useState([]);
  const [searchedItem, setSearchItem] = useState("");
  const [filteredItem, setFilterItem] = useState([]);

  const id = localStorage.getItem("user")
  const user = JSON.parse(id);
  const userid = user.userid;

  //FETCH ORDER LIST
  useEffect(()=>{
     const fetchOrder=async()=>{
      try {

        const response = await axios.get(`http://localhost:5000/orderlistfetch/${userid}`);
        const sortedData = response.data.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
        console.log(response.data);
        setOrderData(sortedData);

        
      } catch (error) {
        alert(error);
        
      }
     }
     fetchOrder();

  },[data]);

  //SEARCH ORDER
  useEffect(()=>{
       if(searchedItem.trim() ===""){
        setFilterItem(data);
       }
       else{
        const filtered = data.filter((item)=>item.product.name.toLowerCase().includes(searchedItem.toLowerCase()));
       setFilterItem(filtered);
       }
    },[searchedItem, data]);
    
  //DELETE ORDER
  const DeleteOrder=async(_id)=>{
      try {
        await axios.delete(`http://localhost:5000/deleteorder/${_id}`);
        setOrderData(prev=> prev.filter(order=> order._id !== _id));
        setFilterItem(prev=> prev.filter(order=> order._id !== _id));
        
      } catch (error) {
        alert("Error!!! Delete is not happening");
      }
  }
    
  
  return (
    <div className='order'>
      <h2>Your Order</h2>
      <hr />
       <div className='searchbar'>
      
             <span><input type="text" value={searchedItem}  placeholder='Search here...' onChange={(e) => setSearchItem(e.target.value)}  className='Search-name'/><img src={search} alt="" /></span>
      
             </div>
      
      {data.length ===0 ? (<p>No Order Available</p>):
      
      <div className='card'>
         {filteredItem.length > 0 ?(
               filteredItem.map((item, i) => (
                
                 <Menu
                   _id= {item._id}
                   stok ={item.stok}
                   productid={item.product.productid}
                   name={item.product.name}
                   imageUrl={item.product.imageUrl}
                   newprice={item.product.newprice}
                   oldprice={item.product.oldprice}
                   description={item.product.description}
                   n={item.n}
                   sizes={item.sizes}
                   orderDate={item.orderDate}
                   onClick={DeleteOrder}
                 />
                
               ))):
               <div className='fail'>
                <p >Item Didn't Find</p>
               </div>
               
          }
      </div>
      
      }
      
    </div>
  )
}

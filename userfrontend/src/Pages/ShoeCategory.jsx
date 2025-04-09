import React,{useEffect, useState} from 'react'
import { CategoricalBanner } from '../Components/Banner/CategoricalBanner'
import {Item} from '../Components/ProductItem/Item';
import search from '../Components/Assets/search.png'
import dropdown from '../Components/Assets/dropdown.png'
import { Link } from 'react-router-dom';
import axios from "axios";
import '../Pages/CSS/ShoeCategory.css'

export const ShoeCategory = (props) => {
  const [Categoryproduct, setCategoryProduct]=useState([]);
  const [searchedItem, setSearchItem] = useState("");
  const [filteredItem, setFilterItem] = useState([]);

  //ACCESS PRODUCT
  useEffect(()=>{

     const accessCategoryProduct=(async()=>{
          try {

            const response = await axios.get(`http://localhost:5000/${props.category}product`);
            setCategoryProduct(response.data) ;
            setFilterItem(response.data);
            
          } catch (error) {
            alert("Import Data missing");
          }

     });

     accessCategoryProduct();

  },[props.category]);

  //  SEARCH PRODUCT
  useEffect(()=>{
     if(searchedItem.trim() ===""){
      setFilterItem(Categoryproduct);
     }
     else{
      const filtered = Categoryproduct.filter((item)=>item.name.toLowerCase().includes(searchedItem.toLowerCase()));
     setFilterItem(filtered);
     }
  },[searchedItem, Categoryproduct]);
  

  return (
    <div className='shoeCat'>
       <CategoricalBanner category = {props.category}/>
       <div className='shoecategory'>
       
       <div className='searchbar'>

       <span><input type="text" value={searchedItem}  placeholder='Search here...' onChange={(e) => setSearchItem(e.target.value)}  className='Search-name'/><img src={search} alt="" /></span>

       </div>

       <div className='row-info'>
            <p>Product<span>  1 - {filteredItem.length}</span></p>
            <div>
            <button className='filter'>Sort By <img src={dropdown} alt="" /></button>
            </div>
       </div>

       
       <div className="popular-item">
           {filteredItem.length > 0 ?(
               filteredItem.map((item, i) => (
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
               ))):
               (<p>Item Didn't Find</p>)}
        </div>
        

       </div>
    </div>
  )
}

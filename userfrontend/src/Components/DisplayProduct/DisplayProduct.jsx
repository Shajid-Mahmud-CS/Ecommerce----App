import React, { useEffect, useState } from 'react'
import './DisplayProduct.css'
import halfrate from "../Assets/halfrating.png"
import fullrate from "../Assets/fullrating.png"
import { Link, Navigate, useNavigate } from 'react-router-dom'
import heart from '../Assets/heart.png'
import red from '../Assets/red.png'
import { useParams } from 'react-router-dom'
import axios from "axios";
import minus from "../Assets/minus.png"
import add from "../Assets/add.png"
import { CommentSection } from '../CommentSection/CommentSection'
import { RelatedProduct } from '../RelatedProduct/RelatedProduct'

export const DisplayProduct = () => {
    const navigate = useNavigate();
    const [ProductInformation, setProduct] = useState(null);
    const [size, setSize]=useState("");
   
    var [value,setValue]=useState(0);
    const[React, setReact]=useState(false);

    const {category, productid} = useParams();

    const StoreUser = localStorage.getItem("user");
    const user = JSON.parse(StoreUser);
    const userid = user.userid;

     //CALLING SERVER TO ACHIEVE PRODUCT DATA  :
    

     useEffect(()=>{
        
        const FetchProductData=async()=>{
         try {
             const response =await axios.get(`http://localhost:5000/productinfo/${category}/${productid}`) ;
             setProduct(response.data);
             
         } catch (error) {
             alert(error);
         }
        }
        FetchProductData();
 
     },[category,productid]);


    //GIVE REACT ON ANY PRODUCT

    const HandleReact=async()=>{
        console.log(React);
        setReact(!React);
        const action=React? 'no': 'yes'
        console.log(React);
        
        try {
            const response = await axios.post (`http://localhost:5000/reactproduct/${productid}/${user.userid}`,{
                userid,
                productid,
                action
            });
            
        } catch (error) {
            console.error(error);
        }

    }

    // FETCHING USER REACTION FOR PRODUCT
    useEffect(()=>{
        const reactFetch=async()=>{
         try {
             const response =await axios.get(`http://localhost:5000/getreactproduct/${productid}/${userid}`) ;
             setReact(response.data);
             
         } catch (error) {
             console.error(error);
         }
        }
        reactFetch();
 
     },[productid,userid]);
    
    //ORDERING ITEM:
    const handleSubmit= async()=>{
          const Storeuser = localStorage.getItem("user");
          const user = JSON.parse(Storeuser);
          const userId = user.userid;

          if(!size){
            alert("Please select a size");
          }
          if(value ===0){
            alert("Please select the number");
          }
          

          const orderData = {
            userid: userId,  // Use userid from localStorage
            product: {
                productid:ProductInformation.productid,
                name: ProductInformation.name,
                newprice: ProductInformation.newprice,
                oldprice: ProductInformation.oldprice,
                imageUrl: ProductInformation.imageUrl,
                description: ProductInformation.description,
            },
            category:category,
            n:value,
            sizes:size, 
        };

        try {
            const response = await axios.post("http://localhost:5000/orderplace", orderData);
            if(response.status ===200)
            {
                const stockRes = await axios.put(
                    `http://localhost:5000/updatestock/${ProductInformation.productid}/${ProductInformation.category}`,
                    { quantity: parseInt(value) },
                    
                );

                if(stockRes.status===200)
                {
                    alert("Successfully order placed");
                    window.location.href = "/"

                }
            }
            
            
            
        } catch (error) {
            console.error(error);
            alert("Failed to place Order");
        }

    }


    if (!ProductInformation) {
        return <div>Loading...</div>;  
    }



    //CARTING ITEM:
    const handleSubmit_one= async()=>{
        const Storeuser = localStorage.getItem("user");
        const user = JSON.parse(Storeuser);
        const userId = user.userid;


        const orderData = {
          userid: userId,  // Use userid from localStorage
          product: {
              productid:ProductInformation.productid,
              name: ProductInformation.name,
              newprice: ProductInformation.newprice,
              oldprice: ProductInformation.oldprice,
              imageUrl: ProductInformation.imageUrl,
              description: ProductInformation.description,
          },
          category:category,
           
      };

      try {
          const response = await axios.post("http://localhost:5000/cartplace", orderData);
          if(response.status ===200)
          {
              console.log("successful");
          }
        
      } catch (error) {
          console.error(error);
          alert("Failed to cart Order");
      }

  }


  if (!ProductInformation) {
      return <div>Loading...</div>;  
  }
  return (
    <div className='display'>

        <div className='Model'>
             <div className="model-left">
                
                <div className="model-one">
                    <img src={ProductInformation.imageUrl} alt="" />
                </div>

                <div className="model-two">
                    <img src={ProductInformation.imageUrl} alt="" />
                    <img src={ProductInformation.imageUrl} alt="" />
                    <img src={ProductInformation.imageUrl} alt="" />
                    <img src={ProductInformation.imageUrl} alt="" />
                </div>

             </div>

             <div className="model-right">

                <div className="model-three">
                    <p>{ProductInformation.name}</p>
                    <p>{ProductInformation.newprice}$</p>
                    <span>{ProductInformation.oldprice}$</span>
                </div>
                <div className='model-four'>
                    <img src={fullrate} alt="" />
                    <img src={fullrate} alt="" />
                    <img src={fullrate} alt="" />
                    <img src={fullrate} alt="" />
                    <img src={halfrate} alt="" />
                    
                </div>
                <div className='model-five'>
                    <p>{ProductInformation.description}</p>
                </div>
                <div className='model-six'>
                    <h1>Select Size</h1>
                    <div className='list'>
                        <li onClick={()=>setSize(40)} className={size === 40 ? "selected-size" : ""}>40</li>
                        <li onClick={()=>setSize(41)} className={size === 41 ? "selected-size" : ""}>41</li>
                        <li onClick={()=>setSize(42)} className={size === 42 ? "selected-size" : ""}>42</li>
                        <li onClick={()=>setSize(43)} className={size === 43 ? "selected-size" : ""}>43</li>
                        <li onClick={()=>setSize(44)} className={size === 44 ? "selected-size" : ""}>44</li>
                    </div>
                    <p className='stok'>{ProductInformation.stok<=0?<p>Items unavailable</p>:ProductInformation.stok} Items in Stok
                    <img src={React? red : heart} alt="" onClick={HandleReact}/></p>
                </div>

                <div className='model-nine'>
                <img src={minus} alt="" onClick={()=>setValue(value > 0 ? value - 1 : 0)} />
                <span>{value}</span>
                <img src={add} alt="" onClick={()=>setValue(value < ProductInformation.stok ? value + 1 : value)} />

                      
                </div>
                <div className='cart'>
                    <button onClick={handleSubmit_one}>Add To Cart</button>
                    <button id="ord" onClick={handleSubmit}>Order Now</button>
                </div>
                <div className='model-seven'>
                    <p>Category : {ProductInformation.category}</p>
                    <p>Tag : {ProductInformation.category},{ProductInformation.name}</p>
                </div>
             </div>
        </div>
        <CommentSection productid={ProductInformation.productid}/>
        <RelatedProduct category={ProductInformation.category}/>
    </div>
  )
}

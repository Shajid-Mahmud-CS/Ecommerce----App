import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Menu } from '../ProductItem/Menu';
import './Cartlist.css'
import search from '../Assets/search.png'


export const Cartlist = () => {
    const [data, setCartData] = useState([]);
    const [searchedItem, setSearchItem] = useState("");
    const [filteredItem, setFilterItem] = useState([]);

    const id = localStorage.getItem("user")
    const user = JSON.parse(id);
    const userid = user.userid;

    //FETCH CART
    useEffect(() => {
        const fetchCart = async () => {
            try {

                const response = await axios.get(`http://localhost:5000/cartfetch/${userid}`);
                const cartedData = response.data.sort((a, b) => new Date(b.cartDate) - new Date(a.cartDate));
                console.log(response.data);
                setCartData(cartedData);


            } catch (error) {
                alert(error);

            }
        }
        fetchCart();

    }, [data]);

    //SEARCH CART
    useEffect(() => {
        if (searchedItem.trim() === "") {
            setFilterItem(data);
        }
        else {
            const filtered = data.filter((item) => item.product.name.toLowerCase().includes(searchedItem.toLowerCase()));
            setFilterItem(filtered);
        }
    }, [searchedItem, data]);

    //DELETE CART
    const DeleteCart = async (_id) => {
        try {
            await axios.delete(`http://localhost:5000/deletecart/${_id}`);
            setCartData(prev => prev.filter(order => order._id !== _id));
            setFilterItem(prev => prev.filter(order => order._id !== _id));

        } catch (error) {
            alert("Error!!! Delete is not happening");
        }
        //order = cartorder
        //card= cart card
    }


    return (
        <div className='cartorder'>
            <h2>Your Order</h2>
            <hr />
            <div className='searchbar'>

                <span><input type="text" value={searchedItem} placeholder='Search here...' onChange={(e) => setSearchItem(e.target.value)} className='Search-name' /><img src={search} alt="" /></span>

            </div>

            {data.length === 0 ? (<p>No Order Available</p>) :

                <div className='cartcard'>
                    {filteredItem.length > 0 ? (
                        filteredItem.map((item, i) => (

                            <Menu
                                _id={item._id}
                                userid ={item.userid}
                                productid={item.product.productid}
                                name={item.product.name}
                                imageUrl={item.product.imageUrl}
                                newprice={item.product.newprice}
                                oldprice={item.product.oldprice}
                                description={item.product.description}
                                orderDate={item.cartDate}
                                onClick={DeleteCart}
                            />

                        ))) :
                        <div className='fail'>
                            <p >Item Didn't Find</p>
                        </div>

                    }
                </div>

            }

        </div>
    )
}

import React from 'react'
import './CSS/Profile.css'
export const Profile = () => {
 const storeUser = localStorage.getItem("user");
 const user = JSON.parse(storeUser);
  return (
    <div className='profile'>
        <div className='a'>
              <img src={user.imageUrl} alt="" />
        </div>
        <div className='indo'>
           <h2>Name: {user.name} </h2>
           <hr />
           <h2>Date of Birth: {user.dob}</h2>
           <hr />
           <h2>Gender: {user.gender}</h2>
           <hr />
           <h2>Age: {user.age}</h2>
           <hr />
           <h2>Phone: {user.phone}</h2>
           <hr />
           <h2>Location: {user.location}</h2>
           <hr />
           <h2>Email: {user.email}</h2>
           <hr />
        </div>
    </div>
  )
}

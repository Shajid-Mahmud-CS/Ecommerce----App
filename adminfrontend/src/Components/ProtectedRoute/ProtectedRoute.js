import { Navigate } from "react-router-dom";
import React from 'react'

export const ProtectedRoute = ({children}) => {
 const login = localStorage.getItem("login")==="true";
 if(!login){
    return <Navigate to="/admin-login"/>
 }
 console.log("Login Status:", login);
 return children;
 
}

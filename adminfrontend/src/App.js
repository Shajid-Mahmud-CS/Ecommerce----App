import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from './Components/Navbar/Navbar';
import {AdminLoginPage} from "./Pages/AdminLoginPage";
import {UploadPage} from "./Pages/UploadPage";
import {UserInfoPage} from "./Pages/UserInfoPage";
import {UserOrderListPage} from "./Pages/UserOrderListPage";
import {Home} from "./Pages/Home";
import { ProtectedRoute } from './Components/ProtectedRoute/ProtectedRoute';
import {UploadBanner} from './Pages/UploadBanner';
import { useEffect, useState } from 'react';
function App() {
  useEffect(() => {
    if (localStorage.getItem("login")==="true") {
      localStorage.setItem("login", "false"); 
    }
  }, []);
 
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
          <Route path ="/" element={<ProtectedRoute><AdminLoginPage/></ProtectedRoute>}/>
          <Route path ="/home" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/upload/:category" element={<ProtectedRoute><UploadPage/></ProtectedRoute>} />
          <Route path="/uploadbanner" element={<ProtectedRoute><UploadBanner/></ProtectedRoute>} />
          <Route path="/user-info" element={<ProtectedRoute><UserInfoPage/></ProtectedRoute>} />
          <Route path="/user-orders" element={<ProtectedRoute><UserOrderListPage/></ProtectedRoute>} />
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;

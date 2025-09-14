import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import { useState } from "react";
import ProductDetails from "./Pages/ProductDetails";
import SignUp from "./Pages/Auth/SignUp";
import SignIn from "./Pages/Auth/SignIn";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();

  // Check if current page is sign up
  const hideNavbar = location.pathname === "/signUp" || location.pathname === "/signIn" ;

  return (
    <>
      {!hideNavbar && <Navbar setSearchTerm={setSearchTerm} />}

    
        <Routes>
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/signIn" element={<SignIn/>} />
          <Route path="/" element={<Home searchTerm={searchTerm} />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      
    </>
  );
}

export default App;

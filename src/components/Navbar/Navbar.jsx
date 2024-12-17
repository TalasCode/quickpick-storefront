import React, { useState, useContext } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import LoginPopup from '../LoginPopup/LoginPopup';
import { StoreContext } from '../../Context/StoreContext';
import { useNavigate } from 'react-router-dom';
const Navbar = () => {
  const [menu, setMenu] = useState(getInitialMenu());
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const [showLogin, setShowLogin] = useState(false);
  const { username } = useContext(StoreContext);
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    // Assuming navigate is from a navigation library
    navigate("/");
  };

  function getInitialMenu() {
    const path = location.pathname;
    if (path.includes("products")) {
      return "Products";
    } else if (path.includes("mobile-app")) {
      return "mobile-app";
    } else if (path.includes("contact-us")) {
      return "contact-us";
    } else {
      return "home";
    }
  }

  return (
    <div className='navbar'>
      <img src="../../../public/picture_ecommerce/Qd (1).png" alt="" className="logo" />
      <ul className='navbar-menu'>
        <li onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>
          <a href="/home">Home</a>
        </li>
        <li onClick={() => setMenu("Products")}  className={menu === "Products" ? "active" : ""}>
          <a href="/products">Products</a>
        </li>
        <li onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile number</li>
        <li onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>Contact us</li>
      </ul>
      <div className='navbar-rigth'>
        <img src={assets.search_icon} alt="" />
        <div className='navbar-search-icon'>
        <Link to={`/cart`}>
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className='dot'></div>
        </div>
        
          <button className='signbutton' onClick={() => navigate('/myOrders')}>Track My Orders</button>
       
      </div>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
    </div>
  );
};

export default Navbar;
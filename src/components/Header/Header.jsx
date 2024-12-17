import React from 'react'
import './Header.css'
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const Navigate = useNavigate();
  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Select, Order, Enjoy - QuickPick Now!</h2>
        <p>Discover the ease of shopping at QuickPick. We offer a simple and convenient way to find the products you need quickly and effortlessly. </p>
        
        <button onClick={()=>Navigate('/products')}>Shop now</button>
      </div>
    </div>
  )
}

export default Header

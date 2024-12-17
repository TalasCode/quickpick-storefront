import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import { useState } from 'react'
import LoginPopup from './components/LoginPopup/LoginPopup'
import Verify from './pages/Verify/Verify'
import Products from './pages/Products/Products'
import MyOrder from './pages/MyOrder/MyOrder'
import Cart from './pages/Cart/Cart'
import Login from './components/Login/Login'
const App = () => {

   const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
    <div className='app'>
         <Navbar setShowLogin={setShowLogin}  /> 
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/home' element={<Home/>} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
          <Route path='/verify' element={<Verify />} />
          <Route path='/myOrders' element={<MyOrder />} />
          <Route path = '/products' element={<Products/>} />
          {/* <Route path = '/Login' element={<LoginPopup/>} /> */}

        </Routes>
      </div>
       <Footer /> 
    </>
  )
}

export default App
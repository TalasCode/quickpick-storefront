import React, { useState, useEffect, useContext } from 'react';
import './Cart.css';
import axios from 'axios';
import { StoreContext } from '../../Context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [coupon, setCoupon] = useState('');
    const [discount, setDiscount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { username } = useContext(StoreContext);
    const [buttonAction, setButtonAction] = useState('Submit');
    const [appliedCoupon, setAppliedCoupon] = useState(StoreContext);
    const userId = localStorage.getItem("UserId");
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const url = "https://localhost:7274";
    useEffect(() => {
       const  token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in first.');
            navigate('/'); // Redirect to the login page
        }
    }, [navigate]); 

    useEffect(() => {
        const fetchCartItems = async () => {
            try {
                localStorage.setItem("couponId" ,0);
                localStorage.setItem("discount" ,0);
                const response1 = await axios.get(`${url}/api/User/getById/${userId}`, {headers: {
                    'Authorization': `Bearer ${token}`
                }});
                const response = await axios.get(`${url}/api/Cart/getById/${userId}`, {headers: {
                    'Authorization': `Bearer ${token}`
                }});
                setCartItems(response.data.$values);
                setLoading(false);
                const total = getTotalCartAmount();
                // console.log(getTotalCartAmount());
                // localStorage.setItem("total" , getTotalCartAmount());
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };

        fetchCartItems();
    }, [username]);

            const handleCouponSubmit = async () => {
                if (!coupon && buttonAction == 'Submit') {
                    alert('Please enter a coupon code');
                    return;
                }
            
                try {
                    if(buttonAction == 'Submit'){
                    const response = await axios.get(`${url}/api/coupon/getcoupon/${coupon}`, {headers: {
                        'Authorization': `Bearer ${token}`
                    }});
                    if (response.data && response.data.isActive) {
                        setDiscount(response.data.discountPercentage);
                        // Change the button text and behavior after coupon applied
                        setButtonAction('deleteCoupon');
                        localStorage.setItem("couponId" ,response.data.id);
                        localStorage.setItem("discount" ,response.data.discountPercentage);
                    } 
                }else {
                        setDiscount(0); // Reset discount if coupon is not valid
                        // Reset the button text and behavior
                        setButtonAction('Submit');
                        localStorage.setItem("discount" ,0);
                        setAppliedCoupon(0);
                    }
                } catch (error) {
                    console.error('Error verifying coupon:', error);
                }
            };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item of cartItems) {
            if (item.quantity > 0) {
              totalAmount += item.item.price * item.quantity;
            }
          }
          console.log(totalAmount);
          localStorage.setItem("total" , totalAmount);
        totalAmount = totalAmount - (totalAmount * (discount / 100));
        return totalAmount;
    };

    const removeFromCart = async (id) => {
        try {
            const response = await axios.delete(`https://localhost:7274/api/Cart/delete/${id}`, {headers: {
                'Authorization': `Bearer ${token}`
            }});
            
            // Check if the deletion was successful
            if (response.status === 200) {
                // Update the cartItems state to reflect the removal
                setCartItems(prevItems => prevItems.filter(item => item.id !== id));
            }
        } catch (error) {
            console.error("Error removing item from cart:", error);
        }
    };


    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className='cart'>
            <div className="cart-items">
            <div className="cart-items-title">
                <p>Items</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <br />
            <hr />
            
           <div className="cart-items">
    {cartItems && cartItems.map((item, index) => {
        if (item.quantity > 0) {
            console.log("Item : " , item);
            return (
               
                <div key={index}>
                    <div className='cart-items-title cart-items-item'>
                        <img src={item.item.picture} alt={item.item.name} />
                        <p>{item.item.name}</p>
                        <p>${item.item.price}</p>
                        <p>{item.quantity}</p>
                        <p>${item.item.price * item.quantity}</p>
                        <span onClick={() => removeFromCart(item.id)} className='delete-icon'><i className="fas fa-trash-alt"></i></span>
                    </div>
                    <hr />
                </div>
            );
        }
        return null; // To skip rendering if quantity is 0
    })}
</div>
            </div>
            <div className="cart-bottom">
                <div className="cart-total">
                    <h2>Cart Totals</h2>
                    <div>
                        {/* Subtotal */}
                        <div className="cart-total-details">
                            <p>Subtotal</p>
                            <p>${getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        {/* Delivery Fee */}
                        <div className="cart-total-details">
                            <p>Delivery Fee</p>
                            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
                        </div>
                        <hr />
                        {/* Total Amount */}
                        <div className="cart-total-details">
                            <b>Total</b>
                            <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
                        </div>
                    </div>
                    <button onClick={() => navigate(`/order`)}>PROCEED TO CHECKOUT</button>
                </div>
                <div className='promo-container'>
                    <p className='promocodep'>If you have a coupon code, Enter it here</p>
                    <div className='cart-promocode-input'>
                        <input type="text" placeholder='Promo Code' value={coupon} onChange={(e) => setCoupon(e.target.value)} />
                        <button onClick={handleCouponSubmit}>{buttonAction === 'Submit' ? 'Submit' : 'Delete Coupon'}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
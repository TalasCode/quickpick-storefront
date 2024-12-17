import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import './PlaceOrder.css';

const PlaceOrder = () => {
    
    const [token, setToken] = useState("");
    const [cartItems, setCartItems] = useState([]);
    const url = 'https://localhost:7274';
    
    const [data, setData] = useState({
        userId: localStorage.getItem("UserId"),
        orderStatus: "Pending",
        orderDate: new Date().toISOString(),
        couponId: localStorage.getItem("couponId") === "0" ? null : localStorage.getItem("couponId"),
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: "",
        amount: null
    });
    useEffect(() => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
          setToken(storedToken);
      }
  }, []);
    useEffect(() => {
        const fetchCartItems = async () => {
          const token1 = localStorage.getItem("token");
          if (!token1) {
            console.error("No token found. User may not be authenticated.");
            alert("You are not authorized. Please log in.");
            return; // Exit if token is missing
        }
          try {
            const response = await axios.get(`https://localhost:7274/api/Cart/getById/${data.userId}`, {
                headers: {
                    'Authorization': `Bearer ${token1}`
                }
            });
            setCartItems(response.data.$values);
        } catch (error) {
            console.error("Error fetching cart items:", error.response ? error.response.data : error.message);
            alert("An error occurred while fetching cart items. Please try again later.");
        }
        };

        fetchCartItems();
    }, [token]);

    

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        const totalFromStorage = localStorage.getItem("total");
        totalAmount = parseFloat(totalFromStorage) || 0;
        const discount  = localStorage.getItem("discount");
        if(discount)
        totalAmount = totalAmount - (totalAmount * (discount / 100));
        return totalAmount;
    };

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    };

    const placeOrder = async (event) => {
        event.preventDefault();

        try {
            data.amount = getTotalCartAmount() + 2;

            // Step 1: Create the order
            const response = await axios.post(`${url}/api/order/add`, data, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const orderId = response.data.id; // Get the order ID from the response
            console.log(cartItems);
            // Step 2: Add each item to the orderItems table
            for (const item of cartItems) {
                const orderItemData = {
                    orderId: orderId,
                    itemId: item.item.id, // Assuming item has a property 'item' with an 'id'
                    quantity: item.quantity
                };

                await axios.post(`${url}/api/orderItem/add`, orderItemData, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                // Step 3: Remove the item from the cart
                await axios.delete(`${url}/api/Cart/delete/${item.id}`, { // Assuming item has an 'id' property
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
            }

            // Redirect to myOrders page
            window.location.replace("/myOrders");
            localStorage.setItem('orderId', orderId);
        } catch (error) {
            console.error("Error placing order:", error);
            alert("An error occurred while placing the order.");
        }
    };

    const navigate = useNavigate();

    return (
        <form onSubmit={placeOrder} className='place-order'>
            <div className="place-order-left">
                <p className="title">Delivery Information</p>
                <div className="multi-fields">
                    <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name' />
                    <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name' />
                </div>
                <input className='emaill' required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' />
                <input className='streett' required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street' />
                <div className="multi-fields">
                    <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
                    <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' />
                </div>
                <div className="multi-fields">
                    <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code' />
                    <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' />
                </div>
                <input className='phonee' required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />
            </div>
            <div className="place-order-right">
                <div className="cart-total">
                    <h2>Cart Totals</h2>
                    <div>
                        <div className="cart-total-details">
                            <p>Subtotal</p>
                            <p>${getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <p>Delivery Fee</p>
                            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <b>Total</b>
                            <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
                        </div>
                    </div>
                    <button type='submit'>PROCEED TO PAYMENT</button>
                </div>
            </div>
        </form>
    );
}

export default PlaceOrder;
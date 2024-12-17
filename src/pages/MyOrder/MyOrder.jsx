import React, { useContext, useEffect, useState } from 'react';
import './MyOrder.css';
import { StoreContext } from '../../Context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { Navigate, useNavigate } from 'react-router-dom';
const MyOrder = () => {
    const [orderItems, setOrderItems] = useState([]);
    const orderId = localStorage.getItem("orderId");
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("UserId");
    const navigate = useNavigate();  
    const [couponCodes, setCouponCodes] = useState({});

    useEffect(() => {
        const fetchCouponCodes = async () => {
            const codes = {};
            for (const order of orderItems) {
                if (order.couponId) {
                    try {
                        const response = await axios.get(`https://localhost:7274/api/coupon/getcouponById/${order.couponId}`, {
                            headers: {
                                'Authorization': `Bearer ${token}`
                            }
                        });
                        codes[order.couponId] = response.data.code;
                    } catch (error) {
                        console.error("Error fetching coupon code:", error);
                        codes[order.couponId] = 'Error fetching coupon';
                    }
                } else {
                    codes[order.couponId] = 'No coupon available';
                }
            }
            setCouponCodes(codes);
        };

        fetchCouponCodes();
    }, [orderItems, token]); // Dependencies

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in first.');
            navigate('/'); // Redirect to the login page
        }
    }, [navigate]); 
    useEffect(() => {
        const fetchOrderItems = async () => {
            const token = localStorage.getItem('token');
            try {
                console.log(orderId);
                
                const response = await axios.get(`https://localhost:7274/api/Order/getOrderByUser/${userId}`, {headers: {
                    'Authorization': `Bearer ${token}`
                }});
                setOrderItems(response.data.$values);
                console.log(response.data);
            
                

            } catch (error) {
                console.error('Error fetching order items:', error);
            }
        };

        fetchOrderItems();
    }, [orderId]);

    return (
        <div className='my-orders'>
            <h2 className='myordersp'>My Orders</h2>
            <div className="container">
                {orderItems.map((order, index) => (
                    <div key={index} className='my-orders-order'>
                        <img src={assets.parcel_icon} alt="" />
                        <p>{order.firstName} {order.lastName}</p>
                        <p>{order.amount}.00$</p>
                        <p>
                        {couponCodes[order.couponId] ? `Coupon: ${couponCodes[order.couponId]}` : 'No coupon available'}
                    </p>
                        <p>{order.orderDate }</p>
                        <p><span>&#x25cf;</span> <b>{order.orderStatus}</b></p>
                        {/* <button>Track Order</button> */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyOrder;
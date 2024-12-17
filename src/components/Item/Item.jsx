import React, { useContext } from 'react';
import './Item.css';
import { assets } from '../../assets/assets';
import axios from 'axios';
import { StoreContext } from '../../Context/StoreContext';

const userId = localStorage.getItem("UserId");
const token = localStorage.getItem("token");

function updateCart(id, itemId, quantity) {
    const data = {
        userId: userId,
        itemId: itemId,
        quantity: quantity
    };

    axios.put(`https://localhost:7274/api/Cart/update/${id}`, data, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => {
        console.log(response.data);
    })
    .catch(error => {
        console.error("Error updating cart:", error);
    });
}

function Item({ id, name, price, description, image, stock }) {
    const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

    const addItemToCartAPI = async (itemId) => {
        if (stock <= 0) return; // Prevent adding to cart if stock is zero

        try {
            const response = await axios.get(`https://localhost:7274/api/Cart/getById/${userId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const cartItem = response.data.$values.find(item => item.itemId === id);

            if (cartItem) {
                const cartItemId = cartItem.id;
                updateCart(cartItemId, itemId, cartItem.quantity + 1);
            } else {
                const data = {
                    userId: userId,
                    itemId: itemId,
                    quantity: 1
                };

                const addResponse = await axios.post(`https://localhost:7274/api/Cart/add`, data, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                console.log(addResponse.data);
            }
        } catch (error) {
            console.error("Error fetching cart items:", error);
        }
    };

    return (
        <div className='item' style={{ position: 'relative' }}>
            <div className="item-img-container">
                <img className='item-image' src={image} alt="" />
                <img 
                    className='add' 
                    onClick={() => addItemToCartAPI(id)} 
                    src={assets.add_icon_green} 
                    alt="Add to cart" 
                    style={{ opacity: stock > 0 ? 1 : 0.5, cursor: stock > 0 ? 'pointer' : 'not-allowed' }} 
                />
                {stock <= 0 && <div className="out-of-stock-message">Out of Stock</div>}
            </div>
            <div className="item-info">
                <div className="item-name-rating">
                    <p className='namewe'>{name}</p>
                    <img className='ratingstars' src={assets.rating_starts} alt="" />
                </div>
                <p className="item-desc">{description}</p>
                <p className="item-price">${price}</p>
            </div>
        </div>
    );
}

export default Item;
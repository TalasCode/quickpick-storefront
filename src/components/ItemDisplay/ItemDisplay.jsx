import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import './ItemDisplay.css';
import { StoreContext } from '../../Context/StoreContext';
import Item from '../Item/Item';

const ItemDisplay = ({ category }) => {
    const [items_list, setItemsList] = useState([]);

    useEffect(() => {
        const fetchItemList = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get("https://localhost:7274/api/Item/getAll", {headers: {
                  'Authorization': `Bearer ${token}`
              }});
                setItemsList(response.data);
            } catch (error) {
                console.error("Error fetching items:", error);
                setItemsList([]);
            }
        };

        fetchItemList();
    }, []);

    if (!items_list || !items_list.$values) {
        return <div>Loading...</div>; // Display a loading message or spinner
    }

    console.log("hello items: ", items_list);

    return (
        <div className='food-display' id='food-display'>
            <div className="food-display-list">
                {items_list.$values.map((item, index) => {
                    if (category === "All" || category === item.category) {
                        return <Item key={index} id={item.id} name={item.name} description={item.description} price={item.price} image={item.picture} stock={item.stock}/>;
                    }
                    return null;
                })}
            </div>
        </div>
    );
};

export default ItemDisplay;
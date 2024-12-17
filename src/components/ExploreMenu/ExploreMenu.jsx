import React, { useEffect, useContext, useState } from 'react';
import axios from 'axios';
import { StoreContext } from '../../Context/StoreContext';
import './ExploreMenu.css';

const ExploreMenu = ({ setCategory }) => {
    const [ categories, setCategories ] = useState([]); // Ensure you get `setCategories` and `token`
    const url = "https://localhost:7274"; // Adjust your API URL as needed
   const token = localStorage.getItem("token");
   console.log("token : " , token);
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                console.log("Fetching categories...");
                const response = await axios.get(`${url}/api/Category/getAll`, {headers: {
                    'Authorization': `Bearer ${token}`
                }});
                console.log(response); // Log the full response object to inspect its structure
                setCategories(response.data); // Set the categories with the response data
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };

        fetchCategories();
    }, [setCategories, token]); // Dependencies for useEffect

    if (!categories || !categories.$values) {
        return <div>Loading...</div>; // Display a loading message or spinner
    }

    return (
        <div className='explore-menu' id='explore-menu'>
            <h1 className='h1e'>Explore our Categories</h1>
            <p className='explore-menu-text'>Uncover a World of Essential Lifestyle Offerings!</p>
            <div className="explore-menu-list">
                {categories.$values.map((category, index) => (
                    <div 
                        onClick={() => setCategory(prev => prev === category.name ? "All" : category.name)} 
                        key={index} 
                        className='explore-menu-list-item'
                    >
                        <img 
                            className={category.name === category.name ? "active" : ""} 
                            src={category.picture} 
                            alt={category.name} 
                        />
                        <p className='item_menu'>{category.name}</p>
                    </div>
                ))}
            </div>
            <hr />
        </div>
    );
};

export default ExploreMenu;
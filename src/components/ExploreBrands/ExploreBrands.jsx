import React, { useEffect, useContext, useState } from 'react';
import axios from 'axios';
import { StoreContext } from '../../Context/StoreContext';
import './ExploreBrands.css';

const ExploreBrands = ({ setBrand }) => {
    const [brands, setBrands] = useState([]);
    const token  = localStorage.getItem("token");
    const url = "https://localhost:7274"; // Adjust your API URL as needed

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const response = await axios.get(`${url}/api/Brand/getAll`,  {headers: {
                    'Authorization': `Bearer ${token}`
                }});
                setBrands(response.data); // Assuming response.data is the array of brands
                console.log(response.data); // Log the full response object to inspect its structure
            } catch (error) {
                console.error("Error fetching Brands:", error);
                // Handle the error appropriately, e.g., setBrands([]) or show an error message
            }
        };

        fetchBrands();
    }, [token]); // Fetch brands when the component mounts or token changes

    if (!brands || !brands.$values) {
        return <div>Loading...</div>; // Display a loading message or spinner
    }

    return (
        <div className='explore-menu' id='explore-menu'>
            <h1 className='h1e'>Explore our Brands</h1>
            <p className='explore-menu-text'>Discover a Multitude of Premier Brands Spanning Lifestyle Essentials!</p>
            <div className="explore-menu-list">
                {brands.$values.map((brand, index) => (
                    <div 
                        onClick={() => setBrand(prev => prev === brand.name ? "All" : brand.name)} 
                        key={index} 
                        className='explore-menu-list-item'
                    >
                        <img 
                            className={brand.name === brand.name ? "active" : ""} 
                            src={brand.picture} 
                            alt={brand.name} 
                        />
                        <p className='item_menu'>{brand.name}</p>
                    </div>
                ))}
            </div>
            <hr />
        </div>
    );
};

export default ExploreBrands;
import React, { useState, useContext, useEffect } from 'react';
import { StoreContext } from '../../Context/StoreContext';
import './Home.css';
import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import AppDownload from '../../components/AppDownload/AppDownload';
import ExploreBrands from '../../components/ExploreBrands/ExploreBrands';
import DisplayOffer from '../../components/DisplayOffer/DisplayOffer';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();  
    const { categories, Offers, Brands, setToken } = useContext(StoreContext);
    const [category, setCategory] = useState(null);
    const [Brand, setBrand] = useState(null);
    const [Offer, setOffer] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in first.');
            navigate('/'); // Redirect to the login page
        }
    }, [navigate]); 

    const logout = () => {
        localStorage.removeItem("token"); // Remove token from local storage
        setToken(""); // Clear the token in context
        navigate("/"); // Redirect to the login page
    };

    return (
        <div>
            <Header /> 
            <button onClick={logout} style={{ margin: '20px', padding: '10px 20px', borderRadius: '5px', backgroundColor: 'tomato', color: 'white', border: 'none', cursor: 'pointer' }}>
                Logout
            </button>
            <ExploreMenu category={category} setCategory={setCategory} categories={categories} />
            <ExploreBrands Brand={Brand} setBrand={setBrand} Brands={Brands} />
            <DisplayOffer offer={Offer} setOffer={setOffer} Offers={Offers} />
            <AppDownload />
        </div>
    );
};

export default Home;
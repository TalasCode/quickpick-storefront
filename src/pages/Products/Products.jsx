
import React, { useState, useEffect } from 'react';
import { StoreContext } from '../../Context/StoreContext';
import ItemDisplay from '../../components/ItemDisplay/ItemDisplay';
import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';
import AppDownload from '../../components/AppDownload/AppDownload';
import { useContext } from 'react';
import './Products.css'; 
import { useNavigate } from 'react-router-dom';
const Products = () => {
  const navigate = useNavigate();  
    const { categories } = useContext(StoreContext); // Accessing categories from the context

    const [category, setCategory] = useState(null);

    useEffect(() => {
      const token = localStorage.getItem('token');
      if (!token) {
          alert('Please log in first.');
          navigate('/'); // Redirect to the login page
      }
  }, [navigate]); 

  return (
    <div>
    
    <ItemDisplay category="All"/>
    <AppDownload /> 
</div>
  );
};

export default Products;

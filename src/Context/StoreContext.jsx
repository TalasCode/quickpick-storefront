import axios from "axios";
import { createContext, useEffect, useState } from "react";
export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

    
    const url = "https://localhost:7274"
    const [cartItems, setCartItems] = useState([])
    const [updated, setUpdated] = useState(false);
    const [token,setToken] = useState("")
    const [items_list,setItemsList] = useState([])
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [totalAmount, setTotalAmount] = useState(0);
    const [categories, setCategories] = useState([]);
    const [Brands, setBrands] = useState([]);
    const [coupon, setCoupon] = useState([]);
    const [discount, setDiscount] = useState('');
    const [order, setOrders] = useState([]);
    const [offer, setOffer] = useState([]);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [userId , setUserId] = useState('');
    const handleLogin = async (username, password) => {

        console.log('Logging in with username:', username);
        console.log('Logging in with password:', password);
        setUsername(username);
    
        try {
            const response = await axios.post('https://localhost:7274/api/Login/login', { username, password }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
    
            console.log(response);
            
            // Check if response and token are valid
            const token = response?.data?.token; // Use optional chaining to safely access token
            console.log(token);
    
            if (token) {
                localStorage.setItem('token', token);
                axios.defaults.headers.common["Authorization"] = token;
                const response = await axios.get(`${url}/api/User/getByUsername/${username}`, { headers: { token } });

                setUserId(response.data.id);
                localStorage.setItem('UserId',response.data.id);
                // Call necessary functions after successful login
                await fetchItemList();
                await fetchCategories();
                await loadCartData(username);
                await getTotalCartAmount();
                await setAppliedCoupon();
                await updateTotalAmount();
                await setUpdated();
                await fetchBrands();
                await fetchOffers();
    
                return { success: true }; // Return the response if login is successful
            } else {
                // If no token, clear the token in localStorage and return an error
                localStorage.setItem('token', null);
                return { success: false, message: 'Login failed: No token received.' };
            }
        } catch (error) {
            // Handle any errors during the request
            if (error.response && error.response.status === 401) {
                return { success: false, message: 'Invalid username or password. Please try again.' };
            } else {
                return { success: false, message: 'An error occurred while logging in. Please try again later.' };
            }
        }
    };

    // const addToCart = async (itemId) => {
    //     try {
    //         let updatedCartItems;
    
    //         if (!cartItems[itemId]) {
    //             updatedCartItems = { ...cartItems, [itemId]: 1 };
    //         } else {
    //             updatedCartItems = { ...cartItems, [itemId]: cartItems[itemId] + 1 };
    //         }
    
    //         //setCartItems(updatedCartItems);
    
    //         // Check if the item was successfully added to the cart before making the API call
    //         if (updatedCartItems[itemId]) {
    //             // Make the POST request to update the cart on the server
    //             await axios.post(url + "/api/Cart/add", {
    //                 itemId: itemId,
    //                 quantity: updatedCartItems[itemId]
    //             });
    //         }
    //     } catch (error) {
    //         // Handle any errors that occur during the process
    //         console.error("Error adding item to cart:", error);
    //     }
    // };

    
     const removeFromCart = async (itemId) => {
    //     setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
    //      if (token) {
    //         await axios.post(url+"/api/Cart/delete",{itemId})
    //      }
     }

    

    const fetchItemList = async () => {
        try {
            const response = await axios.get(url + "/api/Item/getAll",{headers:{token}});
           
            setItemsList(response.data);
           
        } catch (error) {
            console.error("Error fetching items:", error);
            setItemsList([]); // Set items_list to an empty array on error
        }
    }


    const loadCartData = async (username) => {
        if(token){
        console.log("loaddata called");
        let response,userId; // Define response outside the try block
        try {
           const response = await axios.get(`${url}/api/User/getByUsername/${username}`, { headers: { token } });

            setUserId(response.data.id);
            localStorage.setItem('UserId',response.data.id);
            setCartItems(response.data.carts);
            console.log(response.data.id);
        } catch (error) {
            console.error("Error loading Cart:", error);
        }
    }
    }
    // const fetchOrderById = async (userId) => {
    //     try {
    //         userId = 2;
    //         const response = await axios.get(`${url}/api/Order/getOrder/${userId}`);
    //         setOrders(response.data);
    //         console.log(response.data.$values);
    //     } catch (error) {
    //         console.error("Error fetching Order:", error);
    //         // Handle the error, e.g., setCategories([]) or show an error message
    //     }
    // }; 
   


    const fetchCategories = async () => {
        try {
            console.log("call categories");
            const response = await axios.get(url + "/api/Category/getAll", {headers: {token}});
            console.log(response); // Log the full response object to inspect its structure
            setCategories(response.data); // Set the categories with the response data
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };
    const fetchOffers = async () => {
        try {
            const response = await axios.get(url + "/api/Offer/getAll", {headers: {token}});
            setOffer(response.data);
            console.log(response.data.$values);
        } catch (error) {
            console.error("Error fetching Offers:", error);
            // Handle the error, e.g., setCategories([]) or show an error message
        }
    };
    // const addOrderToDatabase = async (orderData) => {
        
    //         orderData.userId = userId;
    //         orderData.couponId = coupon;
    //         orderData.orderStatus = "Pending"; // Set the initial order status
    //         orderData.orderDate = new Date().toISOString(); // Set the current date and time
    
    //         try {
    //             const response = await axios.post(`${url}/api/order/add`, orderData,{headers:{token}});
    
    //             if (response.data.success) {
    //                 console.log("Order added successfully");
    //                 // You can perform additional actions here upon successful addition of order
    //             } else {
    //                 console.error("Error adding order");
    //             }
    //         } catch (error) {
    //             console.error("Error adding order:", error);
    //         }
       
    // };
    const fetchBrands = async () => {
        try {
            const response = await axios.get(url + "/api/Brand/getAll", {headers: {token}});
            setBrands(response.data);
            console.log(response.data.$values);
        } catch (error) {
            console.error("Error fetching Brands:", error);
            // Handle the error, e.g., setCategories([]) or show an error message
        }
    };

    const updateTotalAmount = () => {
        const subtotal = getTotalCartAmount();
        const deliveryFee = subtotal === 0 ? 0 : 2;
        setTotalAmount(subtotal - discount + deliveryFee);
      };

    const verifyCoupon = async (couponCode) => {
        try {
            const response = await axios.get(`${url}/api/coupon/getcoupon/${couponCode}`, {headers: {token}});
            console.log( response.data.isActive);
            if (response.data && response.data.isActive) {
                setDiscount(response.data.discountPercentage);
                setCoupon(response.data);
                setAppliedCoupon(couponCode);
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.error('Error verifying coupon:', error);
            return false;
        }
    };
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        if (cartItems.$values) {
            
          for (const item of cartItems.$values) {
            if (item.quantity > 0) {
              // Check if the item quantity is greater than 0
              totalAmount += item.item.price * item.quantity;
              if(discount.length > 0) totalAmount = totalAmount*discount/100;
            }
          }
        }
        return totalAmount;
      };
    const updateCart = () => {
        setUpdated(prevState => !prevState); // Toggle the updated state to trigger re-renders
      };
    
      

      useEffect(() => {
        const loadData = async () => {
            try {
                if (token) {
                    await handleLogin(username, password);
                    await fetchItemList();
                    await fetchCategories();
                    await loadCartData();
                    await getTotalCartAmount();
                    await setAppliedCoupon();
                    await updateTotalAmount();
                    await setUpdated();
                    await fetchBrands();
                    await fetchOffers();
                    await addOrderToDatabase();
                }
            } catch (error) {
                console.error("Error loading data:", error);
            }
        };
    
        loadData();
    }, [token, username, password]);

    const contextValue = {
        setDiscount,
        discount,
        items_list,
        categories,
        cartItems,
        order,
        offer,
        setOffer,
        setToken,
        token,
        setUsername,
        setPassword,
        username,
        password,
        error,
        setError,
        setOrders,
        setCategories,
        setCartItems,
       // addToCart,
        setBrands,
        Brands,
        appliedCoupon,
        setAppliedCoupon,
        totalAmount,
        coupon,
        setTotalAmount,
        getTotalCartAmount,
        url,
        setItemsList,
        handleLogin,
    };


    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;
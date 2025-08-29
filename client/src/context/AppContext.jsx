import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios';
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Set Axios base URL from environment variable
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL; // e.g., http://localhost:3000

export const appcontext = createContext();

export const AppProvider = ({ children }) => {
    const navigate = useNavigate();
    const currency = import.meta.env.VITE_CURRENCY;

    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [isowner, setowner] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [pickupdate, setpickupdate] = useState(' ');
    const [returndate, setreturndate] = useState(' ');
    const [cars, setcars] = useState([]);

    // Fetch user data if logged in
    const fetchuser = async () => {
        try {
            const { data } = await axios.get('/api/user/data');
            if (data.success) {
                setUser(data.user);
                setowner(data.user.role === 'owner');
            } else {
                navigate('/');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // Fetch all cars
    const fetchCars = async () => {
        try {
            const { data } = await axios.get('/api/user/cars');
            data.success ? setcars(data.cars) : toast.error(data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setowner(false);
        axios.defaults.headers.common['Authorization'] = '';
        toast.success('You have been logged out');
    };

    // On app load, get token and fetch data
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setToken(token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            fetchuser();
            fetchCars();
        }
    }, []);

    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isowner,
        setowner,
        fetchuser,
        showLogin,
        setShowLogin,
        logout,
        fetchCars,
        cars,
        setcars,
        pickupdate,
        setpickupdate,
        returndate,
        setreturndate
    };

    return (
        <appcontext.Provider value={value}>
            {children}
        </appcontext.Provider>
    );
};

export const useAppContext = () => useContext(appcontext);

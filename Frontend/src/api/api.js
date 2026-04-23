
import axios from "axios";

// Backend ke URLs (Aapke server ke mutabiq)
const BASE_URL = 'http://localhost:5000/api/products';
const AUTH_URL = 'http://localhost:5000/api/auth';

/**
 * 1. Security Header Generator
 * Ye function localStorage se token uthayega aur headers mein set karega.
 */
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    };
};


// AUTHENTICATION APIs (Login / Register)


export const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${AUTH_URL}/register`, userData);
        return response.data;
    } catch (error) {
        console.error("Register Error:", error.response?.data || error.message);
        throw error;
    }
};

export const loginUser = async (userData) => {
    try {
        const response = await axios.post(`${AUTH_URL}/login`, userData);
        return response.data;
    } catch (error) {
        console.error("Login Error:", error.response?.data || error.message);
        throw error;
    }
};

// PRODUCT APIs (CRUD Operations)


// 1. Get All Products (Open for Everyone)
export const getProducts = async (searchTerm = "") => {
    try {
        const url = searchTerm ? `${BASE_URL}?search=${searchTerm}` : BASE_URL;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
    }
};

// 2. Create Product (Protected)
export const createProduct = async (productData) => {
    try {
        const response = await axios.post(BASE_URL, productData, getAuthHeaders());
        return response.data;
    } catch (error) {
        console.error("Error creating product:", error.response?.data || error.message);
        throw error;
    }
};

// 3. Update Product (Protected)
export const updateProduct = async (id, updatedData) => {
    try {
        const response = await axios.put(`${BASE_URL}/${id}`, updatedData, getAuthHeaders());
        return response.data;
    } catch (error) {
        console.error("Error updating product:", error.response?.data || error.message);
        throw error;
    }
};

// 4. Delete Product (Protected)
export const deleteProduct = async (id) => {
    try {
        const response = await axios.delete(`${BASE_URL}/${id}`, getAuthHeaders());
        return response.data;
    } catch (error) {
        console.error("Error deleting product:", error.response?.data || error.message);
        throw error;
    }
};
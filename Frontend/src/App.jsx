
import React, { useEffect, useState } from 'react';


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';


import Navbar from './Components/Navbar';

import ProductModal from './Components/ProductModal';


import Login from './Pages/Login';

import Register from './Pages/Register';


import { getProducts, createProduct, updateProduct, deleteProduct } from './api/api';

import { Trash2, Edit3, Plus } from 'lucide-react';

function App() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check karna ke user login hai ya nahi (Token maujood hai ya nahi)
  const isAuthenticated = !!localStorage.getItem('token');

  const loadData = async (search = "") => {
    setLoading(true);
    try {
      const data = await getProducts(search);
      setProducts(data);
    } catch (err) {
      console.error("Backend error:", err);
    }
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleAddOrEdit = async (formData) => {
    try {
      if (selectedProduct) {
        await updateProduct(selectedProduct._id, formData);
      } else {
        await createProduct(formData);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      alert("Operation fail! Shayad aap login nahi hain.");
    }
  };

  const confirmDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await deleteProduct(id);
        loadData();
      } catch (err) {
        alert("Delete fail! Login lazmi hai.");
      }
    }
  };

  // --- HOME PAGE COMPONENT ---
  const HomePage = () => (
    <div className="bg-gray-100 min-h-screen pb-20 font-sans">
      <Navbar onSearch={(val) => loadData(val)} />
      <main className="max-w-[1500px] mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            {products.length > 0 ? 'Results' : 'No Products Found'}
          </h1>
          {/* Add button sirf tab dikhayen jab user login ho */}
          {isAuthenticated && (
            <button
              onClick={() => { setSelectedProduct(null); setIsModalOpen(true); }}
              className="bg-[#232f3e] text-white px-6 py-2.5 rounded-lg flex items-center gap-2 hover:bg-black transition shadow-md"
            >
              <Plus size={20} /> <span className="font-bold">Add Product</span>
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((item) => (
              <div key={item._id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-xl transition flex flex-col group overflow-hidden">
                <div className="h-64 w-full p-4 flex justify-center items-center bg-white relative">
                  <img
                    src={item.image || 'https://via.placeholder.com/300'}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-4 flex flex-grow border-t border-gray-100">
                  <h2 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2 h-10 hover:text-orange-600 cursor-pointer">
                    {item.title}
                  </h2>
                  <div className="flex items-center gap-1 mb-2">
                    <p className="text-2xl font-bold text-gray-900 leading-none">
                      <span className="text-sm font-normal align-top mr-0.5">$</span>{item.price}
                    </p>
                  </div>
                  <p className="text-gray-500 text-xs line-clamp-2 mb-4 h-8 italic">
                    {item.description || 'No description available.'}
                  </p>

                  {/* Edit/Delete buttons sirf tab dikhayen jab user login ho */}
                  {isAuthenticated && (
                    <div className="mt-auto flex gap-2">
                      <button
                        onClick={() => { setSelectedProduct(item); setIsModalOpen(true); }}
                        className="flex-1 bg-white border border-gray-300 text-xs py-2 rounded-md hover:bg-gray-50 transition font-medium flex items-center justify-center gap-1"
                      >
                        <Edit3 size={14} /> Edit
                      </button>
                      <button
                        onClick={() => confirmDelete(item._id)}
                        className="px-3 border border-red-200 text-red-500 rounded-md hover:bg-red-50 transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddOrEdit}
        initialData={selectedProduct}
      />
    </div>
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Agar koi ghalat URL likhay toh Home par bhej do */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
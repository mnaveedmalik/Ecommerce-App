import React, { useState, useEffect } from 'react';
import { X, Image as ImageIcon, Tag, DollarSign, FileText } from 'lucide-react';

const ProductModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    // Local state jo form ke data ko control karega
    const [formData, setFormData] = useState({
        title: '', price: '', description: '', category: '', image: ''
    });

    // Jab Edit par click ho toh purana data form mein bhar jaye
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({ title: '', price: '', description: '', category: '', image: '' });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[100] p-4">
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Modal Header */}
                <div className="flex justify-between items-center p-6 border-b bg-gray-50">
                    <h2 className="text-xl font-bold text-gray-800">
                        {initialData ? 'Update Product Details' : 'List New Product'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 p-1.5 rounded-full transition">
                        <X size={24} />
                    </button>
                </div>

                {/* Form Section */}
                <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="p-6 space-y-5">

                    {/* Title Input */}
                    <div className="relative">
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Product Title</label>
                        <input
                            type="text"
                            className="w-full border-2 border-gray-100 p-3 pl-10 rounded-xl focus:border-orange-400 outline-none transition"
                            placeholder="e.g. iPhone 15 Pro Max"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                        <Tag className="absolute left-3 bottom-3.5 text-gray-400" size={18} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Price Input */}
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Price ($)</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    className="w-full border-2 border-gray-100 p-3 pl-10 rounded-xl focus:border-orange-400 outline-none transition"
                                    placeholder="0.00"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    required
                                />
                                <DollarSign className="absolute left-3 bottom-3.5 text-gray-400" size={18} />
                            </div>
                        </div>

                        {/* Category Input */}
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Category</label>
                            <input
                                type="text"
                                className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-orange-400 outline-none transition"
                                placeholder="Electronics"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Image URL Input */}
                    <div className="relative">
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Product Image URL</label>
                        <input
                            type="text"
                            className="w-full border-2 border-gray-100 p-3 pl-10 rounded-xl focus:border-orange-400 outline-none transition"
                            placeholder="https://images.unsplash.com/..."
                            value={formData.image}
                            onChange={e => setFormData({ ...formData, image: e.target.value })}
                        />
                        <ImageIcon className="absolute left-3 bottom-3.5 text-gray-400" size={18} />
                    </div>

                    {/* Description Input */}
                    <div className="relative">
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Detailed Description</label>
                        <textarea
                            className="w-full border-2 border-gray-100 p-3 pl-10 rounded-xl focus:border-orange-400 outline-none transition h-28 resize-none"
                            placeholder="Tell us about the product..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                        <FileText className="absolute left-3 top-9 text-gray-400" size={18} />
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="w-full bg-[#febd69] hover:bg-[#f3a847] text-black font-bold py-4 rounded-xl transition-all shadow-lg active:scale-[0.98]">
                        {initialData ? 'Update Information' : 'Confirm & Add Product'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProductModal;
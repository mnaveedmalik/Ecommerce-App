// import React from 'react';
import React from 'react';
// import { Search, ShoppingCart, Menu, MapPin } from 'lucide-react';
import { Search, ShoppingCart, Menu, MapPin } from 'lucide-react';

const Navbar = ({ onSearch }) => {
    return (
        <header className="sticky top-0 z-50 shadow-md">
            {/* Main Navy Bar */}
            <div className="bg-[#131921] text-white p-2 flex items-center gap-4">

                {/* Logo */}
                <div className="border border-transparent hover:border-white p-1 cursor-pointer">
                    <h1 className="text-2xl font-bold italic tracking-tighter">
                        amazon<span className="text-[#febd69]">.pk</span>
                    </h1>
                </div>

                {/* Delivery (Professional Detail) */}
                <div className="hidden md:flex items-center border border-transparent hover:border-white p-1 cursor-pointer">
                    <MapPin size={18} className="mt-2" />
                    <div className="text-xs ml-1">
                        <p className="text-gray-400">Deliver to Naveed</p>
                        <p className="font-bold">Islamabad 44000</p>
                    </div>
                </div>

                {/* Search Bar - Global Functionality */}
                <div className="flex flex-grow h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#f3a847]">
                    <select className="bg-gray-100 text-black text-xs px-2 border-r outline-none cursor-pointer">
                        <option>All</option>
                    </select>
                    <input
                        type="text"
                        onChange={(e) => onSearch(e.target.value)}
                        placeholder="Search products by name..."
                        className="flex-grow px-3 text-black outline-none text-sm"
                    />
                    <button className="bg-[#febd69] hover:bg-[#f3a847] px-5 flex items-center transition">
                        <Search className="text-black" size={22} />
                    </button>
                </div>

                {/* Account & Cart */}
                <div className="flex items-center gap-4 px-2">
                    <div className="hidden lg:block border border-transparent hover:border-white p-1 cursor-pointer">
                        <p className="text-xs">Hello, Sign in</p>
                        <p className="font-bold text-sm">Account & Lists</p>
                    </div>
                    <div className="flex items-center border border-transparent hover:border-white p-1 cursor-pointer">
                        <div className="relative">
                            <ShoppingCart size={32} />
                            <span className="absolute -top-1 -right-1 bg-[#131921] text-[#f3a847] rounded-full px-1 text-xs font-bold">0</span>
                        </div>
                        <span className="font-bold mt-3 ml-1 hidden sm:block">Cart</span>
                    </div>
                </div>
            </div>

            {/* Bottom Navy Bar (Sub-menu) */}
            <div className="bg-[#232f3e] text-white py-1.5 px-4 flex items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1 cursor-pointer hover:border-white border border-transparent p-1">
                    <Menu size={20} /> <span className="font-bold">All</span>
                </div>
                <span className="cursor-pointer hover:border-white border border-transparent p-1">Today's Deals</span>
                <span className="cursor-pointer hover:border-white border border-transparent p-1">Customer Service</span>
                <span className="cursor-pointer hover:border-white border border-transparent p-1">Registry</span>
            </div>
        </header>
    );
};

export default Navbar;
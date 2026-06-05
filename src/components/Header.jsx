import React from "react";
import { CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

function Header() {

    const links = [
        {
            name: "Home",
            path: "/"
        },
        {
            name: "Store",
            path: "/store"
        },
        {
            name: "Categories",
            path: "/categories"
        }
        
    ]

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div>
                    <h1 className="text-3xl font-bold text-indigo-600">
                        ShopKart
                    </h1>
                </div>



                {/* Nav Links */}
                <nav className="hidden md:block">
                    <ul className="flex gap-6 font-medium">
                        {
                            links.map((data, index) => {
                                return (
                                    <li key={index} >
                                        <Link to={data.path} className="hover:text-indigo-600">
                                            {data.name}
                                        </Link>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </nav>
                {/* Search Bar */}
                <div className="hidden md:flex w-1/3">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none"
                    />
                    <button className="bg-indigo-600 text-white px-5 rounded-r-lg hover:bg-indigo-700">
                        Search
                    </button>
                </div>


                {/* Actions */}
                <div className="flex items-center gap-4 ">
                    <button className="relative text-2xl mr-5">
                        <CiShoppingCart />
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                            2
                        </span>
                    </button>

                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                        Login
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
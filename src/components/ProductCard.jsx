import React from 'react'
import { Link } from "react-router-dom";

export default function Store({ image, title, price, id, category }) {
    return (
        <div className="bg-white rounded-xl shadow hover:shadow-xl overflow-hidden">
            <Link to={`/daynamic-page/${id}`}>
                <img
                    src={image}
                    className="w-full h-72 object-cover"
                    alt={title}
                />
            </Link>

            <div className="p-4">
                <p className="text-sm text-gray-500 mb-1">
                    {category}
                </p>

                <h3 className="text-lg font-semibold">
                    {title}
                </h3>

                <p className="text-indigo-600 font-bold text-xl mt-2">
                    ₹{price}
                </p>

                <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                    Add To Cart
                </button>
            </div>
        </div>
    )
}
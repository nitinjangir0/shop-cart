import React from "react";

function ProductCardSkeleton() {
    return (
        <div className="bg-white rounded-xl shadow overflow-hidden animate-pulse">

            {/* IMAGE SKELETON */}
            <div className="w-full h-72 bg-indigo-100"></div>

            {/* CONTENT */}
            <div className="p-4">

                {/* CATEGORY */}
                <div className="h-4 bg-indigo-100 rounded w-1/4 mb-2"></div>

                {/* TITLE */}
                <div className="h-5 bg-indigo-100 rounded w-3/4"></div>

                {/* PRICE */}
                <div className="h-6 bg-indigo-200 rounded w-1/3 mt-3"></div>

                {/* BUTTON */}
                <div className="mt-4 h-10 w-full bg-indigo-600 rounded-lg"></div>

            </div>
        </div>
    );
}

export default ProductCardSkeleton;
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function ProductDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true)


  useEffect(() => {

    function getAllproduct() {
      setLoading(true)
      axios.get(`https://dummyjson.com/products/${id}`).then(
        (Response) => {
          setProducts(Response.data)
        }
      ).catch(
        (error) => {
          setProduct({})
        }
      ).finally(
        () => {
          setLoading(false)
        }
      )
    }

    getAllproduct()
  },
    [id]
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 p-8">

          {/* Product Image */}
          <div className="bg-slate-100 rounded-2xl p-8 flex items-center justify-center">
            <img
              src={products.thumbnail}
              alt={products.title}
              className="w-full max-w-md rounded-2xl object-cover"
            />
          </div>

          {/* Product Content */}
          <div className="flex flex-col justify-center">

            {/* Brand + Category */}
            <div className="flex items-center gap-3">
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-widest">
                {products.brand}
              </span>

              <span className="text-xs bg-slate-100 px-3 py-1 rounded-full text-slate-600">
                {products.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-slate-900 mt-3">
              {products.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-400 text-xl">
                {"★".repeat(Math.round(products.rating))}
              </span>

              <span className="text-slate-500">
                {products.rating} Rating
              </span>

              <span className="text-slate-400 text-sm">
                ({products.reviews?.length || 0} reviews)
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-600 mt-6 leading-relaxed">
              {products.description}
            </p>

            {/* Price Section */}
            <div className="mt-8 flex items-end gap-4">
              <h2 className="text-4xl font-bold text-indigo-600">
                ₹{products.price}
              </h2>

              <span className="text-green-600 font-medium">
                {products.availabilityStatus}
              </span>
            </div>

            {/* Discount */}
            <p className="text-sm text-green-500 mt-1">
              {products.discountPercentage}% OFF
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all">
                Add to Cart
              </button>

              <button className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3 rounded-xl font-semibold transition-all">
                Buy Now
              </button>
            </div>

            {/* Feature Boxes */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              <div className="bg-slate-100 rounded-xl p-4 text-center">
                <p className="text-indigo-600 font-bold">Free</p>
                <p className="text-sm text-slate-500">Shipping</p>
              </div>

              <div className="bg-slate-100 rounded-xl p-4 text-center">
                <p className="text-indigo-600 font-bold">7 Days</p>
                <p className="text-sm text-slate-500">Return</p>
              </div>

              <div className="bg-slate-100 rounded-xl p-4 text-center">
                <p className="text-indigo-600 font-bold">Secure</p>
                <p className="text-sm text-slate-500">Payment</p>
              </div>
            </div>

          </div>
        </div>

        {/* ===================== */}
        {/* 🔽 EXTRA DETAILS SECTION */}
        {/* ===================== */}
        <div className="border-t p-8 grid md:grid-cols-2 gap-8">

          {/* Product Info */}
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Product Details
            </h2>

            <div className="space-y-2 text-slate-600 text-sm">
              <p><span className="font-semibold">SKU:</span> {products.sku}</p>
              <p><span className="font-semibold">Weight:</span> {products.weight}g</p>
              <p>
                <span className="font-semibold">Warranty:</span>{" "}
                {products.warrantyInformation}
              </p>
              <p>
                <span className="font-semibold">Shipping:</span>{" "}
                {products.shippingInformation}
              </p>
              <p>
                <span className="font-semibold">Return Policy:</span>{" "}
                {products.returnPolicy}
              </p>
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Customer Reviews
            </h2>

            <div className="space-y-4">
              {products.reviews?.map((r, i) => (
                <div key={i} className="bg-slate-50 p-4 rounded-xl">
                  <div className="flex justify-between">
                    <p className="font-semibold text-slate-800">
                      {r.reviewerName}
                    </p>

                    <span className="text-yellow-400">
                      {"★".repeat(r.rating)}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 mt-1">
                    {r.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
import React, { useEffect, useState } from "react";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { Link, useParams } from "react-router-dom";



function Products() {
    const { slug } = useParams();
    console.log(slug)
    const [Product, setproduct] = useState([]);
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([])


    useEffect(
        () => {

            let Api = "https://dummyjson.com/products"

            if (slug != null) {
                Api = `https://dummyjson.com/products/category/${slug}`;
            }
            function getAllproduct() {
                setLoading(true)
                axios.get(Api).then(
                    (Response) => {
                        setproduct(Response.data.products)
                    }
                ).catch(
                    (error) => {
                        setproduct([])
                    }
                ).finally(
                    () => {
                        setLoading(false)
                    }
                )
            }

            getAllproduct()
        },
        [slug]
    )

    useEffect(
        () => {
            axios.get("https://dummyjson.com/products/categories").then(
                (respo) => {
                    setCategories(respo.data)
                },
            ).catch(
                (error) => {
                    setCategories([])
                }
            )
        },
        []
    )



    return (
        <div className="bg-gray-50 min-h-screen">

            {/* HEADER */}
            <div className="bg-indigo-600 text-white py-10 text-center">
                <h1 className="text-4xl font-bold">Products</h1>
                <p className="text-indigo-100 mt-2">
                    Explore latest fashion collection
                </p>
            </div>

            {/* MAIN CONTAINER */}
            <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8">

                {/* LEFT SIDEBAR */}
                <div className="w-64 hidden md:block ">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 ">
                        Categories
                    </h2>

                    <div className="space-y-3">
                        <Link to="/store">
                            <div className={`w-full text-left px-4 py-2 my-4 rounded-lg bg-white border hover:border-indigo-600 ${slug == null ? "border-indigo-300 text-indigo-700" : ""}`}>
                                All
                            </div>
                        </Link >

                        {
                            categories.map((list) => {
                                return (
                                    <Link to={`/store/${list.slug}`}>
                                        <div className={`w-full text-left px-4 py-2 my-4 rounded-lg bg-white border hover:border-indigo-600 ${slug == list.slug ? "border-indigo-300 text-indigo-700 " : ""}`}>
                                            {list.name}
                                        </div>
                                    </Link >
                                )
                            })
                        }

                    </div>
                </div>

                {/* PRODUCTS GRID */}
                <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-3 gap-6  content-start ">

                    {/* CARD 1 */}
                    {

                        loading ? [1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (<ProductCardSkeleton />)) :

                            Product.map((data) => {
                                return (

                                    <ProductCard title={data.title} image={data.thumbnail} price={data.price} key={data.id} id={data.id} category={data.category} />

                                )
                            })

                    }

                </div>
            </div>
        </div>
    );
}

export default Products;
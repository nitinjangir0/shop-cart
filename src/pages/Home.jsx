import { Link } from "react-router-dom";
import ProductCardSkeleton from "../components/ProductCardSkeleton";

function Home() {
    const products = [
        {
            id: 1,
            name: "Elegant Dress",
            price: "₹1,499",
            image:
                "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
        },
        {
            id: 2,
            name: "Men's Jacket",
            price: "₹2,299",
            image:
                "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
        },
        {
            id: 3,
            name: "Classic Sneakers",
            price: "₹1,999",
            image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        },
        {
            id: 4,
            name: "Leather Handbag",
            price: "₹1,799",
            image:
                "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        },
    ];

    return (
        <main className="bg-gray-50">

            {/* HERO SECTION */}
            <section className="relative h-[85vh]">
                <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600"
                    alt="Fashion Banner"
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/50 flex items-center">
                    <div className="max-w-7xl mx-auto px-6 text-white">
                        <p className="text-indigo-300 uppercase tracking-widest">
                            New Collection 2026
                        </p>

                        <h1 className="text-5xl md:text-7xl font-bold max-w-3xl mt-4">
                            Elevate Your Fashion Style
                        </h1>

                        <p className="mt-6 text-lg text-gray-200 max-w-xl">
                            Discover premium fashion, trendy outfits, and stylish accessories
                            for your daily lifestyle.
                        </p>

                        <button className="mt-8 bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-lg font-semibold transition">
                            Shop Now
                        </button>
                    </div>
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-4xl font-bold text-center text-indigo-600 mb-10">
                    Shop By Category
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {["Women", "Men", "Shoes", "Accessories"].map((item) => (
                       <Link to> <div
                            key={item}
                            className="bg-white p-8 rounded-xl shadow hover:shadow-xl hover:border-indigo-600 border border-transparent transition cursor-pointer text-center"
                        >
                            <h3 className="text-xl font-semibold text-gray-800">
                                {item}
                            </h3>
                        </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* PRODUCTS */}
            <section className="max-w-7xl mx-auto px-6 pb-20">
                <h2 className="text-4xl font-bold text-center text-indigo-600 mb-10">
                    Trending Products
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-80 object-cover hover:scale-110 transition duration-600"
                                />
                            </div>

                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {product.name}
                                </h3>

                                <p className="text-indigo-600 font-bold text-xl mt-2">
                                    {product.price}
                                </p>

                                <button className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition">
                                    Add To Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>



            {/* OFFER BANNER */}
            <section className="bg-indigo-600 text-white py-20 text-center">
                <h2 className="text-5xl font-bold">
                    Flat 50% OFF Sale
                </h2>

                <p className="mt-4 text-lg">
                    Limited time offer on premium fashion collection.
                </p>

                <button className="mt-8 bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                    Explore Deals
                </button>
            </section>

        </main>
    );
}

export default Home;
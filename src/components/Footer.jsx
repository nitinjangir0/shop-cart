import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { IoLogoAmazon } from "react-icons/io5";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            ShopKart
          </h2>
          <p>
            Your one-stop destination for fashion,
            electronics, and more.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">
            Shop
          </h3>
          <ul className="space-y-2">
            <li><a href="#">Men</a></li>
            <li><a href="#">Women</a></li>
            <li><a href="#">Electronics</a></li>
            <li><a href="#">Accessories</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">
            Customer Service
          </h3>
          <ul className="space-y-2">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Track Order</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">
            Follow Us
          </h3>
          <div className="flex gap-4 text-2xl">
            <span> <FaInstagram /> </span>
            <span> <FaFacebook /> </span>
            <span> <FaTwitter /> </span>
            <span> <IoLogoAmazon /> </span>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 py-4 text-center">
        <p>© 2026 ShopKart. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
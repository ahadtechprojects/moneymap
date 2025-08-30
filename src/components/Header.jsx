import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow fixed w-full top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">FintechCo</div>
        <nav className="hidden md:flex space-x-6">
          <Link to="/about" className="text-gray-600 hover:text-primary">About</Link>
          <Link to="/products" className="text-gray-600 hover:text-primary">Products</Link>
          <Link to="/pricing" className="text-gray-600 hover:text-primary">Pricing</Link>
          <Link to="/resources" className="text-gray-600 hover:text-primary">Resources</Link>
          <Link to="/contact" className="text-gray-600 hover:text-primary">Contact</Link>
        </nav>
        <div className="space-x-4">
          <Link to="/auth?redirect=/dashboard" className="text-primary border border-primary px-4 py-2 rounded hover:bg-primary hover:text-white">
            Login
          </Link>
          <Link to="/auth?redirect=/dashboard" className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700">
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
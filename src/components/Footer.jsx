import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between">
        <div>
          <p>&copy; 2025 FintechCo. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <a href="/privacy" className="hover:text-accent">Privacy Policy</a>
          <a href="/terms" className="hover:text-accent">Terms of Service</a>
          <a href="/sitemap" className="hover:text-accent">Sitemap</a>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-accent">Twitter</a>
          <a href="#" className="hover:text-accent">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React from 'react';
import { Page } from '../App.tsx';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-gray-900/50 mt-12 border-t border-gray-700">
      <div className="container mx-auto px-4 py-6 text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <button onClick={() => setCurrentPage('home')} className="hover:text-purple-400 transition-colors duration-300">Home</button>
          <button onClick={() => setCurrentPage('privacy')} className="hover:text-purple-400 transition-colors duration-300">Privacy Policy</button>
          <button onClick={() => setCurrentPage('terms')} className="hover:text-purple-400 transition-colors duration-300">Terms of Service</button>
          <button onClick={() => setCurrentPage('contact')} className="hover:text-purple-400 transition-colors duration-300">Contact</button>
        </div>
        <p>&copy; {new Date().getFullYear()} Universal Cal Ai. All rights reserved.</p>
        <p className="text-sm mt-1">Any calculator, anywhere, anytime.</p>
      </div>
    </footer>
  );
};

export default Footer;
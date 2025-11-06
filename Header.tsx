
import React from 'react';
import { Page } from '../App.tsx';

interface HeaderProps {
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ setCurrentPage }) => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-purple-500/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 14h.01M12 17h.01M15 17h.01M9 10h.01M12 10h.01M15 10h.01M3 4a1 1 0 011-1h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"></path></svg>
          <h1 className="text-xl font-bold text-white tracking-wider">Universal Cal <span className="text-purple-400">Ai</span></h1>
        </div>
        <nav className="hidden md:flex space-x-6">
          <button onClick={() => setCurrentPage('home')} className="text-gray-300 hover:text-purple-400 transition-colors duration-300">Home</button>
          <button onClick={() => setCurrentPage('privacy')} className="text-gray-300 hover:text-purple-400 transition-colors duration-300">Privacy Policy</button>
          <button onClick={() => setCurrentPage('terms')} className="text-gray-300 hover:text-purple-400 transition-colors duration-300">Terms of Service</button>
          <button onClick={() => setCurrentPage('contact')} className="text-gray-300 hover:text-purple-400 transition-colors duration-300">Contact</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
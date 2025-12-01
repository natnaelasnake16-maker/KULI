
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, PlusCircle, Bell, User, MessageCircle, Menu, X, Home, LogIn } from 'lucide-react';
import { MOCK_USERS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const currentUser = MOCK_USERS['current_user'];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-kuli-navy rounded-lg flex items-center justify-center">
                <span className="text-kuli-lemon font-bold text-xl">K</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-kuli-navy">KULI</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search trips..."
                className="w-64 pl-10 pr-4 py-2 rounded-full bg-gray-100 border-none focus:ring-2 focus:ring-kuli-navy/20 focus:bg-white transition-all text-sm"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>

            <Link
              to="/create"
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${
                isActive('/create')
                  ? 'bg-kuli-navy text-white'
                  : 'bg-kuli-lemon text-kuli-navy hover:bg-yellow-300'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Trip</span>
            </Link>

            <button className="text-gray-500 hover:text-kuli-navy relative p-2 rounded-full hover:bg-gray-100">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <Link 
              to="/messages"
              className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${isActive('/messages') ? 'text-kuli-navy bg-gray-100' : 'text-gray-500 hover:text-kuli-navy'}`}
            >
              <MessageCircle className="w-6 h-6" />
            </Link>

            {currentUser ? (
               <Link to={`/profile/${currentUser.id}`} className="flex items-center gap-2 pl-2">
                 <img
                   src={currentUser.avatarUrl}
                   alt="Profile"
                   className="w-8 h-8 rounded-full border border-gray-200"
                 />
               </Link>
            ) : (
               <Link to="/login" className="text-sm font-bold text-kuli-navy hover:text-kuli-blue flex items-center gap-1">
                 <User className="w-5 h-5"/> Sign In
               </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
             <Link
              to="/create"
              className="p-2 text-kuli-navy"
            >
              <PlusCircle className="w-6 h-6" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full z-50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center gap-3">
                 <Home className="w-5 h-5"/> Home
              </div>
            </Link>
            <Link
              to="/create"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
               <div className="flex items-center gap-3">
                 <PlusCircle className="w-5 h-5"/> Post a Trip
              </div>
            </Link>
             <Link
              to="/messages"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
               <div className="flex items-center gap-3">
                 <MessageCircle className="w-5 h-5"/> Messages
              </div>
            </Link>
            {currentUser ? (
              <Link
                to={`/profile/${currentUser.id}`}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                 <div className="flex items-center gap-3">
                   <User className="w-5 h-5"/> Profile
                </div>
              </Link>
            ) : (
              <Link
                to="/login"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                 <div className="flex items-center gap-3">
                   <LogIn className="w-5 h-5"/> Sign In
                </div>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12 pb-8 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link to="/how-it-works" className="text-base text-gray-500 hover:text-gray-900">How it works</Link></li>
              <li><Link to="/trust-and-safety" className="text-base text-gray-500 hover:text-gray-900">Trust & Safety</Link></li>
              <li><Link to="/insurance" className="text-base text-gray-500 hover:text-gray-900">Insurance</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Support</h3>
             <ul className="space-y-3">
              <li><Link to="/help" className="text-base text-gray-500 hover:text-gray-900">Help Center</Link></li>
              <li><Link to="/cancellation" className="text-base text-gray-500 hover:text-gray-900">Cancellation Options</Link></li>
              <li><Link to="/contact" className="text-base text-gray-500 hover:text-gray-900">Contact Us</Link></li>
            </ul>
          </div>
           <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Legal</h3>
             <ul className="space-y-3">
              <li><Link to="/privacy-policy" className="text-base text-gray-500 hover:text-gray-900">Privacy</Link></li>
              <li><Link to="/terms-of-service" className="text-base text-gray-500 hover:text-gray-900">Terms</Link></li>
            </ul>
          </div>
          <div>
             <h3 className="text-sm font-semibold text-kuli-navy tracking-wider uppercase mb-4">KULI</h3>
             <p className="text-sm text-gray-500 mb-4">
               Connect, carry, and earn. The trusted global marketplace for peer-to-peer delivery.
             </p>
             <p className="text-sm text-gray-400">&copy; 2024 Kuli Inc.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

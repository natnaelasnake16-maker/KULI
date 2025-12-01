import React from 'react';
import { Search } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-kuli-navy overflow-hidden">
      {/* Background with Gradient */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" 
          alt="Travel" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kuli-navy via-kuli-navy/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <span className="inline-block py-1 px-3 rounded-full bg-kuli-lemon/20 text-kuli-lemon border border-kuli-lemon/30 text-xs font-bold tracking-wider mb-6">
            TRUSTED BY 10,000+ TRAVELERS
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
            Earn while you travel. <br/> Save when you send.
          </h1>
          <p className="text-xl text-gray-300 mb-8 font-light max-w-2xl">
            Kuli connects people with extra luggage space to those who need items delivered fast and securely.
          </p>

          {/* Quick Search Widget */}
          <div className="bg-white p-2 rounded-2xl shadow-xl max-w-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">From</label>
              <input type="text" placeholder="City or Airport" className="w-full outline-none text-gray-800 font-medium bg-transparent mt-1"/>
            </div>
            <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">To</label>
              <input type="text" placeholder="City or Airport" className="w-full outline-none text-gray-800 font-medium bg-transparent mt-1"/>
            </div>
            <div className="flex-1 px-4 py-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Date</label>
              <input type="text" placeholder="Anytime" className="w-full outline-none text-gray-800 font-medium bg-transparent mt-1"/>
            </div>
            <button className="bg-kuli-lemon text-kuli-navy font-bold px-8 py-3 rounded-xl hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
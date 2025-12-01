
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_POSTS } from '../constants';
import { ShieldCheck, Calendar, Plane, MapPin, Package, AlertCircle } from 'lucide-react';
import { BookingModal } from './BookingModal';

export const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = MOCK_POSTS.find(p => p.id === id);
  const [kgToBook, setKgToBook] = useState(1);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (!post) return <div className="p-8 text-center">Post not found</div>;

  const totalCost = kgToBook * post.pricePerKg;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BookingModal 
        post={post} 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)}
        initialKg={kgToBook}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Column: Media (Sticky on Desktop) */}
        <div className="lg:col-span-1 h-fit lg:sticky lg:top-24">
          <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 relative shadow-md">
            <img src={post.coverImages[0]} alt={post.title} className="w-full h-full object-cover" />
             <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 text-kuli-navy shadow-sm">
                <ShieldCheck className="w-4 h-4 text-kuli-blue" />
                Verified Trip
             </div>
          </div>
          
          {/* Thumbnails (Mockup for future multiple images) */}
          {post.coverImages.length > 1 && (
             <div className="flex gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
               {post.coverImages.map((img, idx) => (
                 <img key={idx} src={img} alt="" className="w-20 h-20 rounded-lg object-cover border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity" />
               ))}
             </div>
          )}
        </div>

        {/* Right Column: Details & Booking Widget */}
        <div className="lg:col-span-1 space-y-8">
            
            {/* Header Section */}
            <div>
              <h1 className="text-3xl font-bold text-kuli-navy mb-3 leading-tight">{post.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                 <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{post.originCity} ({post.originAirport})</span>
                 </div>
                 <Plane className="w-4 h-4 text-gray-300" />
                 <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{post.destinationCity} ({post.destinationAirport})</span>
                 </div>
              </div>

              {/* Owner Profile Row */}
              <div className="flex items-center gap-3 py-4 border-y border-gray-100">
                <img src={post.owner.avatarUrl} alt={post.owner.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1">
                   <p className="font-bold text-gray-900">{post.owner.name}</p>
                   <p className="text-xs text-gray-500 flex items-center gap-1">
                     <ShieldCheck className="w-3 h-3 text-green-500" /> Verified Member • ★ {post.owner.trustScore}
                   </p>
                </div>
                <button 
                  onClick={() => navigate('/messages', { state: { partnerId: post.ownerId } })}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Message
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-500 shadow-sm">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Departure</p>
                    <p className="font-semibold text-gray-900">{new Date(post.departureDate).toLocaleDateString()}</p>
                  </div>
               </div>
               <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-orange-500 shadow-sm">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wide">Capacity</p>
                    <p className="font-semibold text-gray-900">{post.availableKg} kg</p>
                  </div>
               </div>
            </div>

            {/* Booking Widget (Card) */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 ring-4 ring-gray-50/50">
               <div className="flex justify-between items-end mb-6">
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">Price per Kg</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-kuli-navy">{post.currency} {post.pricePerKg}</span>
                    </div>
                  </div>
                  <div className="text-sm text-green-700 font-bold bg-green-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Available
                  </div>
                </div>

                <div className="space-y-5 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">How much weight do you need?</label>
                    <div className="flex items-center border border-gray-300 rounded-xl bg-gray-50 overflow-hidden">
                      <button 
                        onClick={() => setKgToBook(Math.max(1, kgToBook - 1))}
                        className="p-3.5 text-gray-500 hover:text-kuli-navy hover:bg-gray-200 transition-colors w-14"
                      >-</button>
                      <input 
                        type="number" 
                        value={kgToBook} 
                        readOnly
                        className="flex-1 text-center font-bold text-gray-900 text-lg border-none focus:ring-0 bg-transparent" 
                      />
                      <button 
                        onClick={() => setKgToBook(Math.min(post.availableKg, kgToBook + 1))}
                        className="p-3.5 text-gray-500 hover:text-kuli-navy hover:bg-gray-200 transition-colors w-14"
                      >+</button>
                    </div>
                  </div>

                   <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                     <span className="font-medium text-gray-600">Total Estimate</span>
                     <span className="font-bold text-2xl text-kuli-navy">{post.currency} {totalCost + 5}</span>
                  </div>
                  <p className="text-xs text-gray-400 text-right">Includes $5 platform fee</p>
                </div>

                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="w-full bg-kuli-lemon text-kuli-navy font-bold text-lg py-3.5 rounded-xl hover:bg-yellow-300 transition-all shadow-md hover:-translate-y-0.5"
                >
                  Book Space
                </button>
            </div>

            {/* Description & Rules */}
             <div className="space-y-8 pt-4">
               <div>
                 <h3 className="font-bold text-lg mb-3 text-gray-900">About this trip</h3>
                 <p className="text-gray-600 leading-relaxed">{post.description}</p>
               </div>

               <div>
                 <h3 className="font-bold text-lg mb-3 text-gray-900">Accepted Items</h3>
                 <div className="flex flex-wrap gap-2">
                    {post.categories.map(cat => (
                      <span key={cat} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-200">
                        {cat}
                      </span>
                    ))}
                 </div>
               </div>

               <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-blue-900 text-sm mb-1">Prohibited Items Policy</h4>
                    <p className="text-blue-800 text-sm leading-relaxed">
                      Travelers have the right to inspect all items. No liquids over 100ml, lithium batteries, flammables, or items valued over $2,000 without declaration.
                    </p>
                  </div>
               </div>
            </div>

        </div>
      </div>
    </div>
  );
};

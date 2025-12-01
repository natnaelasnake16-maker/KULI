import React, { useState } from 'react';
import { X, Check, Shield } from 'lucide-react';
import { Post } from '../types';

interface BookingModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  initialKg?: number;
}

export const BookingModal: React.FC<BookingModalProps> = ({ post, isOpen, onClose, initialKg = 1 }) => {
  const [kg, setKg] = useState(initialKg);
  const [step, setStep] = useState(1);
  const serviceFee = 5;
  const total = (kg * post.pricePerKg) + serviceFee;

  if (!isOpen) return null;

  const handleConfirm = () => {
    setStep(2);
    // In real app, trigger payment intent here
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-kuli-navy">
             {step === 1 ? 'Confirm Booking' : 'Booking Requested!'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-6">
               <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
                  <img src={post.coverImages[0]} alt="" className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-bold text-gray-900 line-clamp-1">{post.title}</h3>
                    <p className="text-sm text-gray-500">{post.originCity} ➝ {post.destinationCity}</p>
                  </div>
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Weight Allocation</label>
                 <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                    <span className="font-semibold text-gray-900">{kg} kg</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => setKg(Math.max(1, kg-1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">-</button>
                      <button onClick={() => setKg(Math.min(post.availableKg, kg+1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">+</button>
                    </div>
                 </div>
               </div>

               <div className="space-y-3">
                 <div className="flex justify-between text-sm text-gray-600">
                   <span>Price ({post.currency} {post.pricePerKg} x {kg}kg)</span>
                   <span>{post.currency} {kg * post.pricePerKg}</span>
                 </div>
                 <div className="flex justify-between text-sm text-gray-600">
                   <span>Platform Fee (Escrow & Insurance)</span>
                   <span>{post.currency} {serviceFee}</span>
                 </div>
                 <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg text-kuli-navy">
                   <span>Total</span>
                   <span>{post.currency} {total}</span>
                 </div>
               </div>

               <div className="bg-blue-50 p-3 rounded-lg flex gap-3 items-start">
                 <Shield className="w-5 h-5 text-blue-600 shrink-0" />
                 <p className="text-xs text-blue-800 leading-relaxed">
                    Your payment is held securely in KULI Escrow. The traveler is only paid after you confirm safe delivery.
                 </p>
               </div>
            </div>
          ) : (
             <div className="text-center py-8">
               <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Check className="w-10 h-10" />
               </div>
               <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Sent!</h3>
               <p className="text-gray-600 mb-8">
                 We have notified {post.owner.name}. You will be charged once they accept your booking request.
               </p>
               <button onClick={onClose} className="w-full bg-gray-100 text-gray-800 font-bold py-3 rounded-xl hover:bg-gray-200">
                 Close
               </button>
             </div>
          )}
        </div>

        {/* Footer */}
        {step === 1 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
             <button 
               onClick={handleConfirm}
               className="w-full bg-kuli-navy text-white font-bold py-4 rounded-xl shadow-lg hover:bg-opacity-90 transform transition-all hover:scale-[1.01]"
             >
               Confirm & Pay {post.currency} {total}
             </button>
          </div>
        )}
      </div>
    </div>
  );
};
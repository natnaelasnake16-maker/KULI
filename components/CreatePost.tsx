
import React, { useState } from 'react';
import { generateDescription } from '../services/geminiService';
import { Sparkles, Upload, Info, Plane, Package, DollarSign, Calendar } from 'lucide-react';
import { ITEM_CATEGORIES } from '../constants';
import { useNavigate } from 'react-router-dom';

export const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    originCity: '',
    originAirport: '',
    destinationCity: '',
    destinationAirport: '',
    departureDate: '',
    availableKg: '',
    pricePerKg: '',
    currency: 'USD',
    categories: [] as string[],
    preferences: {
      meetAtAirport: true,
      meetInCity: false,
      canPickup: false,
    },
    description: '',
    images: [] as File[],
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAiGenerate = async () => {
    if (!formData.originCity || !formData.destinationCity) {
      alert("Please fill in Origin and Destination cities first.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateDescription(formData.originCity, formData.destinationCity, formData.categories);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const toggleCategory = (cat: string) => {
    setFormData(prev => {
      if (prev.categories.includes(cat)) {
        return { ...prev, categories: prev.categories.filter(c => c !== cat) };
      }
      return { ...prev, categories: [...prev.categories, cat] };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log("Submitting Post:", formData);
    // Show simulation alert and redirect
    alert("Trip posted successfully! (Simulation)");
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold text-kuli-navy">Post a Trip</h1>
        <p className="text-gray-500 mt-2 text-lg">Earn money by selling your spare luggage allowance.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        
        {/* Section 1: Route & Date */}
        <div className="p-8 border-b border-gray-100">
           <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-kuli-blue">
                <Plane className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Trip Details</h2>
                <p className="text-sm text-gray-500">Where are you flying?</p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
             {/* Origin */}
             <div className="space-y-4">
               <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Origin City</label>
                  <input 
                      type="text" 
                      required
                      className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-3 px-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm transition-all"
                      placeholder="e.g. New York"
                      value={formData.originCity}
                      onChange={e => setFormData({...formData, originCity: e.target.value})}
                  />
               </div>
               <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">Airport Code (Optional)</label>
                  <input 
                      type="text" 
                      className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-2 px-3 text-sm focus:ring-2 focus:ring-kuli-navy focus:border-transparent"
                      placeholder="e.g. JFK"
                      value={formData.originAirport}
                      onChange={e => setFormData({...formData, originAirport: e.target.value.toUpperCase()})}
                  />
               </div>
             </div>

             {/* Destination */}
             <div className="space-y-4">
               <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Destination City</label>
                  <input 
                      type="text" 
                      required
                      className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-3 px-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm transition-all"
                      placeholder="e.g. London"
                      value={formData.destinationCity}
                      onChange={e => setFormData({...formData, destinationCity: e.target.value})}
                  />
               </div>
               <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">Airport Code (Optional)</label>
                  <input 
                      type="text" 
                      className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-2 px-3 text-sm focus:ring-2 focus:ring-kuli-navy focus:border-transparent"
                      placeholder="e.g. LHR"
                      value={formData.destinationAirport}
                      onChange={e => setFormData({...formData, destinationAirport: e.target.value.toUpperCase()})}
                  />
               </div>
             </div>

             {/* Date */}
             <div className="md:col-span-2">
               <label className="block text-sm font-semibold text-gray-700 mb-1">Departure Date & Time</label>
               <div className="relative">
                 <input 
                    type="datetime-local" 
                    required
                    className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-3 pl-10 px-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm"
                    value={formData.departureDate}
                    onChange={e => setFormData({...formData, departureDate: e.target.value})}
                 />
                 <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
               </div>
             </div>
           </div>
        </div>

        {/* Section 2: Logistics */}
        <div className="p-8 border-b border-gray-100 bg-gray-50/30">
           <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Logistics & Pricing</h2>
                <p className="text-sm text-gray-500">How much space do you have?</p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Available Weight (kg)</label>
               <input 
                  type="number" 
                  min="1"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-3 px-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm"
                  placeholder="e.g. 23"
                  value={formData.availableKg}
                  onChange={e => setFormData({...formData, availableKg: e.target.value})}
               />
               <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                 <Info className="w-3 h-3" /> Total spare capacity
               </p>
             </div>
             
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-1">Price per Kg</label>
               <div className="relative">
                  <span className="absolute left-3 top-3.5 text-gray-500 font-bold">$</span>
                  <input 
                      type="number" 
                      min="1"
                      required
                      className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-3 pl-8 px-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm"
                      placeholder="e.g. 15"
                      value={formData.pricePerKg}
                      onChange={e => setFormData({...formData, pricePerKg: e.target.value})}
                  />
               </div>
               <p className="text-xs text-gray-500 mt-1">Recommended: $10 - $20</p>
             </div>

             <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Currency</label>
                <select 
                  className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 py-3 px-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm"
                  value={formData.currency}
                  onChange={e => setFormData({...formData, currency: e.target.value})}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD ($)</option>
                </select>
             </div>
           </div>
        </div>

        {/* Section 3: Categories */}
        <div className="p-8 border-b border-gray-100">
           <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">What will you carry?</h2>
                <p className="text-sm text-gray-500">Select items you are comfortable transporting.</p>
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
             {ITEM_CATEGORIES.map(cat => (
               <button
                 key={cat}
                 type="button"
                 onClick={() => toggleCategory(cat)}
                 className={`px-4 py-3 rounded-xl text-sm font-medium border transition-all duration-200 flex items-center justify-center gap-2 ${
                   formData.categories.includes(cat)
                     ? 'bg-kuli-navy text-white border-kuli-navy shadow-md transform scale-105'
                     : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                 }`}
               >
                 {cat}
               </button>
             ))}
           </div>
           {formData.categories.length === 0 && (
              <p className="text-xs text-red-500 mt-2 flex items-center gap-1">
                <Info className="w-3 h-3" /> Please select at least one category.
              </p>
           )}
        </div>

        {/* Section 4: Preferences */}
        <div className="p-8 border-b border-gray-100 bg-gray-50/30">
           <h2 className="text-lg font-bold text-gray-900 mb-4">Fulfillment Preferences</h2>
           <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-kuli-navy transition-colors">
                 <input 
                   type="checkbox" 
                   className="w-5 h-5 text-kuli-navy rounded focus:ring-kuli-navy border-gray-300"
                   checked={formData.preferences.meetAtAirport}
                   onChange={e => setFormData({...formData, preferences: {...formData.preferences, meetAtAirport: e.target.checked}})}
                 />
                 <div>
                   <span className="block font-medium text-gray-900">I can meet at the Airport</span>
                   <span className="block text-xs text-gray-500">Usually at departure terminal, 2-3 hours before flight.</span>
                 </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-kuli-navy transition-colors">
                 <input 
                   type="checkbox" 
                   className="w-5 h-5 text-kuli-navy rounded focus:ring-kuli-navy border-gray-300"
                   checked={formData.preferences.meetInCity}
                   onChange={e => setFormData({...formData, preferences: {...formData.preferences, meetInCity: e.target.checked}})}
                 />
                 <div>
                   <span className="block font-medium text-gray-900">I can meet in the City</span>
                   <span className="block text-xs text-gray-500">Coordinate a public meeting spot before the travel day.</span>
                 </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-kuli-navy transition-colors">
                 <input 
                   type="checkbox" 
                   className="w-5 h-5 text-kuli-navy rounded focus:ring-kuli-navy border-gray-300"
                   checked={formData.preferences.canPickup}
                   onChange={e => setFormData({...formData, preferences: {...formData.preferences, canPickup: e.target.checked}})}
                 />
                 <div>
                   <span className="block font-medium text-gray-900">I can pick up items</span>
                   <span className="block text-xs text-gray-500">You have a vehicle or can travel to the sender.</span>
                 </div>
              </label>
           </div>
        </div>

        {/* Section 5: Description */}
        <div className="p-8 border-b border-gray-100">
           <div className="flex justify-between items-center mb-4">
             <label className="text-sm font-semibold text-gray-700">Trip Description</label>
             <button 
               type="button"
               onClick={handleAiGenerate}
               disabled={isGenerating}
               className="text-xs bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50 transition-all shadow-sm"
             >
               <Sparkles className="w-3 h-3" />
               {isGenerating ? 'Writing...' : 'Auto-write'}
             </button>
           </div>
           
           <textarea 
              required
              className="w-full h-32 rounded-xl border border-gray-300 bg-white text-gray-900 p-4 focus:ring-2 focus:ring-kuli-navy focus:border-transparent text-sm leading-relaxed"
              placeholder="Tell people about your trip, where you can meet, and any specific rules you have..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
           ></textarea>
        </div>

        {/* Section 6: Media */}
        <div className="p-8 bg-gray-50/30">
           <h2 className="text-lg font-bold text-gray-900 mb-2">Photos (Optional)</h2>
           <p className="text-sm text-gray-500 mb-4">Uploading your ticket confirmation (blur personal info) or luggage space builds trust.</p>
           
           <div className="border-2 border-dashed border-gray-300 bg-white rounded-2xl p-8 text-center hover:border-kuli-navy transition-all cursor-pointer group">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3 group-hover:text-kuli-navy transition-colors" />
              <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG (max. 5MB)</p>
           </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-white border-t border-gray-100 flex justify-end gap-4">
           <button 
             type="button" 
             onClick={() => navigate('/')}
             className="px-6 py-3 rounded-xl text-gray-600 font-medium hover:bg-gray-100 transition-colors"
           >
             Cancel
           </button>
           <button 
             type="submit"
             className="px-8 py-3 rounded-xl bg-kuli-navy text-white font-bold shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5"
           >
             Publish Trip
           </button>
        </div>

      </form>
    </div>
  );
};

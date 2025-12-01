
import React, { useState, useMemo } from 'react';
import { PostCard } from './PostCard';
import { MOCK_POSTS, ITEM_CATEGORIES } from '../constants';
import { Grid, List, MapPin, Filter, X, Check } from 'lucide-react';

export const Feed: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // High-level filter
  const [activeRegion, setActiveRegion] = useState<string>('All');
  
  // Advanced Sidebar Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [minWeight, setMinWeight] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [preferences, setPreferences] = useState({
    airportMeet: false,
    pickup: false
  });
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const regions = ['All', 'USA', 'Europe', 'Asia', 'Canada', 'UAE'];

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredPosts = useMemo(() => {
    return MOCK_POSTS.filter(post => {
      // 1. Region Filter (Top Bar)
      const matchesRegion = activeRegion === 'All' 
        || post.originCountry.includes(activeRegion)
        || post.destinationCountry.includes(activeRegion)
        || post.originCity.includes(activeRegion); // For demo simplicity

      // 2. Search Filter
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase())
        || post.originCity.toLowerCase().includes(searchTerm.toLowerCase())
        || post.destinationCity.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 3. Weight Filter
      const matchesWeight = post.availableKg >= minWeight;

      // 4. Price Filter
      const matchesPrice = post.pricePerKg <= maxPrice;

      // 5. Verification Filter
      const matchesVerified = verifiedOnly ? post.owner.verified : true;

      // 6. Preferences Filter
      const matchesAirport = preferences.airportMeet ? post.preferences?.meetAtAirport : true;
      const matchesPickup = preferences.pickup ? post.preferences?.canPickup : true;

      // 7. Category Filter
      const matchesCategories = selectedCategories.length === 0 
        || selectedCategories.some(cat => post.categories.includes(cat));

      return matchesRegion && matchesSearch && matchesWeight && matchesPrice && matchesVerified && matchesAirport && matchesPickup && matchesCategories;
    });
  }, [activeRegion, searchTerm, minWeight, maxPrice, verifiedOnly, preferences, selectedCategories]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* --- Top Bar: Region / Country Chips --- */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Explore Regions</h2>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeRegion === region
                  ? 'bg-kuli-navy text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* --- Left Column: Advanced Filters Sidebar --- */}
        <aside className="w-full md:w-64 lg:w-72 flex-shrink-0 bg-white rounded-xl border border-gray-200 p-5 shadow-sm sticky top-24">
           <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
             <Filter className="w-4 h-4 text-kuli-navy" />
             <h3 className="font-bold text-gray-900">Filters</h3>
             {(minWeight > 0 || maxPrice < 100 || verifiedOnly || selectedCategories.length > 0) && (
                <button 
                  onClick={() => {
                    setMinWeight(0);
                    setMaxPrice(100);
                    setVerifiedOnly(false);
                    setPreferences({airportMeet: false, pickup: false});
                    setSelectedCategories([]);
                  }}
                  className="ml-auto text-xs text-red-500 font-medium hover:underline"
                >
                  Reset
                </button>
             )}
           </div>

           <div className="space-y-6">
              {/* Search Input */}
              <div>
                <div className="relative">
                   <input 
                     type="text" 
                     placeholder="City, Airport..."
                     className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-1 focus:ring-kuli-navy focus:border-kuli-navy bg-gray-50"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                   />
                   <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Weight Slider */}
              <div>
                <label className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                   <span>Min Weight</span>
                   <span>{minWeight} kg+</span>
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="50" 
                  value={minWeight}
                  onChange={(e) => setMinWeight(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kuli-navy"
                />
              </div>

              {/* Price Slider */}
              <div>
                <label className="flex justify-between text-xs font-bold text-gray-700 mb-2">
                   <span>Max Price /kg</span>
                   <span>${maxPrice}</span>
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kuli-navy"
                />
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                 <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm text-gray-700 group-hover:text-kuli-navy">Verified Users Only</span>
                    <div className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors ${verifiedOnly ? 'bg-kuli-navy' : 'bg-gray-200'}`} onClick={() => setVerifiedOnly(!verifiedOnly)}>
                       <div className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-transform ${verifiedOnly ? 'translate-x-5' : ''}`}></div>
                    </div>
                 </label>
                 <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300 text-kuli-navy focus:ring-kuli-navy"
                      checked={preferences.airportMeet}
                      onChange={(e) => setPreferences({...preferences, airportMeet: e.target.checked})}
                    />
                    <span className="text-sm text-gray-600">Meets at Airport</span>
                 </label>
                 <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300 text-kuli-navy focus:ring-kuli-navy"
                      checked={preferences.pickup}
                      onChange={(e) => setPreferences({...preferences, pickup: e.target.checked})}
                    />
                    <span className="text-sm text-gray-600">Can Pickup Items</span>
                 </label>
              </div>

              {/* Categories Checklist */}
              <div className="pt-4 border-t border-gray-100">
                 <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Item Categories</h4>
                 <div className="space-y-2">
                    {ITEM_CATEGORIES.slice(0, 5).map(cat => (
                       <label key={cat} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedCategories.includes(cat) ? 'bg-kuli-navy border-kuli-navy text-white' : 'border-gray-300 bg-white'}`}>
                             {selectedCategories.includes(cat) && <Check className="w-3 h-3" />}
                          </div>
                          <input 
                            type="checkbox" 
                            className="hidden"
                            checked={selectedCategories.includes(cat)}
                            onChange={() => toggleCategory(cat)}
                          />
                          <span className="text-sm text-gray-600">{cat}</span>
                       </label>
                    ))}
                 </div>
              </div>
           </div>
        </aside>

        {/* --- Right Column: Grid Content --- */}
        <div className="flex-1 min-w-0 w-full">
          <div className="flex justify-between items-center mb-4">
             <p className="text-sm text-gray-500">Showing <span className="font-bold text-gray-900">{filteredPosts.length}</span> trips</p>
             
             <div className="flex bg-white border border-gray-200 p-0.5 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-gray-100 text-kuli-navy shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-gray-100 text-kuli-navy shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" 
              : "flex flex-col gap-3"
            }>
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} variant={viewMode} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
               <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-300" />
               </div>
               <p className="text-gray-900 font-medium">No trips match your filters.</p>
               <p className="text-sm text-gray-500 mb-4">Try adjusting your search criteria.</p>
               <button 
                 onClick={() => {
                    setMinWeight(0);
                    setMaxPrice(100);
                    setVerifiedOnly(false);
                    setPreferences({airportMeet: false, pickup: false});
                    setSelectedCategories([]);
                    setSearchTerm('');
                    setActiveRegion('All');
                 }} 
                 className="text-kuli-blue font-semibold hover:underline text-sm"
               >
                 Clear all filters
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

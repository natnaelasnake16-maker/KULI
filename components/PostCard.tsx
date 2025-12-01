
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plane, Calendar, Weight, ShieldCheck, Heart } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  variant?: 'grid' | 'list';
}

export const PostCard: React.FC<PostCardProps> = ({ post, variant = 'grid' }) => {
  const isGrid = variant === 'grid';
  const [isSaved, setIsSaved] = useState(false);

  const formattedDate = new Date(post.departureDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    // In a real app, this would call an API to update the user's saved posts
  };

  return (
    <div className={`group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 overflow-hidden relative ${!isGrid ? 'flex flex-row h-32' : 'flex flex-col'}`}>
      
      {/* Clickable Overlay for the whole card */}
      <Link to={`/post/${post.id}`} className="absolute inset-0 z-10" aria-label={`View details for trip from ${post.originCity} to ${post.destinationCity}`} />

      {/* Image Section - Compact height */}
      <div className={`relative ${!isGrid ? 'w-40 shrink-0 h-full' : 'h-40 w-full'}`}>
        <img
          src={post.coverImages[0]}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-2 left-2 flex gap-1 z-0">
          {post.owner.verified && (
            <div className="bg-kuli-navy/90 backdrop-blur-sm text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
              <ShieldCheck className="w-3 h-3 text-kuli-lemon" />
              Verified
            </div>
          )}
        </div>

        <button 
          onClick={toggleSave}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm transition-colors z-20"
        >
          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-kuli-lemon text-kuli-lemon' : ''}`} />
        </button>

        {/* Price Tag Overlay (Grid Only) */}
        {isGrid && (
          <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur shadow-sm px-1.5 py-0.5 rounded text-xs font-bold text-kuli-navy border border-gray-100 z-0">
            {post.currency} {post.pricePerKg} <span className="text-[10px] font-normal text-gray-500">/kg</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-3 flex flex-col justify-between flex-grow relative z-0">
        <div>
           {/* Header: Route */}
          <div className="flex items-center gap-1 mb-1 text-gray-500 text-[10px] font-bold uppercase tracking-wider">
             <span className="truncate max-w-[80px]">{post.originCity}</span>
             <Plane className="w-3 h-3 text-kuli-blue shrink-0" />
             <span className="truncate max-w-[80px]">{post.destinationCity}</span>
          </div>

          {/* Title - No nested Link here */}
          <h3 className="font-bold text-kuli-navy text-sm leading-snug mb-2 line-clamp-2 group-hover:text-kuli-blue transition-colors">
            {post.title}
          </h3>

          <div className="flex items-center gap-3 text-xs text-gray-600 mt-1">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-gray-400" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Weight className="w-3 h-3 text-gray-400" />
              <span className="font-medium bg-gray-100 px-1.5 py-0.5 rounded">{post.availableKg}kg</span>
            </div>
          </div>
        </div>

        {/* Footer: User Info */}
        <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <img src={post.owner.avatarUrl} alt={post.owner.name} className="w-5 h-5 rounded-full object-cover border border-gray-200" />
            <span className="text-[11px] font-medium text-gray-700 truncate max-w-[100px]">{post.owner.name}</span>
          </div>
          <div className="text-[10px] font-bold text-kuli-navy flex items-center gap-0.5">
             <span className="text-kuli-lemon">★</span> {post.owner.trustScore}
          </div>
        </div>
      </div>
    </div>
  );
};

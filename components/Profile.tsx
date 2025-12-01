
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_USERS, MOCK_POSTS, MOCK_BOOKINGS } from '../constants';
import { PostCard } from './PostCard';
import { User, ShieldCheck, MapPin, Calendar, Star, Settings, Package, LogOut, CheckCircle, Clock, Plane } from 'lucide-react';
import { Post } from '../types';

export const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const user = id ? MOCK_USERS[id] || MOCK_USERS['current_user'] : MOCK_USERS['current_user'];
  const isOwnProfile = user.id === 'current_user';
  
  const [activeTab, setActiveTab] = useState<'posts' | 'bookings' | 'settings'>('posts');

  const userPosts = MOCK_POSTS.filter(p => p.ownerId === user.id);
  const userBookings = MOCK_BOOKINGS.filter(b => b.senderId === user.id);

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
           <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                 <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg" />
                 {user.verified && (
                   <div className="absolute bottom-1 right-1 bg-kuli-navy text-white p-1.5 rounded-full border-2 border-white" title="Verified User">
                     <ShieldCheck className="w-5 h-5" />
                   </div>
                 )}
              </div>
              
              <div className="flex-1">
                 <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{user.name}</h1>
                    <span className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-600">
                      <Star className="w-4 h-4 text-kuli-lemon fill-current" /> {user.trustScore} Trust Score
                    </span>
                 </div>
                 <p className="text-gray-600 mb-4 max-w-xl">{user.bio}</p>
                 <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {user.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> Joined {new Date(user.joinedDate).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                       <CheckCircle className="w-4 h-4" /> {user.completedDeliveries} Completed Deliveries
                    </span>
                 </div>
              </div>

              {isOwnProfile && (
                <div className="flex gap-3 mt-4 md:mt-0">
                  <button onClick={() => setActiveTab('settings')} className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 bg-white">
                    <Settings className="w-4 h-4" /> Edit Profile
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border border-red-100 rounded-lg text-sm font-medium hover:bg-red-100">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
           </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
           <div className="flex gap-8 border-b border-gray-200">
              <button 
                onClick={() => setActiveTab('posts')}
                className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'posts' ? 'border-kuli-navy text-kuli-navy' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                <Plane className="w-4 h-4" /> My Trips
              </button>
              {isOwnProfile && (
                <>
                  <button 
                    onClick={() => setActiveTab('bookings')}
                    className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'bookings' ? 'border-kuli-navy text-kuli-navy' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                  >
                    <Package className="w-4 h-4" /> My Bookings
                  </button>
                  <button 
                    onClick={() => setActiveTab('settings')}
                    className={`pb-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'settings' ? 'border-kuli-navy text-kuli-navy' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                </>
              )}
           </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         
         {/* POSTS TAB */}
         {activeTab === 'posts' && (
           <div>
             {userPosts.length > 0 ? (
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                  ))}
               </div>
             ) : (
               <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                  <Plane className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No trips posted yet.</p>
               </div>
             )}
           </div>
         )}

         {/* BOOKINGS TAB */}
         {activeTab === 'bookings' && isOwnProfile && (
           <div className="space-y-4">
              {userBookings.map(booking => {
                 const post = MOCK_POSTS.find(p => p.id === booking.postId);
                 if (!post) return null;
                 return (
                   <div key={booking.id} className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                         <img src={post.coverImages[0]} alt="" className="w-20 h-20 rounded-lg object-cover" />
                         <div>
                            <h3 className="font-bold text-gray-900">{post.title}</h3>
                            <p className="text-sm text-gray-500">{new Date(post.departureDate).toLocaleDateString()} • {booking.kg}kg Booked</p>
                            <div className="flex items-center gap-2 mt-2">
                               <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full capitalize ${
                                 booking.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                                 booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                               }`}>
                                 {booking.status === 'pending' && <Clock className="w-3 h-3" />}
                                 {booking.status === 'accepted' && <CheckCircle className="w-3 h-3" />}
                                 {booking.status}
                               </span>
                               <span className="text-sm font-bold text-kuli-navy ml-2">{post.currency} {booking.totalPrice}</span>
                            </div>
                         </div>
                      </div>
                      <div className="flex gap-2">
                         <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">View Details</button>
                         <button className="px-4 py-2 bg-kuli-navy text-white rounded-lg text-sm font-medium hover:bg-opacity-90">Message Traveler</button>
                      </div>
                   </div>
                 )
              })}
              {userBookings.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                  <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No bookings made yet.</p>
               </div>
              )}
           </div>
         )}

         {/* SETTINGS TAB */}
         {activeTab === 'settings' && isOwnProfile && (
            <div className="max-w-2xl bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
               <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Settings</h2>
               <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" defaultValue={user.name} className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-kuli-navy focus:border-transparent" />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input type="email" defaultValue={user.email} className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-kuli-navy focus:border-transparent" />
                     </div>
                  </div>
                  
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                     <textarea rows={3} defaultValue={user.bio} className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-kuli-navy focus:border-transparent"></textarea>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                     <input type="text" defaultValue={user.location} className="w-full border border-gray-300 rounded-lg p-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-kuli-navy focus:border-transparent" />
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                     <button type="button" className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
                     <button type="button" onClick={() => alert("Profile updated!")} className="px-6 py-2 bg-kuli-navy text-white font-bold rounded-lg hover:bg-opacity-90 transition-colors">Save Changes</button>
                  </div>
               </form>
            </div>
         )}
      </div>
    </div>
  );
};


import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { Feed } from './components/Feed';
import { PostDetail } from './components/PostDetail';
import { CreatePost } from './components/CreatePost';
import { ChatBot } from './components/ChatBot';
import { Login, Signup } from './components/Auth';
import { Messages } from './components/Messages';
import { Profile } from './components/Profile';
import { 
  HowItWorks, 
  TrustAndSafety, 
  Insurance, 
  HelpCenter, 
  Cancellation, 
  Contact, 
  PrivacyPolicy, 
  TermsOfService 
} from './components/FooterPages';

// ScrollToTop component to reset scroll position on route change
const ScrollToTopWrapper: React.FC = () => {
    const location = useLocation();
  
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [location]);
  
    return null;
};


const Home: React.FC = () => (
  <>
    <Hero />
    <Feed />
  </>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTopWrapper />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/profile/:id" element={<Profile />} />
          
          {/* Footer Pages */}
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/trust-and-safety" element={<TrustAndSafety />} />
          <Route path="/insurance" element={<Insurance />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/cancellation" element={<Cancellation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
        <ChatBot />
      </Layout>
    </Router>
  );
};

export default App;

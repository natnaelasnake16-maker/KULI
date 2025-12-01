
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Search, CheckCircle, AlertTriangle, FileText, Mail, 
  MessageCircle, Phone, ArrowRight, UserCheck, Lock, CreditCard, 
  Package, HelpCircle, ChevronDown, ChevronUp, AlertCircle, Plane 
} from 'lucide-react';

// --- Shared Components ---

const PageHero: React.FC<{ title: string; subtitle: string; bgImage?: string }> = ({ title, subtitle, bgImage }) => (
  <div className="relative bg-kuli-navy text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
    <div className="absolute inset-0 z-0">
       <div className="absolute inset-0 bg-kuli-navy/80 z-10"></div>
       <img 
        src={bgImage || "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"} 
        className="w-full h-full object-cover" 
        alt="Background"
      />
    </div>
    <div className="relative z-20 max-w-3xl mx-auto text-center">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">{title}</h1>
      <p className="text-lg text-gray-200 font-light leading-relaxed">{subtitle}</p>
    </div>
  </div>
);

const Section: React.FC<{ title?: string; children: React.ReactNode; className?: string }> = ({ title, children, className = "" }) => (
  <section className={`py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${className}`}>
    {title && <h2 className="text-2xl font-bold text-kuli-navy mb-8 text-center">{title}</h2>}
    {children}
  </section>
);

const AccordionItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl mb-3 overflow-hidden bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left font-medium text-gray-900 hover:bg-gray-50 transition-colors"
      >
        {title}
        {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
      </button>
      {isOpen && <div className="p-4 border-t border-gray-100 text-gray-600 bg-gray-50/30 text-sm leading-relaxed">{children}</div>}
    </div>
  );
};

// --- Pages ---

export const HowItWorks: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="How KULI Works" 
        subtitle="Find luggage space, book securely, and deliver with confidence."
      />

      <Section title="3 Simple Steps">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              icon: Search, 
              title: "1. Discover", 
              desc: "Search trips by origin, destination, and date. Filter by trusted verification levels and available weight.",
              color: "text-blue-500", bg: "bg-blue-50"
            },
            { 
              icon: CreditCard, 
              title: "2. Book & Pay", 
              desc: "Request space and pay securely. Your money is held in escrow until you confirm safe delivery.",
              color: "text-purple-500", bg: "bg-purple-50"
            },
            { 
              icon: Package, 
              title: "3. Pickup & Deliver", 
              desc: "Meet the traveler to hand off your item. Once delivered, release the payment and leave a review.",
              color: "text-green-500", bg: "bg-green-50"
            }
          ].map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
              <div className={`w-12 h-12 mx-auto rounded-full ${step.bg} flex items-center justify-center mb-4`}>
                <step.icon className={`w-6 h-6 ${step.color}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/create" className="inline-flex items-center gap-2 bg-kuli-navy text-white font-bold px-8 py-3 rounded-xl hover:bg-opacity-90 transition-all shadow-lg hover:-translate-y-1">
            Create a Post <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      <div className="bg-gray-50 py-12">
        <Section title="Who uses KULI?">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                 <div className="w-12 h-12 bg-kuli-lemon/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-6 h-6 text-kuli-navy" />
                 </div>
                 <div>
                    <h4 className="font-bold text-lg mb-2">Senders</h4>
                    <p className="text-gray-600 text-sm">People needing to send documents, gifts, or e-commerce purchases cross-border faster and cheaper than traditional couriers.</p>
                 </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                 <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Plane className="w-6 h-6 text-blue-600" />
                 </div>
                 <div>
                    <h4 className="font-bold text-lg mb-2">Travelers</h4>
                    <p className="text-gray-600 text-sm">Frequent flyers with extra luggage allowance who want to subsidize their ticket costs by carrying trusted items.</p>
                 </div>
              </div>
           </div>
        </Section>
      </div>

      <Section title="Fees & Payouts">
        <div className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
           <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs">
                 <tr>
                    <th className="px-6 py-4">Fee Type</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Notes</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                 <tr>
                    <td className="px-6 py-4 font-medium">Platform Fee</td>
                    <td className="px-6 py-4">5 - 10%</td>
                    <td className="px-6 py-4 text-gray-500">Added to booking total for buyer protection.</td>
                 </tr>
                 <tr>
                    <td className="px-6 py-4 font-medium">Payout Time</td>
                    <td className="px-6 py-4">1-3 Days</td>
                    <td className="px-6 py-4 text-gray-500">After delivery confirmation.</td>
                 </tr>
              </tbody>
           </table>
        </div>
      </Section>
    </div>
  );
};

export const TrustAndSafety: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Trust & Safety at KULI" 
        subtitle="Verified travelers. Secure escrow. Transparent dispute resolution."
        bgImage="https://images.unsplash.com/photo-1555529733-0e670560f7e1?q=80&w=2070&auto=format&fit=crop"
      />
      
      <Section title="Verification Levels">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 p-6 rounded-xl">
               <div className="flex items-center gap-2 mb-4">
                  <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
                  <h3 className="font-bold text-lg">Basic</h3>
               </div>
               <p className="text-sm text-gray-600 mb-4">Email and phone number verification. Required for all users.</p>
               <ul className="text-xs text-gray-500 space-y-2">
                  <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-green-500"/> Email Confirmed</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-green-500"/> Phone Verified</li>
               </ul>
            </div>
            <div className="border-2 border-kuli-navy p-6 rounded-xl relative overflow-hidden bg-blue-50/30">
               <div className="absolute top-0 right-0 bg-kuli-navy text-white text-xs px-2 py-1 rounded-bl-lg">Recommended</div>
               <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-kuli-blue" />
                  <h3 className="font-bold text-lg text-kuli-navy">Verified</h3>
               </div>
               <p className="text-sm text-gray-600 mb-4">Government ID and selfie match verification check via our secure partner.</p>
               <ul className="text-xs text-gray-500 space-y-2">
                  <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-green-500"/> Government ID Scan</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-green-500"/> Liveness Check</li>
               </ul>
            </div>
            <div className="border border-yellow-400 p-6 rounded-xl bg-yellow-50/30">
               <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-yellow-600" />
                  <h3 className="font-bold text-lg text-yellow-700">Trusted</h3>
               </div>
               <p className="text-sm text-gray-600 mb-4">Top-tier users with background checks and high completion history.</p>
               <ul className="text-xs text-gray-500 space-y-2">
                  <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-green-500"/> Background Check</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-green-500"/> 10+ Completed Trips</li>
               </ul>
            </div>
         </div>
      </Section>

      <Section title="Prohibited Items" className="bg-red-50 rounded-3xl my-8">
         <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-700 mb-8">For safety and legal compliance, the following items are strictly prohibited on KULI.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm font-semibold text-red-800">
               <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-500"/> Weapons
               </div>
               <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-500"/> Drugs
               </div>
               <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-500"/> Explosives
               </div>
               <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-500"/> Counterfeit
               </div>
            </div>
            <button className="mt-8 text-red-700 font-medium underline hover:text-red-900">
               View Full Restricted Items List
            </button>
         </div>
      </Section>
      
      <div className="text-center pb-20">
        <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
           Report a Safety Issue
        </button>
      </div>
    </div>
  );
};

export const Insurance: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Protect Your Items" 
        subtitle="Optional insurance coverage for loss or damage during travel."
      />
      <Section>
         <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
               <div>
                  <h2 className="text-2xl font-bold text-kuli-navy mb-4">Why add insurance?</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                     While our community is built on trust and verification, accidents can happen. 
                     KULI Insurance provides peace of mind by covering your item's value in case of loss, 
                     theft, or accidental damage during transit.
                  </p>
                  <ul className="space-y-3">
                     <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">Coverage up to $2,000</span>
                     </li>
                     <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">Quick claim resolution (7-14 days)</span>
                     </li>
                     <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">Low premium rates starting at 2%</span>
                     </li>
                  </ul>
               </div>
               <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-lg mb-4 text-center">Estimated Coverage Costs</h3>
                  <div className="space-y-4">
                     <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                        <span className="text-sm font-medium">Item Value: $100</span>
                        <span className="font-bold text-kuli-navy">$3.00 <span className="text-xs font-normal text-gray-500">Premium</span></span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                        <span className="text-sm font-medium">Item Value: $500</span>
                        <span className="font-bold text-kuli-navy">$12.00 <span className="text-xs font-normal text-gray-500">Premium</span></span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                        <span className="text-sm font-medium">Item Value: $1,000</span>
                        <span className="font-bold text-kuli-navy">$22.00 <span className="text-xs font-normal text-gray-500">Premium</span></span>
                     </div>
                  </div>
                  <div className="mt-6 text-center text-xs text-gray-500">
                     *Final premium calculated at checkout based on item category.
                  </div>
               </div>
            </div>
            
            <Section title="How to File a Claim">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                     <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-700 font-bold border border-gray-200">1</div>
                     <h4 className="font-bold mb-2">Report Within 48h</h4>
                     <p className="text-sm text-gray-600">Notify support immediately if your item arrives damaged or is missing.</p>
                  </div>
                  <div>
                     <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-700 font-bold border border-gray-200">2</div>
                     <h4 className="font-bold mb-2">Submit Evidence</h4>
                     <p className="text-sm text-gray-600">Provide photos of damage, packaging, and original purchase receipts.</p>
                  </div>
                  <div>
                     <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-700 font-bold border border-gray-200">3</div>
                     <h4 className="font-bold mb-2">Get Reimbursed</h4>
                     <p className="text-sm text-gray-600">Claims are processed and paid out to your original payment method.</p>
                  </div>
               </div>
            </Section>
         </div>
      </Section>
    </div>
  );
};

export const HelpCenter: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-kuli-navy py-12 px-4 text-center">
         <h1 className="text-3xl font-bold text-white mb-6">How can we help?</h1>
         <div className="max-w-2xl mx-auto relative">
            <input 
               type="text" 
               placeholder="Search for articles..." 
               className="w-full pl-12 pr-4 py-3 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-kuli-lemon text-lg bg-white"
            />
            <Search className="absolute left-4 top-4 text-gray-400 w-6 h-6" />
         </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 py-12 -mt-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
               { title: "Getting Started", icon: UserCheck },
               { title: "Booking & Payments", icon: CreditCard },
               { title: "Trust & Safety", icon: Shield },
            ].map((cat, idx) => (
               <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:border-kuli-navy transition-colors cursor-pointer text-center">
                  <cat.icon className="w-8 h-8 mx-auto mb-4 text-kuli-navy" />
                  <h3 className="font-bold text-gray-900">{cat.title}</h3>
               </div>
            ))}
         </div>

         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-kuli-navy mb-6">Frequently Asked Questions</h2>
            <AccordionItem title="How do I get verified?">
               Go to your profile settings and select "Verification". You will need to upload a valid government ID and take a selfie. The process usually takes less than 5 minutes.
            </AccordionItem>
            <AccordionItem title="When do I get paid?">
               Payouts are released 24-48 hours after the buyer confirms they have received the item in good condition.
            </AccordionItem>
            <AccordionItem title="What if the traveler cancels?">
               If a traveler cancels before pickup, you receive a full refund immediately. If they cancel after pickup, our support team will intervene to ensure item return and refund.
            </AccordionItem>
            <AccordionItem title="Is my package insured?">
               Basic protection is included in the platform fee. For items valued over $200, we recommend purchasing additional insurance at checkout.
            </AccordionItem>
         </div>

         <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still need help?</p>
            <Link to="/contact" className="text-kuli-blue font-semibold hover:underline">Contact Support</Link>
         </div>
      </div>
    </div>
  );
};

export const Cancellation: React.FC = () => {
  return (
    <div className="bg-white max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-kuli-navy mb-2">Cancellation & Refund Policy</h1>
      <p className="text-gray-500 mb-8">Last updated: November 2024</p>

      <div className="space-y-8">
         <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">For Senders (Buyers)</h2>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
               <div className="flex gap-4">
                  <div className="w-2 h-2 mt-2 bg-green-500 rounded-full flex-shrink-0"></div>
                  <div>
                     <h3 className="font-bold">Before Pickup / Handover</h3>
                     <p className="text-sm text-gray-600">Full refund of item price + fees. No questions asked.</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-2 h-2 mt-2 bg-yellow-500 rounded-full flex-shrink-0"></div>
                  <div>
                     <h3 className="font-bold">After Pickup</h3>
                     <p className="text-sm text-gray-600">Cancellations not allowed except for force majeure. Dispute process required for return of item.</p>
                  </div>
               </div>
            </div>
         </section>

         <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">For Travelers</h2>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
               Travelers can cancel bookings, but frequent cancellations may impact your Trust Score and visibility.
            </p>
            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-2">
               <li>If you cancel, the buyer is automatically refunded in full.</li>
               <li>Cancellation within 24h of flight time may incur a penalty on your next payout.</li>
               <li>You must return any items already picked up to the sender immediately.</li>
            </ul>
         </section>

         <section>
             <h2 className="text-xl font-bold text-gray-900 mb-4">Force Majeure</h2>
             <p className="text-sm text-gray-600 leading-relaxed">
               In events such as flight cancellations by airlines, natural disasters, or border closures, 
               neither party is penalized. Please provide documentation (e.g., airline notice) to support to process a neutral cancellation.
             </p>
         </section>
      </div>
    </div>
  );
};

export const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Contact Us" 
        subtitle="How can we help today?"
      />
      
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
         {/* Contact Form */}
         <div>
            <h2 className="text-2xl font-bold text-kuli-navy mb-6">Send us a message</h2>
            <form className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm text-gray-900" placeholder="Your Name" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm text-gray-900" placeholder="you@example.com" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm text-gray-900">
                     <option>General Support</option>
                     <option>Booking Issue</option>
                     <option>Trust & Safety</option>
                     <option>Business Partnership</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm focus:ring-2 focus:ring-kuli-navy focus:border-transparent shadow-sm text-gray-900" placeholder="How can we help?"></textarea>
               </div>
               <button type="button" onClick={() => alert("Message sent (simulation)")} className="w-full bg-kuli-navy text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all shadow-md">
                  Send Message
               </button>
               <p className="text-xs text-gray-500 text-center mt-2">
                  By submitting you agree KULI may retain this info to process your request.
               </p>
            </form>
         </div>

         {/* Info */}
         <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
               <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-kuli-blue" /> Live Chat
               </h3>
               <p className="text-sm text-gray-600 mb-4">Chat with our support team for quick answers.</p>
               <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span> Online (9am - 6pm GMT)
               </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
               <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-kuli-blue" /> Email
               </h3>
               <p className="text-sm text-gray-600">support@kuli.app</p>
               <p className="text-xs text-gray-400 mt-1">Response time: 24-48 hours</p>
            </div>

            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
               <h3 className="font-bold text-lg mb-2 text-red-800 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Safety Emergency
               </h3>
               <p className="text-sm text-red-700 mb-4">For urgent safety concerns involving a trip in progress.</p>
               <button className="text-sm bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold hover:bg-red-200 border border-red-200">
                  Access Safety Line
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Legal Pages Template ---

const LegalPage: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-gray-50 min-h-screen py-12">
    <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-gray-200">
      <h1 className="text-3xl font-bold text-kuli-navy mb-2">{title}</h1>
      <p className="text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">Last Updated: November 15, 2024</p>
      <div className="prose prose-blue prose-sm sm:prose-base max-w-none text-gray-700">
        {children}
      </div>
    </div>
  </div>
);

export const PrivacyPolicy: React.FC = () => (
  <LegalPage title="Privacy Policy">
    <h3>1. Introduction</h3>
    <p>KULI Inc. ("we", "us") is committed to protecting your privacy. This policy explains how we collect, use, and share your personal information.</p>
    
    <h3>2. Data We Collect</h3>
    <ul>
       <li><strong>Account Information:</strong> Name, email, phone number.</li>
       <li><strong>Verification Data:</strong> Government ID, selfie (processed by our secure partners).</li>
       <li><strong>Transaction Data:</strong> Booking history, amounts, payment instrument details (tokenized).</li>
       <li><strong>Device Data:</strong> IP address, browser type, location data (if allowed).</li>
    </ul>

    <h3>3. How We Use Your Data</h3>
    <p>We use your data to operate the platform, process payments, verify identities, prevent fraud, and provide support. We do not sell your personal data to third parties.</p>

    <h3>4. Third-Party Sharing</h3>
    <p>We share data with trusted processors: Stripe (payments), Onfido (verification), and Google Analytics (usage stats).</p>
    
    <h3>5. Your Rights</h3>
    <p>You have the right to access, correct, or delete your data. You can export your data from the settings menu or contact privacy@kuli.app.</p>
  </LegalPage>
);

export const TermsOfService: React.FC = () => (
  <LegalPage title="Terms of Service">
    <h3>1. Acceptance of Terms</h3>
    <p>By accessing or using KULI, you agree to be bound by these Terms. If you do not agree, you may not use the platform.</p>
    
    <h3>2. User Responsibilities</h3>
    <p>You must be 18 years or older. You agree to provide accurate information and not to transport prohibited items. You are solely responsible for complying with all customs and import laws.</p>
    
    <h3>3. Escrow & Payments</h3>
    <p>Payments are held in escrow. Funds are released to the traveler upon confirmation of delivery. KULI charges a service fee on each transaction.</p>

    <h3>4. Liability</h3>
    <p>KULI is a facilitator marketplace. We do not take possession of items and are not a courier service. Our liability is limited to the platform fee amount.</p>
    
    <h3>5. Dispute Resolution</h3>
    <p>Disputes are resolved through our internal mediation process. Users agree to binding arbitration for unresolved legal disputes.</p>
  </LegalPage>
);

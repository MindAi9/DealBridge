import React, { useState } from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { Shield, ArrowRight, CheckCircle2, Users, Briefcase, FileText, Send, Sparkles } from 'lucide-react';
import { AuthModal } from './AuthModal';

export const LandingPage: React.FC = () => {
  const { setCurrentView, addOutreach, showToast } = useDealBridge();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;

    addOutreach({
      targetName: contactName,
      targetType: 'Brand',
      contactPerson: contactName,
      contactDate: new Date().toISOString().substring(0, 10),
      contactMethod: 'Email',
      outreachStatus: 'Contacted',
      followUpDate: new Date(Date.now() + 7 * 86400000).toISOString().substring(0, 10),
      notes: contactMessage || 'Inquiry submitted from public landing page.',
      archived: false,
    });

    setContactSubmitted(true);
    showToast('Inquiry message sent successfully!', 'success');
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#F5F7FF]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-28 lg:pt-32 lg:pb-36">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#5046E5]/15 blur-[130px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1E1B4B] border border-[#8B7CF6]/35 rounded-full text-xs font-semibold text-[#8B7CF6]">
              <Sparkles className="w-3.5 h-3.5" /> Creator & Brand Management Platform
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F5F7FF] font-['Manrope'] leading-[1.1]">
              Connecting Brands With the Right Creators.
            </h1>

            <p className="text-base sm:text-lg text-[#C7C1FF] leading-relaxed max-w-2xl mx-auto">
              DealBridge helps brands discover creators, manage collaborations and build meaningful partnerships through one streamlined platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setAuthModalOpen(true)}
                className="w-full sm:w-auto py-4 px-8 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white font-semibold rounded-xl shadow-xl shadow-[#5046E5]/30 flex items-center justify-center gap-2 transition-all hover:scale-105"
              >
                Login to Dashboard <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentView('request-demo')}
                className="w-full sm:w-auto py-4 px-8 bg-[#1E1B4B] hover:bg-[#1E1B4B]/80 text-[#F5F7FF] font-semibold rounded-xl border border-[#8B7CF6]/40 flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
              >
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1. ABOUT DEALBRIDGE */}
      <section id="about" className="py-20 bg-[#070A12] border-y border-[#8B7CF6]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-bold text-[#8B7CF6] tracking-widest uppercase font-['Manrope']">About DealBridge</h2>
            <h3 className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope']">Built for Modern Influencer Operations</h3>
          </div>
          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-8 sm:p-10 shadow-xl space-y-4">
            <p className="text-sm sm:text-base text-[#C7C1FF] leading-relaxed">
              DealBridge was engineered to simplify how brands and creators collaborate. We replace messy spreadsheets and fragmented communication with an organized, secure, multi-user platform where outreach, brand discovery, creator management, and deal brokerage commission calculations are handled transparently.
            </p>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <h2 className="text-xs font-bold text-[#8B7CF6] tracking-widest uppercase font-['Manrope']">Capabilities</h2>
          <h3 className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope']">What We Do</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-12 h-12 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-['Manrope']">Creator Discovery</h4>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Seamlessly record creator channels with automatic YouTube link previews, subscriber counts, engagement metrics, and verified rates.
            </p>
          </div>

          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-12 h-12 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <Briefcase className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-['Manrope']">Brand Management</h4>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Manage brand partnerships with automatic website favicon extraction, industry classification, campaign budgets, and payment terms.
            </p>
          </div>

          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-12 h-12 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-['Manrope']">Deal & Commission Brokerage</h4>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Calculate brokerage commission transparently (`Brand Budget - Creator Agreed Payment`) with strict Admin approval workflows.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-[#070A12] border-y border-[#8B7CF6]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-xs font-bold text-[#8B7CF6] tracking-widest uppercase font-['Manrope']">Workflow</h2>
            <h3 className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope']">How It Works</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-[#8B7CF6]/20 mb-3">01</div>
              <h4 className="text-base font-bold font-['Manrope'] mb-1">Add Contacts</h4>
              <p className="text-xs text-[#C7C1FF]">Input brand websites or creator YouTube links for automatic metadata preview.</p>
            </div>
            <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-[#8B7CF6]/20 mb-3">02</div>
              <h4 className="text-base font-bold font-['Manrope'] mb-1">Track Outreach</h4>
              <p className="text-xs text-[#C7C1FF]">Record communications, status updates, and follow-up schedules in the Outreach Tracker.</p>
            </div>
            <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-[#8B7CF6]/20 mb-3">03</div>
              <h4 className="text-base font-bold font-['Manrope'] mb-1">Negotiate Deals</h4>
              <p className="text-xs text-[#C7C1FF]">Structure campaign budgets and creator payouts with transparent margin calculation.</p>
            </div>
            <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-2xl p-6 relative">
              <div className="text-3xl font-black text-[#8B7CF6]/20 mb-3">04</div>
              <h4 className="text-base font-bold font-['Manrope'] mb-1">Admin Approval</h4>
              <p className="text-xs text-[#C7C1FF]">Admin signs off on final deals and confirms permanent strategic partnerships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOR BRANDS & 5. FOR CREATORS */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-[#8B7CF6] tracking-widest uppercase font-['Manrope']">Brands</h2>
            <h3 className="text-3xl font-extrabold font-['Manrope'] text-[#F5F7FF]">For Brands & Advertisers</h3>
            <p className="text-sm text-[#C7C1FF] leading-relaxed">
              Scale your influencer marketing campaigns with structured creator databases, verified metrics, secure budget allocation, and clear performance pipelines.
            </p>
            <ul className="space-y-2 text-xs text-[#C7C1FF]">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#8B7CF6]" /> Website URL preview with automatic favicon extraction</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#8B7CF6]" /> Campaign budget tracking and Net terms management</li>
            </ul>
          </div>
          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-8 shadow-xl">
            <h4 className="text-lg font-bold font-['Manrope'] mb-2">Brand Management Features</h4>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Keep all advertiser records centralized in a shared team database. Add notes, contact persons, phone numbers, and industry categories.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1 bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-8 shadow-xl">
            <h4 className="text-lg font-bold font-['Manrope'] mb-2">Creator Talent Pipeline</h4>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Save creator profiles with channel identities, subscriber counts, video rates, and outreach statuses ranging from Not Contacted to Approved.
            </p>
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <h2 className="text-xs font-bold text-[#8B7CF6] tracking-widest uppercase font-['Manrope']">Creators</h2>
            <h3 className="text-3xl font-extrabold font-['Manrope'] text-[#F5F7FF]">For Content Creators</h3>
            <p className="text-sm text-[#C7C1FF] leading-relaxed">
              Connect with vetted brand partners through professional representation, clear deliverable terms, and reliable payout tracking.
            </p>
            <ul className="space-y-2 text-xs text-[#C7C1FF]">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#8B7CF6]" /> YouTube channel preview and profile verification</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#8B7CF6]" /> Direct communication and outreach tracking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CONTACT */}
      <section id="contact" className="py-24 bg-[#070A12] border-t border-[#8B7CF6]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xs font-bold text-[#8B7CF6] tracking-widest uppercase font-['Manrope']">Get In Touch</h2>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-['Manrope'] text-[#F5F7FF]">Contact DealBridge</h3>
              <p className="text-xs text-[#C7C1FF]">Send a message to our partnership team.</p>
            </div>

            {contactSubmitted ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#8B7CF6] mx-auto" />
                <h4 className="text-lg font-bold text-[#F5F7FF]">Message Received!</h4>
                <p className="text-xs text-[#C7C1FF]">Thank you for reaching out. We will get back to you shortly.</p>
                <button
                  onClick={() => setContactSubmitted(false)}
                  className="py-2 px-5 bg-[#5046E5] text-white text-xs font-semibold rounded-xl mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Name</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F7FF] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

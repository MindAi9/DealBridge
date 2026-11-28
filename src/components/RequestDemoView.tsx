import React, { useState } from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { Shield, ArrowRight, CheckCircle2, Users, Briefcase, FileText, MessageSquare, Handshake } from 'lucide-react';
import { AuthModal } from './AuthModal';

export const RequestDemoView: React.FC = () => {
  const { setCurrentView } = useDealBridge();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#F5F7FF] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-full text-xs font-semibold text-[#8B7CF6]">
            <Shield className="w-4 h-4" /> Platform Architecture & Workflow
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-['Manrope']">
            Request Demo & Platform Overview
          </h1>
          <p className="text-base sm:text-lg text-[#C7C1FF] max-w-2xl mx-auto leading-relaxed">
            Discover how DealBridge operates as a trusted intermediary platform connecting brands with vetted content creators.
          </p>
        </div>

        {/* What DealBridge Does */}
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-8 shadow-xl space-y-6">
          <h2 className="text-2xl font-bold font-['Manrope'] text-[#F5F7FF]">What DealBridge Does</h2>
          <p className="text-sm text-[#C7C1FF] leading-relaxed">
            DealBridge is an Influencer Marketing and Creator-Brand Deal Management Platform. We provide the operational infrastructure that bridges the gap between ambitious brands and talented creators. DealBridge is <strong className="text-[#F5F7FF]">not</strong> a CPA network, affiliate network, or open campaign marketplace — we facilitate direct, meaningful, and professionally managed partnerships.
          </p>
        </div>

        {/* Workflow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-['Manrope']">How Brands Connect With Creators</h3>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Brands specify campaign budgets, deliverables, and required niches. Our platform matches verified creator profiles with brand criteria based on actual subscriber counts, average views, and verified rates.
            </p>
          </div>

          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-['Manrope']">Creator Opportunities</h3>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Creators receive relevant brand collaboration opportunities directly matched to their content niche and audience demographics, ensuring high relevance and long-term value.
            </p>
          </div>

          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-['Manrope']">Outreach & Communication</h3>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Team members track manual outreach progress (contact dates, status, follow-ups) through an integrated Outreach Tracker to maintain organized pipelines without automated spam.
            </p>
          </div>

          <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-[#5046E5]/20 border border-[#8B7CF6]/40 rounded-xl flex items-center justify-center text-[#8B7CF6]">
              <Handshake className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-['Manrope']">Collaboration & Deal Tracking</h3>
            <p className="text-xs text-[#C7C1FF] leading-relaxed">
              Deals track brand budgets and creator agreed payouts with automatic transparent brokerage commission calculations, requiring Admin approval for final contracts.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-[#1E1B4B] to-[#0B0F1A] border border-[#8B7CF6]/40 rounded-3xl p-10 space-y-6 shadow-2xl">
          <h2 className="text-3xl font-bold font-['Manrope']">Ready to Experience DealBridge?</h2>
          <p className="text-sm text-[#C7C1FF] max-w-xl mx-auto">
            Get started with invitation-based account access or test the shared platform dashboard with zero preset records.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setAuthModalOpen(true)}
              className="py-3.5 px-8 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              Get Started / Sign Up <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentView('landing')}
              className="py-3.5 px-8 bg-white/5 hover:bg-white/10 text-[#C7C1FF] font-semibold rounded-xl border border-[#8B7CF6]/30"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </div>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

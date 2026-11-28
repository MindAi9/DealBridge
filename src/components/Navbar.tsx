import React, { useState } from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { Shield, Menu, X, ArrowRight, User } from 'lucide-react';
import { AuthModal } from './AuthModal';
import { ProfileSettingsModal } from './ProfileSettingsModal';

export const Navbar: React.FC = () => {
  const { currentView, setCurrentView, currentUser } = useDealBridge();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (currentView !== 'landing') {
      setCurrentView('landing');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-[#0B0F1A]/95 backdrop-blur-md border-b border-[#8B7CF6]/20 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#5046E5] to-[#8B7CF6] rounded-xl flex items-center justify-center shadow-lg shadow-[#5046E5]/30 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#F5F7FF] font-['Manrope']">
                Deal<span className="text-[#8B7CF6]">Bridge</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-[#C7C1FF]/70 font-semibold">
                Connect. Collaborate. Grow.
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C7C1FF]">
            <button onClick={() => setCurrentView('landing')} className="hover:text-[#F5F7FF] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#F5F7FF] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-[#F5F7FF] transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-[#F5F7FF] transition-colors">
              Contact
            </button>
            <button
              onClick={() => setCurrentView('request-demo')}
              className={`hover:text-[#F5F7FF] transition-colors ${currentView === 'request-demo' ? 'text-[#8B7CF6] font-bold' : ''}`}
            >
              Request Demo
            </button>
          </div>

          {/* Right Action Buttons - Strictly Secure */}
          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="py-2.5 px-5 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#5046E5]/30 transition-all"
                >
                  Admin Dashboard ({currentUser.role})
                </button>
                <button
                  onClick={() => setProfileModalOpen(true)}
                  className="w-10 h-10 rounded-full overflow-hidden border border-[#8B7CF6] hover:scale-105 transition-transform"
                  title="Profile Settings"
                >
                  <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-full h-full object-cover" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="py-2.5 px-6 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#5046E5]/30 flex items-center gap-2 transition-all hover:scale-[1.02]"
              >
                Login <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            {currentUser ? (
              <button
                onClick={() => setCurrentView('dashboard')}
                className="p-2 bg-[#5046E5] text-white rounded-lg text-xs font-semibold"
              >
                Dashboard
              </button>
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="py-2 px-4 bg-[#5046E5] text-white rounded-lg text-xs font-semibold"
              >
                Login
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1E1B4B] border-b border-[#8B7CF6]/20 px-6 py-6 space-y-4 animate-fadeIn">
            <button
              onClick={() => {
                setCurrentView('landing');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-sm font-medium text-[#F5F7FF]"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 text-sm font-medium text-[#C7C1FF]"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="block w-full text-left py-2 text-sm font-medium text-[#C7C1FF]"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 text-sm font-medium text-[#C7C1FF]"
            >
              Contact
            </button>
            <button
              onClick={() => {
                setCurrentView('request-demo');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-sm font-medium text-[#C7C1FF]"
            >
              Request Demo
            </button>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              {currentUser ? (
                <>
                  <button
                    onClick={() => {
                      setCurrentView('dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#5046E5] rounded-xl"
                  >
                    Open Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setProfileModalOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-sm font-semibold text-[#F5F7FF] bg-white/5 rounded-xl border border-[#8B7CF6]/30"
                  >
                    Profile Settings
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setLoginModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center text-sm font-semibold text-white bg-[#5046E5] rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  Login <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Modals */}
      <AuthModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
      <ProfileSettingsModal isOpen={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
    </>
  );
};

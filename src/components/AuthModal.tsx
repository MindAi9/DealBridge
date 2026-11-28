import React, { useState } from 'react';
import { useDealBridge } from '../context/DealBridgeContext';
import { Shield, Mail, Lock, X, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { loginUser } = useDealBridge();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    const success = loginUser(email, password);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#1E1B4B] border border-[#8B7CF6]/40 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#C7C1FF] hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-[#5046E5] to-[#8B7CF6] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold font-['Manrope'] text-[#F5F7FF]">DealBridge Secure Login</h2>
          <p className="text-xs text-[#C7C1FF] mt-1">Authorized access for invited team members and admins only.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Business Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mindgpt1@gmail.com"
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
              />
            </div>
            <p className="text-[11px] text-[#C7C1FF]/70 mt-1">
              Admin Login: <code className="text-[#8B7CF6]">mindgpt1@gmail.com</code> / <code className="text-[#8B7CF6]">Ragib@8226</code>
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#C7C1FF]/50" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ragib@8226"
                className="w-full bg-[#0B0F1A] border border-[#8B7CF6]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#5046E5]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-[#5046E5] hover:bg-[#5046E5]/90 text-white font-semibold rounded-xl shadow-lg shadow-[#5046E5]/30 flex items-center justify-center gap-2 transition-all mt-2"
          >
            Sign In to Dashboard <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-white/10 text-center text-xs text-[#C7C1FF] space-y-2">
          <p>Don't have an approved account?</p>
          <a
            href="mailto:promotragib@proton.me?subject=Request%20DealBridge%20Account%20Access"
            className="inline-block py-2 px-4 bg-white/5 hover:bg-white/10 text-[#8B7CF6] font-semibold rounded-xl border border-[#8B7CF6]/30 transition-colors"
          >
            Request Access via Email (promotragib@proton.me)
          </a>
        </div>
      </div>
    </div>
  );
};

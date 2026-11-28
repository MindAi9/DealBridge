import React from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { DollarSign } from 'lucide-react';

export const CommissionEarningsTab: React.FC = () => {
  const { deals } = useDealBridge();

  const totalVolume = deals.reduce((acc, d) => acc + Number(d.brandBudget), 0);
  const totalPayout = deals.reduce((acc, d) => acc + Number(d.creatorAgreedPayment), 0);
  const totalCommission = deals.reduce((acc, d) => acc + Number(d.brokerageCommission), 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Commission & Earnings</h1>
        <p className="text-xs text-[#C7C1FF]">Transparent financial breakdown of all campaign budgets, creator payouts, and brokerage margins.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Total Campaign Volume</div>
          <div className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope']">${totalVolume.toLocaleString()}</div>
        </div>
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Total Creator Payouts</div>
          <div className="text-3xl font-extrabold text-[#F5F7FF] font-['Manrope']">${totalPayout.toLocaleString()}</div>
        </div>
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <div className="text-xs font-semibold text-[#C7C1FF] uppercase mb-1">Total Brokerage Earnings</div>
          <div className="text-3xl font-extrabold text-green-400 font-['Manrope']">${totalCommission.toLocaleString()}</div>
        </div>
      </div>

      {deals.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center text-xs text-[#C7C1FF]">
          No financial deal records available yet.
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-bold font-['Manrope'] text-[#F5F7FF] mb-4">Commission Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#8B7CF6]/20 text-[#C7C1FF]">
                  <th className="pb-3 font-semibold">Deal ID</th>
                  <th className="pb-3 font-semibold">Brand / Creator</th>
                  <th className="pb-3 font-semibold">Brand Budget</th>
                  <th className="pb-3 font-semibold">Creator Payout</th>
                  <th className="pb-3 font-semibold text-right">Commission Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {deals.map((d) => (
                  <tr key={d.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 font-mono text-[#8B7CF6]">{d.dealId}</td>
                    <td className="py-3.5 font-bold text-[#F5F7FF]">{d.brandName} &rarr; {d.creatorName}</td>
                    <td className="py-3.5 text-[#F5F7FF]">${Number(d.brandBudget).toLocaleString()}</td>
                    <td className="py-3.5 text-[#C7C1FF]">${Number(d.creatorAgreedPayment).toLocaleString()}</td>
                    <td className="py-3.5 text-right font-bold text-green-400">${Number(d.brokerageCommission).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

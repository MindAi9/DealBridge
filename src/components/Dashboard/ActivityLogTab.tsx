import React from 'react';
import { useDealBridge } from '../../context/DealBridgeContext';
import { Clock } from 'lucide-react';

export const ActivityLogTab: React.FC = () => {
  const { activityLogs } = useDealBridge();

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl p-6 shadow-xl">
        <h1 className="text-2xl font-bold text-[#F5F7FF] font-['Manrope']">Activity Log & Audit Trail</h1>
        <p className="text-xs text-[#C7C1FF]">Chronological record of saved business actions, profile updates, and deal approvals.</p>
      </div>

      {activityLogs.length === 0 ? (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/30 rounded-3xl p-12 text-center text-xs text-[#C7C1FF]">
          No activity logs recorded yet.
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-[#8B7CF6]/20 rounded-2xl shadow-xl overflow-hidden p-6">
          <div className="space-y-4">
            {activityLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-0">
                <div className="w-10 h-10 rounded-xl bg-[#0B0F1A] border border-[#8B7CF6]/30 flex items-center justify-center shrink-0 text-[#8B7CF6]">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#F5F7FF]">{log.action}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-[#5046E5]/20 text-[#8B7CF6] rounded-full">{log.category}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#C7C1FF]/70">
                    <span>User: <strong className="text-[#F5F7FF]">{log.userName}</strong></span>
                    <span>•</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export default function MobileFrame({ children }: MobileFrameProps) {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="relative">
        {/* Phone Body */}
        <div className="w-[320px] h-[680px] bg-black rounded-[2.5rem] p-2 shadow-2xl">
          {/* Screen */}
          <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
            
            {/* Android Status Bar */}
            <div className="h-8 bg-black text-white flex items-center justify-between px-6 text-sm relative z-50">
              <span className="font-medium">{currentTime}</span>
              <div className="flex items-center gap-1">
                <Signal size={16} className="text-white" />
                <Wifi size={16} className="text-white" />
                <Battery size={16} className="text-white" />
                <span className="text-xs ml-1">87%</span>
              </div>
            </div>

            {/* App Content */}
            <div className="h-[calc(100%-32px)] overflow-hidden relative">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
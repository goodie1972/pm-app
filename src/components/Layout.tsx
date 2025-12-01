import React from 'react';
import { Home, Image as ImageIcon, User, ChevronLeft, Calculator, Sparkles, Users } from 'lucide-react';
import { MainTab, SubView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeMainTab: MainTab;
  activeSubView: SubView;
  onMainTabChange: (tab: MainTab) => void;
  onBack: () => void;
  title?: string;
  onOpenAI: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeMainTab, 
  activeSubView,
  onMainTabChange, 
  onBack,
  title = "势能 POTENTIAL",
  onOpenAI
}) => {
  const isSubViewActive = activeSubView !== SubView.NONE;

  return (
    // Responsive Container:
    // Mobile: w-full, min-h-screen
    // Desktop (md): max-w-md, centered, shadow, rounded corners
    <div className="min-h-screen bg-pmGray flex flex-col w-full md:max-w-md md:mx-auto md:my-8 md:min-h-[calc(100vh-4rem)] md:rounded-[2rem] md:shadow-2xl md:overflow-hidden relative border-0 md:border border-gray-200">
      
      {/* Top Header */}
      <header className="bg-white text-pmBlue shadow-sm p-4 flex items-center justify-between sticky top-0 z-40 h-16 w-full">
        <div className="flex items-center gap-2 z-10 w-10">
          {isSubViewActive ? (
            <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
          ) : (
             <div className="w-6 h-6" /> // Spacer
          )}
        </div>
        
        <h1 className="text-lg font-bold truncate absolute left-1/2 transform -translate-x-1/2 w-3/5 text-center">
          {title}
        </h1>

        <div className="flex items-center justify-end gap-2 z-10 w-10">
           <button 
             onClick={onOpenAI} 
             className="p-1 hover:bg-gray-100 rounded-full transition-colors text-pmGold relative group"
             aria-label="Open AI Assistant"
           >
             <Sparkles className="w-6 h-6" />
             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse border border-white"></span>
           </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 scrollbar-hide relative w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      {/* Fixed positioning must be constrained to the max-w-md container on desktop using left-0 right-0 mx-auto */}
      {!isSubViewActive && (
        <nav className="bg-white border-t border-gray-200 fixed bottom-0 z-50 pb-safe w-full md:max-w-md left-0 right-0 mx-auto md:rounded-b-[2rem]">
          <div className="grid grid-cols-5 h-16">
            <button 
              onClick={() => onMainTabChange(MainTab.HOME)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeMainTab === MainTab.HOME ? 'text-pmBlue' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Home className={`w-5 h-5 ${activeMainTab === MainTab.HOME ? 'fill-current' : ''}`} />
              <span className="text-[9px] font-medium">首页</span>
            </button>

            <button 
              onClick={() => onMainTabChange(MainTab.PHOTOS)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeMainTab === MainTab.PHOTOS ? 'text-pmBlue' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <ImageIcon className={`w-5 h-5 ${activeMainTab === MainTab.PHOTOS ? 'fill-current' : ''}`} />
              <span className="text-[9px] font-medium">美照</span>
            </button>

            <button 
              onClick={() => onMainTabChange(MainTab.POINTS)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeMainTab === MainTab.POINTS ? 'text-pmBlue' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Calculator className={`w-5 h-5 ${activeMainTab === MainTab.POINTS ? 'fill-current' : ''}`} />
              <span className="text-[9px] font-medium">积分</span>
            </button>

            <button 
              onClick={() => onMainTabChange(MainTab.PARTNERS)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeMainTab === MainTab.PARTNERS ? 'text-pmBlue' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Users className={`w-5 h-5 ${activeMainTab === MainTab.PARTNERS ? 'fill-current' : ''}`} />
              <span className="text-[9px] font-medium">伙伴</span>
            </button>

            <button 
              onClick={() => onMainTabChange(MainTab.PROFILE)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeMainTab === MainTab.PROFILE ? 'text-pmBlue' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <User className={`w-5 h-5 ${activeMainTab === MainTab.PROFILE ? 'fill-current' : ''}`} />
              <span className="text-[9px] font-medium">我的</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};
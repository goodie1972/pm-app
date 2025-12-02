
import { useState } from 'react';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { Photos } from './pages/Photos';
import { Profile } from './pages/Profile';
import { Company } from './pages/Company';
import { Products } from './pages/Products';
import { Plan } from './pages/Plan';
import { Stories } from './pages/Stories';
import { Training } from './pages/Training';
import { FAQ } from './pages/FAQ';
import { PointsCalculator } from './pages/PointsCalculator';
import { Partners } from './pages/Partners';
import { AIAssistant } from './components/AIAssistant';
import { MainTab, SubView } from './types';
import type { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeMainTab, setActiveMainTab] = useState<MainTab>(MainTab.HOME);
  const [activeSubView, setActiveSubView] = useState<SubView>(SubView.NONE);
  const [isAIOpen, setIsAIOpen] = useState(false);

  // When switching main tabs, reset subview
  const handleMainTabChange = (tab: MainTab) => {
    setActiveMainTab(tab);
    setActiveSubView(SubView.NONE);
  };

  const handleSubViewNavigate = (view: SubView) => {
    setActiveSubView(view);
  };

  const handleBack = () => {
    setActiveSubView(SubView.NONE);
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const renderContent = () => {
    // If a subview is active, it overrides the main tab content
    if (activeSubView !== SubView.NONE) {
      switch (activeSubView) {
        case SubView.COMPANY: return <Company />;
        case SubView.PRODUCTS: return <Products />;
        case SubView.PLAN: return <Plan />;
        case SubView.STORIES: return <Stories />;
        case SubView.TRAINING: return <Training />;
        case SubView.FAQ: return <FAQ />;
        default: return null;
      }
    }

    // Otherwise render Main Tab
    switch (activeMainTab) {
      case MainTab.HOME: return <Home onNavigate={handleSubViewNavigate} />;
      case MainTab.PHOTOS: return <Photos />;
      case MainTab.POINTS: return <PointsCalculator />;
      case MainTab.PARTNERS: return <Partners />;
      case MainTab.PROFILE: return <Profile user={user} onLogout={() => setUser(null)} />;
      default: return <Home onNavigate={handleSubViewNavigate} />;
    }
  };

  const getPageTitle = () => {
    if (activeSubView !== SubView.NONE) {
      switch (activeSubView) {
        case SubView.COMPANY: return '公司介绍';
        case SubView.PRODUCTS: return '产品智库';
        case SubView.PLAN: return '制度剖析';
        case SubView.STORIES: return 'PM故事';
        case SubView.TRAINING: return '直播培训';
        case SubView.FAQ: return '常见问答';
        default: return '';
      }
    }
    switch (activeMainTab) {
      case MainTab.HOME: return '势能 POTENTIAL';
      case MainTab.PHOTOS: return '精彩瞬间';
      case MainTab.POINTS: return '积分助手';
      case MainTab.PARTNERS: return '伙伴 CRM';
      case MainTab.PROFILE: return '个人中心';
      default: return '势能 POTENTIAL';
    }
  };

  return (
    <Layout 
      activeMainTab={activeMainTab} 
      activeSubView={activeSubView}
      onMainTabChange={handleMainTabChange}
      onBack={handleBack}
      title={getPageTitle()}
      onOpenAI={() => setIsAIOpen(true)}
    >
      <div className="animate-fade-in">
        {renderContent()}
      </div>
      <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </Layout>
  );
}

export default App;

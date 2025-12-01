
import React, { useState, useEffect } from 'react';
import { SubView } from '../types';
import { CalendarWidget } from '../components/Calendar';
import { Building2, ShoppingBag, PieChart, MessageSquare, BookOpen, HelpCircle, ChevronRight, ChevronLeft } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: SubView) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 1, title: '新品上市: Acti-Plus', subtitle: '全新升级配方，双倍吸收', bg: 'bg-gradient-to-r from-blue-900 to-blue-700' },
    { id: 2, title: '全球总裁峰会', subtitle: '仅剩 3 天，立即报名', bg: 'bg-gradient-to-r from-yellow-600 to-yellow-500' },
    { id: 3, title: '本月特惠活动', subtitle: '买三送一，限时抢购', bg: 'bg-gradient-to-r from-purple-800 to-purple-600' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const menuItems = [
    { icon: Building2, label: '公司介绍', view: SubView.COMPANY, color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: ShoppingBag, label: '产品智库', view: SubView.PRODUCTS, color: 'text-green-600', bg: 'bg-green-50' },
    { icon: PieChart, label: '制度剖析', view: SubView.PLAN, color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: MessageSquare, label: 'PM故事', view: SubView.STORIES, color: 'text-orange-600', bg: 'bg-orange-50' },
    { icon: BookOpen, label: '直播培训', view: SubView.TRAINING, color: 'text-red-600', bg: 'bg-red-50' },
    { icon: HelpCircle, label: '常见问答', view: SubView.FAQ, color: 'text-teal-600', bg: 'bg-teal-50' },
  ];

  return (
    <div className="space-y-6 pb-6">
      {/* Carousel */}
      <div className="relative h-40 md:h-48 overflow-hidden rounded-b-2xl shadow-lg -mt-4 mx-[-16px] md:mx-0 md:rounded-2xl group">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'} ${slide.bg} flex flex-col justify-center px-8 text-white`}
          >
            <span className="px-2 py-0.5 bg-white/20 rounded text-[10px] w-fit mb-2 backdrop-blur-sm">精选推荐</span>
            <h2 className="text-2xl font-bold mb-1">{slide.title}</h2>
            <p className="text-white/80 text-sm">{slide.subtitle}</p>
          </div>
        ))}
        
        {/* Navigation Arrows */}
        <button 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 p-1.5 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-sm z-10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-sm z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-4 bg-white' : 'w-1 bg-white/50'}`} 
            />
          ))}
        </div>
      </div>

      {/* Quick Nav Grid */}
      <div className="grid grid-cols-3 gap-y-6 gap-x-4 px-2">
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => onNavigate(item.view)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className={`p-3.5 rounded-2xl ${item.bg} shadow-sm group-active:scale-95 transition-transform`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <span className="text-xs font-medium text-gray-700">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Calendar */}
      <div className="px-2">
        <CalendarWidget />
      </div>
    </div>
  );
};

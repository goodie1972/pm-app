
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Video } from 'lucide-react';
import { CalendarEvent } from '../types';

export const CalendarWidget: React.FC = () => {
  const [viewMode, setViewMode] = useState<'WEEK' | 'MONTH'>('WEEK');
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Dates synced with Training.tsx
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  // Mock Events - Synced with Training Sessions
  const events: CalendarEvent[] = [
    { id: '1', title: '全球总裁特别峰会直播', date: today, type: 'TRAINING', time: '20:00' },
    { id: '2', title: '团队早会', date: today, type: 'MEETING', time: '09:00' },
    { id: '3', title: 'IMM 晋升冲刺特训', date: tomorrow, type: 'TRAINING', time: '19:30' },
    { id: '4', title: '客户回访 (张总)', date: today, type: 'PERSONAL', time: '14:30' },
  ];

  const daysOfWeek = ['日', '一', '二', '三', '四', '五', '六'];
  
  const getDaysArray = () => {
    const arr = [];
    const current = new Date(selectedDate);
    if (viewMode === 'WEEK') {
      const day = current.getDay();
      current.setDate(current.getDate() - day);
      for (let i = 0; i < 7; i++) {
        arr.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }
    } else {
      // Simple month view approximation
      const day = current.getDay();
      current.setDate(current.getDate() - day);
      for (let i = 0; i < 7; i++) {
        arr.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }
    }
    return arr;
  };

  const days = getDaysArray();
  const todayStr = new Date().toDateString();

  const getDayEvents = (d: Date) => {
    const dStr = d.toISOString().split('T')[0];
    return events.filter(e => e.date === dStr);
  };

  const filteredEvents = events.filter(e => e.date === selectedDate.toISOString().split('T')[0]);

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-pmBlue" />
          {selectedDate.getFullYear()}年{selectedDate.getMonth() + 1}月
        </h3>
        <div className="flex bg-gray-100 rounded-lg p-1 text-xs font-medium">
          <button 
            onClick={() => setViewMode('WEEK')}
            className={`px-3 py-1 rounded-md transition-all ${viewMode === 'WEEK' ? 'bg-white shadow-sm text-pmBlue' : 'text-gray-500'}`}
          >
            周
          </button>
          <button 
            onClick={() => setViewMode('MONTH')}
            className={`px-3 py-1 rounded-md transition-all ${viewMode === 'MONTH' ? 'bg-white shadow-sm text-pmBlue' : 'text-gray-500'}`}
          >
            月
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 mb-4 text-center">
        {daysOfWeek.map(d => <div key={d} className="text-xs text-gray-400 mb-2">{d}</div>)}
        {days.map((date, idx) => {
          const isToday = date.toDateString() === todayStr;
          const isSelected = date.toDateString() === selectedDate.toDateString();
          const dayEvents = getDayEvents(date);
          const hasTraining = dayEvents.some(e => e.type === 'TRAINING');

          return (
            <div key={idx} className="flex flex-col items-center gap-1" onClick={() => setSelectedDate(date)}>
              <div className={`
                w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-colors cursor-pointer relative
                ${isSelected ? 'bg-pmBlue text-white shadow-md' : isToday ? 'bg-gray-100 text-pmBlue' : 'text-gray-700 hover:bg-gray-50'}
              `}>
                {date.getDate()}
                {/* Event Dot */}
                {dayEvents.length > 0 && !isSelected && (
                  <div className={`absolute bottom-1 w-1 h-1 rounded-full ${hasTraining ? 'bg-red-500' : 'bg-gray-400'}`}></div>
                )}
              </div>
              <span className="text-[10px] text-gray-400 scale-75 transform">
                {['初一', '初二', '初三', '初四', '初五', '初六', '初七'][idx % 7]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Schedule List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-gray-800">
            {selectedDate.getMonth() + 1}月{selectedDate.getDate()}日 安排
          </span>
          <button className="text-pmBlue text-xs font-medium flex items-center gap-1">
            <Plus className="w-3 h-3" /> 新建日程
          </button>
        </div>
        
        {filteredEvents.map(evt => (
          <div 
            key={evt.id} 
            className={`flex gap-3 items-start p-3 rounded-lg border-l-4 ${
              evt.type === 'TRAINING' ? 'bg-red-50 border-red-500' : 'bg-pmGray/50 border-pmGold'
            }`}
          >
            <div className="text-xs font-bold text-gray-500 mt-1 w-10">{evt.time}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                {evt.type === 'TRAINING' && <Video className="w-3 h-3 text-red-500 animate-pulse" />}
                <div className={`text-sm font-bold ${evt.type === 'TRAINING' ? 'text-red-700' : 'text-gray-800'}`}>
                  {evt.title}
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {evt.type === 'TRAINING' ? '直播培训 (已关联)' : evt.type}
              </div>
            </div>
          </div>
        ))}
        {filteredEvents.length === 0 && <div className="text-center text-gray-400 text-sm py-4">暂无日程</div>}
      </div>
    </div>
  );
};

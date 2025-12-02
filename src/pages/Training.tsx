
import React, { useState } from 'react';
import { PlayCircle, Video, Calendar, Copy, Monitor } from 'lucide-react';
import type { TrainingSession } from '../types';
import { Button } from '../components/Button';

// Mock Data synced with Calendar
const SESSIONS: TrainingSession[] = [
  // LIVE SESSIONS (Matches Calendar dates roughly)
  {
    id: 'L1',
    title: '全球总裁特别峰会直播',
    speaker: 'Rolf Sorg',
    date: new Date().toISOString().split('T')[0], // Today
    time: '20:00',
    thumbnailUrl: 'https://picsum.photos/400/225?random=22',
    type: 'Live',
    duration: 'LIVE',
    platform: 'ZOOM',
    meetingId: '888 123 4567'
  },
  {
    id: 'L2',
    title: 'IMM 晋升冲刺特训',
    speaker: '王总监',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '19:30',
    thumbnailUrl: 'https://picsum.photos/400/225?random=23',
    type: 'Live',
    duration: 'LIVE',
    platform: 'TENCENT',
    meetingId: '123-456-789'
  },
  // REPLAYS - THIS WEEK
  {
    id: 'R1',
    title: 'NTC 技术深度解析 (上)',
    speaker: 'Dr. Tobias',
    date: '2023-10-25',
    time: '10:00',
    thumbnailUrl: 'https://picsum.photos/400/225?random=21',
    type: 'Video',
    duration: '60 min',
    weekGroup: '本周回顾'
  },
  {
    id: 'R2',
    title: '如何快速启动新人',
    speaker: 'Emily VP',
    date: '2023-10-24',
    time: '14:00',
    thumbnailUrl: 'https://picsum.photos/400/225?random=20',
    type: 'Video',
    duration: '45 min',
    weekGroup: '本周回顾'
  },
  // REPLAYS - LAST WEEK
  {
    id: 'R3',
    title: 'FitLine 皮肤管理讲座',
    speaker: '美容专家 Lisa',
    date: '2023-10-18',
    time: '20:00',
    thumbnailUrl: 'https://picsum.photos/400/225?random=24',
    type: 'Video',
    duration: '55 min',
    weekGroup: '上周精选'
  }
];

export const Training: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Grouping Logic
  const liveSessions = SESSIONS.filter(s => s.type === 'Live');
  const replayGroups = SESSIONS.filter(s => s.type === 'Video').reduce((acc, session) => {
    const group = session.weekGroup || '往期回放';
    if (!acc[group]) acc[group] = [];
    acc[group].push(session);
    return acc;
  }, {} as Record<string, TrainingSession[]>);

  return (
    <div className="space-y-8 pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-pmBlue">直播培训</h1>
          <p className="text-gray-500">专家授课 · 实时互动 · 赋能成长</p>
        </div>
      </div>

      {/* Live Section - Featured */}
      {liveSessions.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-bold text-lg text-red-600 flex items-center gap-2 animate-pulse">
            <span className="w-2 h-2 bg-red-600 rounded-full"></span>
            即将开始 / 直播中
          </h2>
          {liveSessions.map(session => (
            <div key={session.id} className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden flex flex-col md:flex-row">
               <div className="md:w-5/12 relative h-48 md:h-auto">
                 <img src={session.thumbnailUrl} alt={session.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                   <div className="bg-red-600/90 text-white px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-sm flex items-center gap-2">
                     <Video className="w-4 h-4" /> LIVE
                   </div>
                 </div>
               </div>
               
               <div className="p-6 md:w-7/12 flex flex-col justify-center">
                 <div className="text-sm font-bold text-pmBlue mb-1">{session.date} {session.time}</div>
                 <h3 className="text-xl font-bold text-gray-800 mb-2 leading-tight">{session.title}</h3>
                 <p className="text-gray-500 text-sm mb-4">主讲人: {session.speaker}</p>
                 
                 {/* Meeting Info Card */}
                 <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-4">
                   <div className="flex items-center justify-between mb-2">
                     <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-pmGold" />
                        <span className="text-xs font-bold text-gray-500 uppercase">{session.platform} 会议</span>
                     </div>
                     <div className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded border border-green-200">账号已绑定</div>
                   </div>
                   <div className="flex items-center gap-3">
                     <span className="text-lg font-mono font-bold text-gray-800 tracking-wider">{session.meetingId}</span>
                     <button 
                       onClick={() => session.meetingId && handleCopy(session.meetingId)}
                       className="text-xs text-pmBlue font-medium hover:underline flex items-center gap-1"
                     >
                       <Copy className="w-3 h-3" />
                       {copiedId === session.meetingId ? '已复制' : '复制'}
                     </button>
                   </div>
                 </div>

                 <Button className="w-full rounded-full" variant="gold">
                   立即进入会议
                 </Button>
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Weekly Replays */}
      {Object.entries(replayGroups).map(([group, sessions]) => (
        <div key={group} className="space-y-4">
          <h2 className="font-bold text-lg text-gray-800 border-l-4 border-pmBlue pl-3">{group}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sessions.map(session => (
              <div key={session.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-32 h-20 rounded-lg overflow-hidden relative shrink-0">
                   <img src={session.thumbnailUrl} alt={session.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                   <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <PlayCircle className="w-8 h-8 text-white/90" />
                   </div>
                   <div className="absolute bottom-1 right-1 bg-black/60 text-[10px] text-white px-1 rounded">
                     {session.duration}
                   </div>
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                   <div>
                     <h3 className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-pmBlue transition-colors">{session.title}</h3>
                     <div className="text-xs text-gray-500 mt-1">讲师: {session.speaker}</div>
                   </div>
                   <div className="flex items-center gap-1 text-[10px] text-gray-400">
                     <Calendar className="w-3 h-3" />
                     {session.date}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

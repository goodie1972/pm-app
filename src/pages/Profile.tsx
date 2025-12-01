import React, { useState, useRef } from 'react';
import { User as UserType } from '../types';
import { Settings, LogOut, FileText, ShoppingCart, Award, Zap, TrendingUp, Users, ChevronRight, CreditCard, Camera } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfileProps {
  user: UserType;
  onLogout: () => void;
}

const chartData = [
  { name: '1月', pv: 4000 },
  { name: '2月', pv: 3000 },
  { name: '3月', pv: 2000 },
  { name: '4月', pv: 2780 },
  { name: '5月', pv: 1890 },
  { name: '6月', pv: 2390 },
];

export const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const [avatar, setAvatar] = useState<string | null>(user.avatarUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="pb-6">
      {/* Header */}
      <div className="bg-pmBlue text-white p-6 pb-12 rounded-b-[2.5rem] relative">
        <div className="flex items-center gap-4">
          
          {/* Editable Avatar */}
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-pmGold flex items-center justify-center text-2xl font-bold text-pmGold overflow-hidden relative">
              {avatar ? (
                <img src={avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user.name.charAt(0)
              )}
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            
            {/* Edit Badge */}
            <div className="absolute bottom-0 right-0 bg-pmGold p-1 rounded-full border border-pmBlue shadow-sm">
              <Camera className="w-3 h-3 text-white" />
            </div>

            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 bg-pmGold text-[10px] font-bold rounded text-white shadow-sm">{user.level}</span>
              <span className="text-xs text-white/70">ID: {user.id}</span>
            </div>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Settings className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Stats Cards (Floating) */}
      <div className="px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 grid grid-cols-2 gap-4">
          <div className="text-center border-r border-gray-100">
            <div className="text-gray-500 text-xs mb-1">本月积分 (PV)</div>
            <div className="text-xl font-bold text-pmBlue">3,450</div>
          </div>
          <div className="text-center">
            <div className="text-gray-500 text-xs mb-1">团队总业绩</div>
            <div className="text-xl font-bold text-pmGold">124.5k</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 mt-6 space-y-6">
        
        {/* Performance Chart */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-pmBlue" /> 业绩趋势
          </h3>
          <div className="h-48">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', fontSize: '12px' }}
                  cursor={{ fill: '#F5F7FA' }}
                />
                <Bar dataKey="pv" fill="#0A2540" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Menu List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {[
            { icon: FileText, label: '我的订单', val: '2个待发货' },
            { icon: CreditCard, label: '我的钱包', val: '¥12,400' },
            { icon: Award, label: '我的证书', val: '' },
            { icon: Users, label: '客户列表', val: '' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-lg text-pmBlue">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{item.val}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Logout */}
        <button 
          onClick={onLogout}
          className="w-full bg-white text-red-500 py-3 rounded-xl shadow-sm border border-gray-100 font-medium flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-4 h-4" /> 退出登录
        </button>
      </div>
    </div>
  );
};
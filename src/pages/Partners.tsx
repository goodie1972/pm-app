
import React, { useState } from 'react';
import { Users, UserPlus, Phone, MessageCircle, MoreHorizontal, Clock, ChevronDown, ChevronRight, Search, Briefcase, Plus, Filter } from 'lucide-react';

// --- Types for Partners Module ---

type OpportunityStatus = 'ALL' | 'POTENTIAL' | 'EXPERIENCING' | 'SIGNED' | 'LOST';

interface Opportunity {
  id: number;
  name: string;
  status: Exclude<OpportunityStatus, 'ALL'>;
  statusLabel: string;
  tag: string;
  date: string;
  avatarColor: string;
}

interface TeamMember {
  id: string;
  name: string;
  level: string;
  pv: number;
  members: TeamMember[];
  avatarColor: string;
}

interface FollowUp {
  id: string;
  customer: string;
  action: string;
  note: string;
  date: string;
  status: 'PENDING' | 'COMPLETED';
}

// --- Mock Data ---

const CRM_DATA: Opportunity[] = [
  { id: 1, name: '李总', status: 'POTENTIAL', statusLabel: '潜在客户', tag: '意向强', date: '3天前', avatarColor: 'bg-blue-100 text-blue-600' },
  { id: 2, name: 'Amy', status: 'EXPERIENCING', statusLabel: '体验中', tag: '睡眠改善', date: '1天前', avatarColor: 'bg-orange-100 text-orange-600' },
  { id: 3, name: '王大妈', status: 'SIGNED', statusLabel: '已签约', tag: '复购用户', date: '1周前', avatarColor: 'bg-green-100 text-green-600' },
  { id: 4, name: '陈经理', status: 'LOST', statusLabel: '已流失', tag: '价格异议', date: '1个月前', avatarColor: 'bg-gray-100 text-gray-500' },
  { id: 5, name: '张医师', status: 'POTENTIAL', statusLabel: '潜在客户', tag: '咨询制度', date: '刚刚', avatarColor: 'bg-purple-100 text-purple-600' },
  { id: 6, name: '刘教练', status: 'EXPERIENCING', statusLabel: '体验中', tag: '体能恢复', date: '2天前', avatarColor: 'bg-yellow-100 text-yellow-600' },
];

const FOLLOW_UPS: FollowUp[] = [
  { id: '1', customer: '李总', action: '电话回访', note: '询问小红饮用感受，反馈有点发热，解释是正常反应。', date: '今天 10:30', status: 'COMPLETED' },
  { id: '2', customer: '张医师', action: '发送资料', note: '需要制度剖析PDF和科隆名单认证链接。', date: '今天 14:00', status: 'PENDING' },
  { id: '3', customer: 'Amy', action: '邀约直播', note: '邀请参加周三晚上的总裁峰会直播。', date: '昨天', status: 'COMPLETED' },
];

const TEAM_STRUCTURE: TeamMember = {
  id: 'ROOT', name: '我 (王志强)', level: 'IMM', pv: 12500, avatarColor: 'bg-pmBlue text-white',
  members: [
    {
      id: 'L1-1', name: '陈晓明', level: 'MM', pv: 5200, avatarColor: 'bg-blue-50 text-blue-600',
      members: [
        { id: 'L2-1', name: '赵丽', level: 'M', pv: 2100, members: [], avatarColor: 'bg-gray-50 text-gray-600' },
        { id: 'L2-2', name: '钱伟', level: 'M', pv: 1800, members: [], avatarColor: 'bg-gray-50 text-gray-600' },
      ]
    },
    {
      id: 'L1-2', name: 'Sarah Liu', level: 'SM', pv: 3400, avatarColor: 'bg-purple-50 text-purple-600',
      members: [
         { id: 'L2-3', name: 'Tom', level: 'TP', pv: 800, members: [], avatarColor: 'bg-gray-50 text-gray-600' },
      ]
    },
    {
      id: 'L1-3', name: '王大力', level: 'M', pv: 1100, members: [], avatarColor: 'bg-green-50 text-green-600',
    }
  ]
};

// --- Components ---

const TeamNode: React.FC<{ member: TeamMember; depth?: number }> = ({ member, depth = 0 }) => {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = member.members.length > 0;

  return (
    <div className="select-none">
      <div 
        className={`flex items-center justify-between p-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${depth === 0 ? 'bg-white' : ''}`}
        style={{ paddingLeft: `${depth * 20 + 12}px` }}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          {hasChildren ? (
            <div className="text-gray-400 w-4 h-4 flex items-center justify-center">
               {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </div>
          ) : (
            <div className="w-4 h-4" /> 
          )}
          
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${member.avatarColor}`}>
            {member.name.charAt(0)}
          </div>
          
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-800">{member.name}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 font-medium border border-gray-200">
                {member.level}
              </span>
            </div>
            {depth === 0 && <div className="text-[10px] text-pmGold font-medium">团队核心</div>}
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm font-bold text-pmBlue">{member.pv.toLocaleString()} PV</div>
          <div className="text-[10px] text-gray-400">小组业绩</div>
        </div>
      </div>

      {expanded && hasChildren && (
        <div className="bg-gray-50/30">
          {member.members.map(child => (
            <TeamNode key={child.id} member={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const Partners: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'TEAM' | 'CRM'>('CRM');
  const [oppFilter, setOppFilter] = useState<OpportunityStatus>('ALL');

  const filteredOpportunities = oppFilter === 'ALL' 
    ? CRM_DATA 
    : CRM_DATA.filter(item => item.status === oppFilter);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'POTENTIAL': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'EXPERIENCING': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'SIGNED': return 'bg-green-50 text-green-600 border-green-100';
      case 'LOST': return 'bg-gray-50 text-gray-500 border-gray-200';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="min-h-full bg-gray-50/50">
      {/* Top Tabs */}
      <div className="bg-white p-2 sticky top-0 z-20 shadow-sm flex gap-2">
        <button
          onClick={() => setActiveTab('CRM')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'CRM' ? 'bg-pmBlue text-white shadow-md' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
          }`}
        >
          <Briefcase className="w-4 h-4" /> 客户管理 (CRM)
        </button>
        <button
          onClick={() => setActiveTab('TEAM')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'TEAM' ? 'bg-pmBlue text-white shadow-md' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
          }`}
        >
          <Users className="w-4 h-4" /> 团队架构
        </button>
      </div>

      <div className="p-4 space-y-6 animate-fade-in">
        
        {/* === CRM VIEW === */}
        {activeTab === 'CRM' && (
          <>
            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:border-pmBlue/30 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-pmBlue/5 flex items-center justify-center group-hover:bg-pmBlue/10 transition-colors">
                  <UserPlus className="w-5 h-5 text-pmBlue" />
                </div>
                <span className="text-sm font-bold text-gray-700">添加新人</span>
              </button>
              <button className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:border-pmBlue/30 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-pmGold/10 flex items-center justify-center group-hover:bg-pmGold/20 transition-colors">
                  <Search className="w-5 h-5 text-pmGold" />
                </div>
                <span className="text-sm font-bold text-gray-700">搜索客户</span>
              </button>
            </div>

            {/* Opportunity List Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                   <h3 className="font-bold text-gray-800 flex items-center gap-2">
                     <Filter className="w-4 h-4 text-pmGold" /> 商机名单
                   </h3>
                   <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">共 {filteredOpportunities.length} 人</span>
                </div>

                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {[
                    { id: 'ALL', label: '全部' },
                    { id: 'POTENTIAL', label: '潜在' },
                    { id: 'EXPERIENCING', label: '体验中' },
                    { id: 'SIGNED', label: '已签约' },
                    { id: 'LOST', label: '已流失' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setOppFilter(tab.id as OpportunityStatus)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[10px] font-medium transition-all ${
                        oppFilter === tab.id 
                          ? 'bg-pmBlue text-white shadow-sm' 
                          : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-gray-50">
                {filteredOpportunities.map(opp => (
                  <div key={opp.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${opp.avatarColor}`}>
                        {opp.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-bold text-gray-800">{opp.name}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded border ${getStatusColor(opp.status)}`}>
                            {opp.statusLabel}
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-400 flex items-center gap-2">
                          <span>{opp.tag}</span>
                          <span className="w-0.5 h-0.5 bg-gray-300 rounded-full"></span>
                          <span>{opp.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                       <button className="p-2 bg-white rounded-full text-gray-400 hover:text-green-500 border border-gray-200 shadow-sm transition-colors">
                         <Phone className="w-3.5 h-3.5" />
                       </button>
                       <button className="p-2 bg-white rounded-full text-gray-400 hover:text-pmBlue border border-gray-200 shadow-sm transition-colors">
                         <MessageCircle className="w-3.5 h-3.5" />
                       </button>
                    </div>
                  </div>
                ))}
                {filteredOpportunities.length === 0 && (
                   <div className="text-center py-8 text-gray-400 text-xs">暂无该状态客户</div>
                )}
              </div>
            </div>

            {/* Follow-up Records */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-pmGold" /> 近期回访记录
              </h3>
              <div className="space-y-4">
                {FOLLOW_UPS.map((record, i) => (
                  <div key={record.id} className="relative pl-4 border-l-2 border-gray-100 last:pb-0">
                    <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white ${record.status === 'COMPLETED' ? 'bg-green-400' : 'bg-orange-400'}`}></div>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-gray-800">{record.customer} <span className="text-gray-400 font-normal">· {record.action}</span></span>
                      <span className="text-[10px] text-gray-400">{record.date}</span>
                    </div>
                    <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg leading-relaxed">
                      {record.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* === TEAM VIEW === */}
        {activeTab === 'TEAM' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-pmBlue text-white">
              <h3 className="font-bold text-lg mb-1">我的团队架构</h3>
              <p className="text-xs text-white/70">数据来源模拟：PM国际(HK) / 系统自动更新</p>
            </div>
            
            <div className="overflow-x-auto">
               <TeamNode member={TEAM_STRUCTURE} />
            </div>

            <div className="p-4 bg-gray-50 text-xs text-gray-500 text-center border-t border-gray-100">
              * 级别显示基于上月结算数据，仅供参考。
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

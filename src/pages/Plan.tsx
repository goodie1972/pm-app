
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip } from 'recharts';
import { CheckCircle, TrendingUp, Users, Award, Car, Plane, Umbrella } from 'lucide-react';

// Adjusted to reflect realistic PM Marketing Plan structure
const data = [
  { name: '直接销售利润 (零售)', value: 20, color: '#0A2540' }, // Retail Profit
  { name: '批发差额奖金', value: 15, color: '#334155' }, // Wholesale
  { name: '第一代奖金 (10%)', value: 10, color: '#D4AF37' }, // Firstline
  { name: '6代管理奖金 (3-5%)', value: 30, color: '#4B5563' }, // Royalty
  { name: '领导奖金 (2-21%)', value: 25, color: '#9CA3AF' }, // Top Management
];

export const Plan: React.FC = () => {
  return (
    <div className="space-y-8 pb-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-pmBlue mb-4">制度剖析</h1>
        <p className="text-gray-600 text-sm md:text-base">PM-International 提供的不仅仅是收入，而是一个公平、透明且无限可能的职业生涯。</p>
      </div>

      {/* Hero Chart Section */}
      <div className="grid md:grid-cols-2 gap-8 items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">多重收入管道</h3>
          <p className="text-sm text-gray-500 mb-6">通过 7 大奖金构成的复合式收入模型</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ReTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="space-y-3">
           <h4 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-2">收入构成详解</h4>
           {data.map((item, i) => (
             <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
               <div className="flex items-center gap-3">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                 <span className="text-sm font-medium text-gray-700">{item.name}</span>
               </div>
               <span className="text-xs font-bold text-gray-400">{item.value}%</span>
             </div>
           ))}
        </div>
      </div>

      {/* Ranks & Requirements */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-pmBlue flex items-center gap-2">
          <Award className="w-6 h-6 text-pmGold" /> 晋升阶梯
        </h2>
        
        <div className="bg-white p-6 rounded-xl border-l-4 border-pmBlue shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-50 rounded-lg shrink-0">
              <TrendingUp className="w-6 h-6 text-pmBlue" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-gray-800">关键第一步：IMM (国际营销经理)</h4>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                成为 IMM 是开启所有高阶奖励的钥匙。
                <br/><strong className="text-pmBlue">达成条件：</strong>
                <ul className="list-disc pl-4 mt-1 space-y-1">
                  <li>小组业绩 (GV) 达到 10,000 点</li>
                  <li>拥有 3 条活跃的管理线 (每条线至少含有 Manager 级别)</li>
                </ul>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-pmGold shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-yellow-50 rounded-lg shrink-0">
              <Users className="w-6 h-6 text-pmGold" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-gray-800">深度奖金：6代管理奖</h4>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                不仅奖励您的直接推荐，更奖励您对团队的深度辅导。
                <br/>您可以获得最多 6 代合格经理团队业绩的 5% - 3% 不等的管理奖金。
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Special Incentives */}
      <div>
        <h2 className="text-xl font-bold text-pmBlue mb-6">特别福利计划</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl relative overflow-hidden group">
            <Car className="w-8 h-8 text-pmGold mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">汽车奖励</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              从 IMM 级别开始，即可申请 BMW 汽车津贴。级别越高，津贴额度越高，最高可全额资助您的豪车梦想。
            </p>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Car className="w-32 h-32" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-500 text-white p-6 rounded-2xl relative overflow-hidden group">
            <Plane className="w-8 h-8 text-white mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">环球旅游</h4>
            <p className="text-xs text-blue-100 leading-relaxed">
              免费参与公司组织的豪华旅游。欧洲 IMM 培训、世界巡游 (World Tour) 以及总统级别的尊贵之旅。
            </p>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Plane className="w-32 h-32" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-pmGold to-yellow-600 text-white p-6 rounded-2xl relative overflow-hidden group">
            <Umbrella className="w-8 h-8 text-white mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="font-bold text-lg mb-2">养老计划</h4>
            <p className="text-xs text-yellow-100 leading-relaxed">
              与全球顶尖保险公司 Allianz 合作。公司与您各承担 50%，为您的未来提供坚实的养老保障。
            </p>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Umbrella className="w-32 h-32" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const faqs = [
  { q: '喝完小红后皮肤发红发热正常吗？', a: '这是正常的“烟酸反应”。Activize中的维生素B3（烟酸）会促进毛细血管扩张，加速血液循环和氧气输送。通常在10-30分钟内消退，这是产品起效的标志。' },
  { q: '基础套餐怎么喝效果最好？', a: '建议早上空腹饮用 PowerCocktail（大白+小红），用常温水冲泡，激活一天能量。晚上睡前30分钟饮用 Restorate（小白），小口慢饮，帮助睡眠和排毒。' },
  { q: '会员级别如何维持？', a: '要维持相应级别并领取奖金，通常需要保持活跃状态（个人或小组业绩达到600PV）。建议使用自动购货计划 (Auto-ship) 以确保资格。' },
  { q: '孕妇或儿童可以喝吗？', a: '基础产品如 PowerCocktail Junior 专为儿童设计。孕妇建议咨询医生，通常基础营养素是安全的，但部分功能性产品（如倍举）需谨慎。' }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const filtered = faqs.filter(f => f.q.includes(search) || f.a.includes(search));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-pmBlue text-center">常见问答</h1>
      
      <div className="relative">
        <input
          type="text"
          placeholder="搜索关键词，例如：小红、好转反应..."
          className="w-full px-5 py-3 pl-12 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pmBlue/20 shadow-sm"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
      </div>

      <div className="space-y-4">
        {filtered.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span className="font-bold text-gray-800">{item.q}</span>
              {openIndex === idx ? <ChevronUp className="text-pmBlue" /> : <ChevronDown className="text-gray-400" />}
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-6 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-50 mt-2 pt-4">
                {item.a}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            没有找到相关问题，请尝试咨询右下角的 AI 智能助手。
          </div>
        )}
      </div>
    </div>
  );
};
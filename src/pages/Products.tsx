
import React, { useState } from 'react';
import { Product } from '../types';
import { Filter, Star, ShoppingBag, Zap } from 'lucide-react';
import { Button } from '../components/Button';

// Data based on PM-International / FitLine Portfolio
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'FitLine 基础套餐 (Optimal Set)',
    category: 'Set',
    description: '早晚全能组合。PowerCocktail 提供能量与免疫支持，Restorate 帮助夜间恢复与酸碱平衡。NTC 技术确保营养精准吸收。',
    price: 980,
    points: 103,
    imageUrl: 'https://picsum.photos/400/400?random=1',
    benefits: ['NTC技术', '全天候营养', '免疫支持']
  },
  {
    id: '2',
    name: 'FitLine PowerCocktail (大白)',
    category: 'Foundation',
    description: '二合一配方（Basics + Activize）。富含水果、蔬菜、谷物纤维、乳酸菌及抗氧化剂，支持能量代谢与消化系统健康。',
    price: 850,
    points: 90,
    imageUrl: 'https://picsum.photos/400/400?random=2',
    benefits: ['消化健康', '能量提升', '免疫系统']
  },
  {
    id: '3',
    name: 'FitLine Restorate (小白)',
    category: 'Restoration',
    description: '富含钙、镁、铁、钾、锌、硒、铜、锰、铬及维生素D。有助于骨骼健康，促进夜间再生，平衡体内酸碱环境。',
    price: 240,
    points: 22,
    imageUrl: 'https://picsum.photos/400/400?random=3',
    benefits: ['酸碱平衡', '矿物质补充', '优质睡眠']
  },
  {
    id: '4',
    name: 'FitLine Activize Oxyplus (小红)',
    category: 'Energy',
    description: '富含B族维生素与维生素C。促进能量代谢，不仅提供持久体能，更能提升专注力与精神状态。包含专利海藻提取物。',
    price: 320,
    points: 36,
    imageUrl: 'https://picsum.photos/400/400?random=4',
    benefits: ['提升专注', '抗疲劳', '促进微循环']
  },
  {
    id: '5',
    name: 'FitLine Munogen (倍举)',
    category: 'Energy',
    description: '独家结合红菠菜提取物与L-精氨酸。支持一氧化氮生成，优化血液循环，是运动爱好者与心血管健康关注者的首选。',
    price: 560,
    points: 52,
    imageUrl: 'https://picsum.photos/400/400?random=5',
    benefits: ['血管弹性', '耐力提升', '一氧化氮']
  },
  {
    id: '6',
    name: 'FitLine ProShape All-in-1 (代餐)',
    category: 'Weight',
    description: '美味的体重管理方案。富含优质蛋白、绿咖啡豆提取物、马黛茶与荨麻提取物。提供全面营养的同时控制热量摄入。',
    price: 480,
    points: 45,
    imageUrl: 'https://picsum.photos/400/400?random=6',
    benefits: ['体重管理', '饱腹感', '均衡营养']
  },
  {
    id: '7',
    name: 'FitLine Generation 50+',
    category: 'AntiAging',
    description: '专为50岁以上人群设计。添加辅酶Q10、人参提取物、叶黄素与Omega-3。支持心脏、大脑与视力健康。',
    price: 1100,
    points: 110,
    imageUrl: 'https://picsum.photos/400/400?random=7',
    benefits: ['心脏健康', '脑力支持', '视力保护']
  },
  {
    id: '8',
    name: 'FitLine Beauty (胶原蛋白)',
    category: 'AntiAging',
    description: '独家NTC技术加持的胶原蛋白肽。结合黑米提取物、猕猴桃提取物等，由内而外滋养皮肤、头发与指甲。',
    price: 520,
    points: 50,
    imageUrl: 'https://picsum.photos/400/400?random=8',
    benefits: ['皮肤弹性', '抗氧化', '指甲头发']
  },
];

export const Products: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = [
    { id: 'All', label: '全部' },
    { id: 'Set', label: '套餐' },
    { id: 'Foundation', label: '基础' },
    { id: 'Energy', label: '能量' },
    { id: 'Restoration', label: '恢复' },
    { id: 'Weight', label: '塑形' },
    { id: 'AntiAging', label: '抗衰' }
  ];
  
  const filteredProducts = filter === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-pmBlue">产品智库</h1>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                filter === cat.id 
                  ? 'bg-pmBlue text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
            <div className="relative h-48 overflow-hidden bg-gray-50">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-pmBlue shadow-sm flex items-center gap-1">
                <Zap className="w-3 h-3 text-pmGold fill-current" />
                {product.points} PV
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-pmGold bg-yellow-50 px-2 py-0.5 rounded-full uppercase tracking-wider">{product.category}</span>
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2 truncate">{product.name}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4 h-10 leading-relaxed">{product.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {product.benefits.slice(0, 3).map((b, i) => (
                  <span key={i} className="text-[10px] bg-gray-50 text-gray-600 px-2 py-1 rounded-full border border-gray-200">
                    {b}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <span className="text-xl font-bold text-pmBlue">¥{product.price}</span>
                <Button variant="outline" className="!py-1 !px-3 !text-xs rounded-full">
                  详情
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

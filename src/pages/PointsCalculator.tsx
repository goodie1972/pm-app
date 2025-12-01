import React, { useState } from 'react';
import { Search, Plus, Minus, Trash2, Calculator, TrendingUp, List } from 'lucide-react';

interface CalcProduct {
  id: string;
  name: string;
  points: number;
  price: number;
}

interface CartItem extends CalcProduct {
  quantity: number;
}

// Consolidated Product Data
const PRODUCTS_DB: CalcProduct[] = [
  { id: '1', name: '基础套餐 (Optimal Set)', points: 103, price: 980 },
  { id: '2', name: '小红 (Activize)', points: 36, price: 320 },
  { id: '3', name: '小白 (Restorate)', points: 22, price: 240 },
  { id: '4', name: '大白 (PowerCocktail)', points: 90, price: 850 },
  { id: '5', name: '倍举 (Munogen)', points: 52, price: 560 },
  { id: '6', name: '氨基酸 (ProShape)', points: 45, price: 480 },
  { id: '7', name: '鱼油 (Omega 3)', points: 30, price: 300 },
  { id: '8', name: '辅酶 Q10', points: 35, price: 350 },
  { id: '9', name: '儿童餐 (Junior)', points: 25, price: 280 },
  { id: '10', name: '抗皱霜 (Forever)', points: 60, price: 680 },
];

export const PointsCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'LIST' | 'CALC' | 'SIM'>('LIST');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Calculator State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS_DB[0].id);

  // Computed
  const filteredProducts = PRODUCTS_DB.filter(p => 
    p.name.includes(searchTerm)
  );

  const totalPoints = cart.reduce((sum, item) => sum + (item.points * item.quantity), 0);
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const addToCart = () => {
    const product = PRODUCTS_DB.find(p => p.id === selectedProductId);
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    if (window.confirm('确定要清空计算器吗？')) {
      setCart([]);
    }
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'LIST':
        return (
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索产品..."
                className="w-full px-4 py-3 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pmBlue/20"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-12 bg-gray-50 p-3 text-xs font-bold text-gray-500 border-b border-gray-200">
                <div className="col-span-6">产品名称</div>
                <div className="col-span-3 text-right">价格</div>
                <div className="col-span-3 text-right">积分 (PV)</div>
              </div>
              <div className="divide-y divide-gray-100">
                {filteredProducts.map(p => (
                  <div key={p.id} className="grid grid-cols-12 p-4 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-6 font-medium text-gray-800 text-sm">{p.name}</div>
                    <div className="col-span-3 text-right text-gray-600 text-sm">¥{p.price}</div>
                    <div className="col-span-3 text-right font-bold text-pmBlue text-sm">{p.points}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'CALC':
        return (
          <div className="space-y-6 pb-24">
             {/* Add Item Section */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4">
               <div className="flex flex-col gap-2">
                 <label className="text-xs font-bold text-gray-500">选择产品</label>
                 <select 
                   value={selectedProductId}
                   onChange={(e) => setSelectedProductId(e.target.value)}
                   className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pmBlue/50"
                 >
                   {PRODUCTS_DB.map(p => (
                     <option key={p.id} value={p.id}>{p.name} (PV: {p.points})</option>
                   ))}
                 </select>
               </div>
               <button 
                 onClick={addToCart}
                 className="w-full py-3 bg-pmBlue text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 active:scale-95 transition-all"
               >
                 <Plus className="w-5 h-5" /> 添加到计算列表
               </button>
            </div>

            {/* List */}
            {cart.length > 0 ? (
              <div className="space-y-3">
                <div className="flex justify-between items-center px-1">
                  <h3 className="font-bold text-gray-700">已选清单 ({cart.length})</h3>
                  <button onClick={clearCart} className="text-xs text-red-500 flex items-center gap-1">
                    <Trash2 className="w-3 h-3" /> 清空
                  </button>
                </div>
                {cart.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-bold text-gray-800 text-sm">{item.name}</div>
                      <div className="text-xs text-gray-500 mt-1">单价: {item.points} PV</div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded shadow-sm transition-colors text-gray-600">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded shadow-sm transition-colors text-pmBlue">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      
                      <div className="w-16 text-right">
                        <div className="text-sm font-bold text-pmBlue">{item.points * item.quantity} PV</div>
                      </div>

                      <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <Calculator className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>暂无添加产品</p>
              </div>
            )}

            {/* Sticky Bottom Total */}
            {cart.length > 0 && (
              <div className="fixed bottom-20 left-4 right-4 max-w-md mx-auto z-30">
                <div className="bg-pmBlue text-white p-4 rounded-xl shadow-lg flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white/60">预计金额 ¥{totalAmount}</div>
                    <div className="text-sm font-medium">总积分</div>
                  </div>
                  <div className="text-2xl font-bold text-pmGold">{totalPoints} PV</div>
                </div>
              </div>
            )}
          </div>
        );

      case 'SIM':
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-10 h-10 text-gray-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">积分拟合</h3>
              <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">
                此功能正在开发中。<br/>未来将支持根据目标级别（如 IMM）自动推荐产品组合方案。
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-full">
      {/* Tabs */}
      <div className="flex p-2 bg-white sticky top-0 z-20 shadow-sm mb-4">
        {[
          { id: 'LIST', label: '积分列表', icon: List },
          { id: 'CALC', label: '积分计算', icon: Calculator },
          { id: 'SIM', label: '积分拟合', icon: TrendingUp },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id ? 'text-pmBlue' : 'text-gray-400'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 w-8 h-1 bg-pmBlue rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      <div className="px-4 animate-fade-in">
        {renderContent()}
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock login delay
    setTimeout(() => {
      onLogin({
        id: '123',
        name: isRegister ? email.split('@')[0] : '王志强',
        level: 'IMM',
        email: email
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-pmBlue flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-8 text-center bg-gray-50 border-b border-gray-100">
          <div className="w-16 h-16 bg-pmBlue rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8 text-pmGold" />
          </div>
          <h2 className="text-2xl font-bold text-pmBlue">势能 POTENTIAL</h2>
          <p className="text-gray-500 text-sm mt-1">德国PM会员智囊平台</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">电子邮箱 / 会员号</label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pmBlue/50 focus:border-pmBlue outline-none transition-all"
                placeholder="请输入您的会员ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pmBlue/50 focus:border-pmBlue outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            
            <Button type="submit" className="w-full py-3" isLoading={loading} variant="gold">
              {isRegister ? '立即注册' : '安全登录'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <button 
              onClick={() => setIsRegister(!isRegister)}
              className="text-pmBlue hover:underline font-medium"
            >
              {isRegister ? '已有账号？返回登录' : '没有账号？申请加入'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
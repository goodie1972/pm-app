import React from 'react';
import { Quote } from 'lucide-react';

const stories = [
  {
    id: 1,
    name: '张女士',
    role: '全职宝妈 -> 总裁组',
    title: '从亚健康到活力焕发，我找回了自信',
    content: '生完二胎后，我总是感到疲惫不堪，睡眠质量很差。接触小红小白后，第一周就感觉精力回来了。现在我不仅改善了全家人的健康，还拥有了一份属于自己的事业。',
    image: 'https://picsum.photos/400/300?random=10'
  },
  {
    id: 2,
    name: '李教练',
    role: '健身房合伙人',
    title: '专业运动员的选择，突破瓶颈期',
    content: '作为专业私教，我对补剂非常挑剔。PM的科隆名单认证让我放心。使用倍举和氨基酸后，我的恢复速度明显加快，体能表现提升了20%。会员们也反馈效果极佳。',
    image: 'https://picsum.photos/400/300?random=11'
  },
  {
    id: 3,
    name: '王总',
    role: '传统企业主',
    title: '看懂趋势，转型轻资产创业',
    content: '传统生意压力大，库存积压严重。PM的模式完全颠覆了我的认知。不需要囤货，只需分享体验。短短一年，我的被动收入已经超过了传统公司的利润。',
    image: 'https://picsum.photos/400/300?random=12'
  }
];

export const Stories: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-pmBlue">PM 真实故事</h1>
        <p className="text-gray-500 mt-2">每一个改变的背后，都是信任的力量。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stories.map(story => (
          <div key={story.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img src={story.image} alt={story.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="mb-4">
                <Quote className="w-8 h-8 text-pmGold/30 mb-2" />
                <h3 className="font-bold text-lg text-gray-800 leading-snug">{story.title}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-6 flex-1 leading-relaxed">
                "{story.content}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-pmBlue text-white flex items-center justify-center font-bold text-sm">
                  {story.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-sm text-gray-800">{story.name}</div>
                  <div className="text-xs text-pmBlue font-medium">{story.role}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
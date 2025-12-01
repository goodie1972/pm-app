import React, { useState } from 'react';
import { ShieldCheck, Trophy, Globe, Microscope, FileCheck, Award, FlaskConical, CheckCircle2, Star, ExternalLink, Leaf } from 'lucide-react';

export const Company: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'background' | 'tech' | 'certs' | 'awards'>('background');
  const [selectedCertId, setSelectedCertId] = useState('tuv');

  const certData = [
    {
      id: 'tuv',
      shortName: 'TÜV SÜD',
      title: 'TÜV SÜD ELAB 透明度标签',
      icon: ShieldCheck,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      ring: 'ring-blue-500',
      tagline: '质量透明 · 独立检测',
      url: 'https://www.tuvsud.com/en/services/product-certification/ps-cert',
      description: 'PM-International 定期主动委托 TÜV SÜD ELAB 对产品进行独立检测（包括维生素、矿物质含量及微生物状态）。通过扫描产品包装上的二维码，消费者可以直接查看该批次的检测报告，实现了业内罕见的高透明度。这是我们对产品质量自信的最高体现。'
    },
    {
      id: 'cologne',
      shortName: '科隆名单',
      title: 'Cologne List® (科隆名单)',
      icon: FlaskConical,
      color: 'text-green-600',
      bg: 'bg-green-50',
      ring: 'ring-green-500',
      tagline: '兴奋剂检测 · 运动员安全',
      url: 'https://www.koelnerliste.com/en/',
      description: 'FitLine 系列产品定期接受世界领先的兴奋剂分析实验室的检测并列入科隆名单。这意味着我们的产品不含任何类固醇或兴奋剂成分。因此，全球成千上万的顶尖运动员都信任并使用 FitLine 产品来提升表现。'
    },
    {
      id: 'gmp',
      shortName: 'GMP',
      title: 'GMP 生产标准',
      icon: CheckCircle2,
      color: 'text-gray-800',
      bg: 'bg-gray-100',
      ring: 'ring-gray-700',
      tagline: '制药级标准 · 最高纯度',
      url: 'https://www.tuvsud.com/en/industries/healthcare-and-medical-devices/pharmaceutical-and-biopharmaceutical-manufacturing/good-manufacturing-practice-gmp',
      description: '我们的产品并非仅按普通食品标准生产，而是严格遵循制药行业的 GMP（良好生产规范）指南。这确保了从原材料选择、生产过程到最终包装的每一个环节都达到最高纯度和安全性。全球仅有不到 5% 的营养补充剂能达到此标准。'
    },
    {
      id: 'iso',
      shortName: 'ISO 9001',
      title: 'ISO 9001 质量管理体系',
      icon: FileCheck,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      ring: 'ring-indigo-500',
      tagline: '标准化 · 持续改进',
      url: 'https://www.iso.org/iso-9001-quality-management.html',
      description: '公司运营严格遵循 ISO 9001 国际质量管理体系认证。这不仅涉及生产，还包括客户服务、物流配送及内部管理流程，确保为每一位会员和客户提供稳定、高效的服务体验。'
    },
    {
      id: 'halal',
      shortName: 'Halal',
      title: 'Halal 清真认证',
      icon: Award,
      color: 'text-teal-600',
      bg: 'bg-teal-50',
      ring: 'ring-teal-500',
      tagline: '清真洁食 · 纯净信仰',
      url: 'https://halal-europe.com/',
      description: '我们的核心产品获得了 Halal（清真）认证，确保产品不含任何伊斯兰教法禁止的成分（如猪肉衍生物或酒精），且生产过程清洁、纯净，适合穆斯林消费者安心使用。'
    },
    {
      id: 'kosher',
      shortName: 'Kosher',
      title: 'Kosher 犹太洁食认证',
      icon: Leaf,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      ring: 'ring-yellow-500',
      tagline: '犹太洁食 · 严格筛选',
      url: 'https://www.ok.org/',
      description: 'FitLine 产品同时也通过了严格的 Kosher（犹太洁食）认证。这代表了对原材料来源、生产设备清洁度以及加工流程的极高要求，体现了我们对不同文化和信仰消费者的尊重。'
    }
  ];

  const selectedCert = certData.find(c => c.id === selectedCertId) || certData[0];

  const renderContent = () => {
    switch(activeTab) {
      case 'background':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/1200/400?grayscale" alt="Company HQ" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-pmBlue to-transparent opacity-80 flex items-end p-8">
                <h2 className="text-3xl font-bold text-white">源自德国 · 专注健康30年</h2>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="prose text-gray-600 leading-relaxed">
                <p>PM-International 是欧洲最大的直销公司之一，在健康、健身和美容领域处于领先地位。我们致力于提供高品质的产品，帮助人们过上更健康、更美好的生活。</p>
                <p className="mt-4">作为一家家族企业，我们不仅注重商业成功，更看重长期的可持续发展和诚信经营。我们的足迹遍布全球40多个国家。</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                  <Globe className="w-8 h-8 text-pmBlue mx-auto mb-2" />
                  <div className="text-2xl font-bold text-pmGold">40+</div>
                  <div className="text-xs text-gray-500">全球分公司</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                  <ShieldCheck className="w-8 h-8 text-pmBlue mx-auto mb-2" />
                  <div className="text-2xl font-bold text-pmGold">AAA+</div>
                  <div className="text-xs text-gray-500">信用评级</div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'tech':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-pmBlue text-white p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8 shadow-lg">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Microscope className="text-pmGold" />
                  NTC 营养保送概念
                </h2>
                <p className="text-gray-200 leading-relaxed">
                  Nutrient Transport Concept (NTC®) 是我们的核心竞争力。它将营养素在准确的时间、输送到准确的位置——即人体细胞层面上。由内而外，实现高生物利用率。
                </p>
              </div>
              <div className="w-full md:w-1/3">
                <img src="https://picsum.photos/400/300?blur=2" alt="NTC Tech" className="rounded-xl shadow-2xl border-4 border-white/10" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "微量营养素协同", desc: "科学配比，确保营养素之间相互促进，而非相互拮抗。" },
                { title: "液体形态", desc: "相比片剂，液体形式能更快通过胃部，进入肠道吸收。" },
                { title: "胶束化技术", desc: "将脂溶性营养素（如维生素E、Q10）转化为水溶性，大幅提升吸收率。" }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border-t-4 border-pmGold shadow-sm">
                  <h3 className="font-bold text-lg mb-2 text-pmBlue">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'certs':
        return (
          <div className="space-y-6 animate-fade-in">
             <div className="text-center mb-6">
               <h2 className="text-xl font-bold text-pmBlue">权威认证 · 信心之选</h2>
               <p className="text-sm text-gray-500 mt-1">点击下方图标查看详情</p>
             </div>

             {/* Medal Grid */}
             <div className="flex flex-wrap justify-center gap-4">
                {certData.map((cert) => (
                  <button
                    key={cert.id}
                    onClick={() => setSelectedCertId(cert.id)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 w-24 ${
                      selectedCertId === cert.id 
                        ? `bg-white shadow-md scale-110 ring-2 ${cert.ring}` 
                        : 'hover:bg-white/50 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${cert.bg} ${cert.color} shadow-sm`}>
                      <cert.icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-bold ${selectedCertId === cert.id ? 'text-gray-800' : 'text-gray-500'}`}>
                      {cert.shortName}
                    </span>
                  </button>
                ))}
             </div>

             {/* Detail Card */}
             <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden relative mt-4 transition-all duration-500">
                {/* Decorative Background */}
                <div className={`absolute top-0 left-0 w-full h-1.5 ${selectedCert.bg.replace('bg-', 'bg-gradient-to-r from-white via-')}`} style={{backgroundImage: `linear-gradient(to right, white, currentColor)`}}></div>
                
                <div className="p-6 md:p-8">
                   <div className="flex items-start gap-4 mb-4">
                      <div className={`shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${selectedCert.bg} ${selectedCert.color} shadow-inner`}>
                        <selectedCert.icon className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800">{selectedCert.title}</h3>
                        <p className={`text-xs font-bold uppercase tracking-wider mt-1 ${selectedCert.color}`}>
                          {selectedCert.tagline}
                        </p>
                      </div>
                   </div>
                   
                   <div className="text-gray-600 text-sm leading-7 text-justify border-t border-gray-100 pt-4">
                      {selectedCert.description}
                   </div>

                   <div className="mt-6">
                      <a 
                        href={selectedCert.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-pmBlue hover:text-pmGold transition-colors border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50"
                      >
                        <ExternalLink className="w-3 h-3" />
                        访问官方验证链接
                      </a>
                   </div>
                </div>
             </div>
          </div>
        );
      case 'awards':
        const awardData = [
          {
            title: "连续20次入选德国创新百强 (Top 100 Innovator)",
            url: "https://www.top100-germany.com/company/pm-international-ag/",
            desc: "PM-International 再次跻身德国最具创新力的中型企业行列，这是公司第20次获此殊荣。"
          },
          {
            title: "Direct Selling News 全球100强排名第6",
            url: "https://www.directsellingnews.com/global-100-lists/",
            desc: "在 2024 DSN Global 100 榜单中，PM-International 稳居全球第6位，并在“Bravo 国际增长奖”中获得表彰。"
          },
          {
            title: "德国品牌奖 (German Brand Award)",
            url: "https://www.german-brand-award.com/",
            desc: "凭借卓越的品牌管理和持续的品牌建设，荣获德国品牌协会颁发的金奖。"
          },
          {
            title: "Le Fonti 年度 CEO 奖",
            url: "https://www.lefontiawards.com/",
            desc: "创始人 Rolf Sorg 因其在直销行业的杰出领导力和创新精神，被授予年度 CEO 称号。"
          },
          {
            title: "Bravo 国际增长领袖奖",
            url: "https://www.directsellingnews.com/bravo-awards/",
            desc: "连续三年获得 Bravo 国际增长奖，这是对公司在全球范围内持续高速增长的肯定。"
          },
          {
            title: "Netcoo 最佳雇主",
            url: "https://www.netcoo.com/",
            desc: "被 Netcoo 杂志评为年度最佳雇主之一，肯定了公司在员工福利和企业文化方面的卓越表现。"
          }
        ];

        return (
          <div className="space-y-4 animate-fade-in">
             <div className="text-center mb-6">
               <h2 className="text-xl font-bold text-pmBlue">奖项荣誉</h2>
               <p className="text-sm text-gray-500 mt-1">点击卡片查看官方报道</p>
             </div>
             
             <div className="grid grid-cols-1 gap-4">
              {awardData.map((award, i) => (
                <a 
                  key={i} 
                  href={award.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow group relative overflow-hidden"
                >
                  <div className="p-3 bg-yellow-50 rounded-full shrink-0 group-hover:bg-pmGold group-hover:text-white transition-colors">
                    <Trophy className="w-6 h-6 text-pmGold group-hover:text-white" />
                  </div>
                  <div className="flex-1 pr-6">
                    <h3 className="font-bold text-gray-800 text-sm md:text-base group-hover:text-pmBlue transition-colors">{award.title}</h3>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{award.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-300 absolute top-4 right-4 group-hover:text-pmBlue" />
                </a>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-pmBlue mb-6">公司介绍</h1>
      
      {/* Tab Navigation */}
      <div className="flex gap-4 mb-8 border-b border-gray-200 pb-1 overflow-x-auto no-scrollbar">
        {[
          { id: 'background', label: '背景实力' },
          { id: 'tech', label: '专利技术' },
          { id: 'certs', label: '专业认证' },
          { id: 'awards', label: '奖项荣誉' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id 
                ? 'text-pmBlue border-b-2 border-pmBlue' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {renderContent()}
    </div>
  );
};
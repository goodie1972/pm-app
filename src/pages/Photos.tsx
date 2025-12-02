
import React, { useState, useRef } from 'react';
import { Camera, Lock, Globe, Heart } from 'lucide-react';
import type { PhotoPost } from '../types';

export const Photos: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'PRIVATE'>('ALL');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [photos, setPhotos] = useState<PhotoPost[]>([
    { id: '1', url: 'https://picsum.photos/400/600?random=50', title: '团队团建活动', isPrivate: false, author: 'Me', likes: 24 },
    { id: '2', url: 'https://picsum.photos/400/400?random=51', title: '产品展示', isPrivate: false, author: 'Me', likes: 12 },
    { id: '3', url: 'https://picsum.photos/400/500?random=52', title: '客户反馈记录', isPrivate: true, author: 'Me', likes: 0 },
    { id: '4', url: 'https://picsum.photos/400/300?random=53', title: '大会现场', isPrivate: false, author: 'Me', likes: 56 },
    { id: '5', url: 'https://picsum.photos/400/550?random=54', title: '我的早餐', isPrivate: false, author: 'Me', likes: 8 },
  ]);

  const displayPhotos = filter === 'ALL' ? photos : photos.filter(p => p.isPrivate);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newPhoto: PhotoPost = {
          id: Date.now().toString(),
          url: reader.result as string,
          title: '新上传照片',
          isPrivate: filter === 'PRIVATE',
          author: 'Me',
          likes: 0
        };
        setPhotos(prev => [newPhoto, ...prev]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4 p-2 relative min-h-[calc(100vh-10rem)]">
      {/* Top Toolbar */}
      <div className="flex items-center gap-3 px-4 py-3 sticky top-0 z-30 bg-pmGray/95 backdrop-blur-sm -mx-2 shadow-sm overflow-x-auto no-scrollbar">
        
        {/* Photo Count */}
        <div className="text-xs text-gray-500 font-medium whitespace-nowrap">
          共 {displayPhotos.length} 张
        </div>

        {/* Upload Button */}
        <button 
          onClick={handleUploadClick}
          className="flex items-center gap-1.5 bg-pmGold text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md hover:bg-yellow-600 active:scale-95 transition-all whitespace-nowrap"
        >
          <Camera className="w-3.5 h-3.5" />
          传照片
        </button>

        {/* Filter Buttons */}
        <div className="bg-gray-100 p-1 rounded-lg flex text-xs font-medium shrink-0 ml-1">
          <button 
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1 rounded-md transition-all ${filter === 'ALL' ? 'bg-white shadow-sm text-pmBlue' : 'text-gray-500'}`}
          >
            全部
          </button>
          <button 
            onClick={() => setFilter('PRIVATE')}
            className={`px-3 py-1 rounded-md transition-all flex items-center gap-1 ${filter === 'PRIVATE' ? 'bg-white shadow-sm text-pmBlue' : 'text-gray-500'}`}
          >
            <Lock className="w-3 h-3" /> 私密
          </button>
        </div>
      </div>

      {/* Masonry Layout Mock */}
      <div className="columns-2 gap-3 space-y-3 pb-20">
        {displayPhotos.map(photo => (
          <div key={photo.id} className="break-inside-avoid bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group relative">
            <img src={photo.url} alt={photo.title} className="w-full object-cover" />
            <div className="p-2">
              <h4 className="text-xs font-bold text-gray-800 truncate">{photo.title}</h4>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[10px] text-gray-400 flex items-center gap-1">
                  {photo.isPrivate ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                  {photo.isPrivate ? '私密' : '公开'}
                </span>
                <div className="flex items-center gap-0.5 text-gray-400 text-[10px]">
                  <Heart className="w-3 h-3" /> {photo.likes}
                </div>
              </div>
            </div>
            {photo.isPrivate && (
              <div className="absolute top-2 right-2 bg-black/50 p-1 rounded-full">
                <Lock className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
        ))}
      </div>
      
      {displayPhotos.length === 0 && (
        <div className="text-center py-20 text-gray-400 text-sm">
          暂无照片，快去拍摄上传吧
        </div>
      )}

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
};

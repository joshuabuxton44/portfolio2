
import React, { useState } from 'react';
import { Project } from '../types';

interface MediaModalProps {
  project: Project;
  onClose: () => void;
}

const MediaModal: React.FC<MediaModalProps> = ({ project, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Combine cover image and gallery into one array for slideshow
  // If video exists, it's treated separately from the image gallery
  const hasGallery = project.gallery && project.gallery.length > 0;
  const images = hasGallery ? [project.imageUrl, ...project.gallery!] : [project.imageUrl];
  
  const isVideo = project.category === 'VIDEO' && project.videoUrl;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Helper to detect if URL is youtube/vimeo or direct file
  const isEmbed = (url?: string) => {
    if (!url) return false;
    return url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com');
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.split('v=')[1] || url.split('/').pop();
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('vimeo.com')) {
      const videoId = url.split('/').pop();
      return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
    }
    return url;
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 animate-in fade-in duration-200" 
      onClick={onClose}
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-xl font-black uppercase hover:text-red-500 z-50 tracking-widest"
      >
        [ CLOSE ]
      </button>

      {/* Main Container */}
      <div 
        className="w-full h-full max-w-7xl flex flex-col md:flex-row items-stretch p-4 md:p-12 gap-6 md:gap-12" 
        onClick={e => e.stopPropagation()}
      >
        
        {/* MEDIA AREA */}
        <div className="flex-grow relative flex items-center justify-center bg-black/50 overflow-hidden">
          
          {isVideo ? (
            isEmbed(project.videoUrl!) ? (
              <div className="w-full aspect-video">
                <iframe 
                  src={getEmbedUrl(project.videoUrl!)} 
                  title={project.title}
                  className="w-full h-full"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <video 
                src={project.videoUrl} 
                controls 
                autoPlay 
                className="max-w-full max-h-full"
              />
            )
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src={images[currentIndex]} 
                alt={`${project.title} - ${currentIndex + 1}`} 
                className="max-w-full max-h-full object-contain shadow-2xl"
              />
              
              {/* Gallery Navigation */}
              {images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-red-500 font-bold mix-blend-difference"
                  >
                    &lt;
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-red-500 font-bold mix-blend-difference"
                  >
                    &gt;
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, idx) => (
                      <div 
                        key={idx}
                        className={`w-2 h-2 rounded-full border border-white ${idx === currentIndex ? 'bg-white' : 'bg-transparent'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* INFO AREA (Filling the negative space) */}
        <div className="md:w-[350px] flex-shrink-0 flex flex-col justify-end text-white pb-4 md:pb-0">
          <div className="space-y-4 border-l-2 border-white pl-4 md:pl-6 bg-black/20 p-4 md:bg-transparent md:p-0">
             <div>
               <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
                 {project.title}
               </h2>
               <div className="flex items-center gap-2 font-mono text-sm text-gray-300">
                 <span className="bg-white text-black px-1 font-bold">{project.year}</span>
                 <span>{project.category}</span>
                 {images.length > 1 && !isVideo && (
                    <span className="text-gray-400"> // IMG {currentIndex + 1}/{images.length}</span>
                 )}
               </div>
             </div>

             <div className="h-[2px] w-12 bg-red-600 my-4"></div>

             <p className="font-serif text-lg leading-relaxed text-gray-200">
               {project.defaultDescription}
             </p>

             <div className="pt-4 mt-4 border-t border-gray-700 text-[10px] font-mono uppercase text-gray-500 flex gap-4">
                <span>ID: {project.id}</span>
                {isVideo && <span>FORMAT: VIDEO STREAM</span>}
                {!isVideo && <span>FORMAT: DIGITAL IMAGE</span>}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MediaModal;

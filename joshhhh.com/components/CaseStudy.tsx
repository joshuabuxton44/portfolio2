
import React, { useState } from 'react';
import { CaseStudy as CaseStudyType } from '../types';

interface CaseStudyProps {
  data: CaseStudyType;
}

const CaseStudy: React.FC<CaseStudyProps> = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className="border-2 border-black mb-4 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-200 cursor-pointer bg-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Image Section */}
        <div className={`border-b md:border-b-0 md:border-r border-black relative overflow-hidden transition-all duration-300 ${isExpanded ? 'h-64 md:h-auto' : 'h-32 md:h-48'}`}>
          <img 
             src={data.imageUrl} 
             alt={data.title} 
             className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute top-2 left-2 bg-black text-white px-2 py-1 text-xs font-bold uppercase flex items-center gap-2">
            <span>Case Study</span>
            <span className="text-[10px] opacity-70">{isExpanded ? '[-]' : '[+]'}</span>
          </div>
        </div>
        
        {/* Content Section */}
        <div className="p-4 sm:p-6 flex flex-col justify-center">
          <div className="flex justify-between items-start mb-2 pb-2">
             <h3 className="text-xl sm:text-2xl font-black uppercase italic leading-none">{data.client}</h3>
             <span className="text-[10px] font-mono border border-black px-1 uppercase">{isExpanded ? 'Close' : 'Expand'}</span>
          </div>
          
          <div className="flex justify-between items-end">
             <h4 className="text-sm sm:text-lg font-bold uppercase">{data.title}</h4>
             <span className="text-xs font-mono text-gray-500">{data.role}</span>
          </div>

          {/* Expandable Content */}
          {isExpanded && (
            <div className="mt-6 animate-in slide-in-from-top-2 duration-200">
              <div className="h-[1px] bg-gray-200 mb-4"></div>
              <p className="font-serif text-sm leading-relaxed mb-6">
                {data.description}
              </p>

              <div className="pt-4 border-t-2 border-dotted border-black">
                <span className="block text-[10px] font-mono uppercase text-gray-500 mb-1">Key Stat</span>
                <span className="text-3xl font-black text-raw-blue">{data.stats}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;

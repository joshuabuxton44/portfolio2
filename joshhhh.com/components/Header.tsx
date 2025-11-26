
import React, { useState } from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  setViewState: (view: ViewState) => void;
  profileImage: string;
}

const Header: React.FC<HeaderProps> = ({ setViewState, profileImage }) => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-black">
      <div className="px-4 py-4 sm:py-6 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 lg:gap-0 relative bg-white z-20">
        
        {/* Identity */}
        <div className="flex flex-col">
          <h1 
            onClick={() => setViewState(ViewState.GRID)}
            className="text-4xl sm:text-6xl font-black tracking-tighter cursor-pointer hover:italic active:text-red-600 transition-colors duration-75 leading-none"
          >
            joshhhh.com
          </h1>
          <span className="font-mono text-xs sm:text-sm mt-2 uppercase tracking-wide text-gray-600">
            creative / production / marketing analytics
          </span>
        </div>
        
        {/* Navigation & Ventures */}
        <div className="flex flex-col items-start lg:items-end w-full lg:w-auto">
          
          <nav className="flex flex-wrap items-baseline gap-x-6 gap-y-3 text-sm sm:text-base font-bold uppercase tracking-widest justify-start lg:justify-end">
            
            <button 
              onClick={() => setIsContactOpen(!isContactOpen)}
              className={`hover:bg-black hover:text-white px-1 transition-colors ${isContactOpen ? 'bg-black text-white' : ''}`}
            >
              {isContactOpen ? '[ CLOSE ]' : 'CONTACT'}
            </button>

            {/* Ventures Links (Inline) */}
            <a 
               href="https://tenfour.pictures" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-baseline gap-1 hover:opacity-70 transition-opacity"
             >
               <span className="bg-black text-white px-1 leading-none py-0.5">TENFOUR.PICTURES</span>
               <span className="text-[10px] font-mono text-gray-500 group-hover:text-black transition-colors whitespace-nowrap">(EST. 2020)</span>
             </a>
             
             <a 
               href="https://shootnow.ca" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-baseline gap-1 hover:opacity-70 transition-opacity"
             >
               <span className="text-[#FF4F00] font-black leading-none">SHOOTNOW.CA</span>
               <span className="text-[10px] font-mono text-gray-500 group-hover:text-black transition-colors whitespace-nowrap">(SEED FUNDED)</span>
             </a>
          </nav>
        </div>
      </div>

      {/* Contact Dropdown Panel */}
      {isContactOpen && (
        <div className="border-t-2 border-black bg-gray-50 p-6 sm:p-12 animate-in slide-in-from-top-4 duration-300">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[150px_1fr_1fr] gap-8 md:gap-12">
            
            {/* Profile Image (Subtle Box) */}
            <div className="hidden md:block">
              <div className="w-full aspect-[4/5] border border-black p-1 bg-white shadow-sm">
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </div>
            </div>

            {/* Bio / Text */}
            <div className="space-y-6">
               <h2 className="text-3xl font-black uppercase italic leading-none">
                "I make things for screens and sometimes real life."
              </h2>
              <div className="font-serif text-lg leading-relaxed space-y-4">
                <p>
                  Josh Buxton is a multidisciplinary creative director and frontend engineer based in the cloud. 
                  His work explores the intersection of brutalist web design, high fashion irony, and optimized DOM elements.
                </p>
              </div>
            </div>

            {/* Links & Details */}
            <div className="flex flex-col justify-between">
              <div>
                 <h3 className="font-bold uppercase underline mb-4">Direct Line</h3>
                 <ul className="space-y-2 font-mono text-sm">
                   <li><a href="mailto:josh@joshhhh.com" className="hover:bg-black hover:text-white px-1 block w-max">EMAIL: JOSH@JOSHHHH.COM</a></li>
                   <li><a href="#" className="hover:bg-black hover:text-white px-1 block w-max">INSTAGRAM: @JOSHHHH</a></li>
                   <li><a href="#" className="hover:bg-black hover:text-white px-1 block w-max">ARE.NA: @JOSH</a></li>
                 </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-300">
                <h3 className="text-xs font-bold uppercase mb-2 text-gray-500">Selected Clients</h3>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-400">
                   <span className="border border-gray-300 px-1">VOGUE (Rejected)</span>
                   <span className="border border-gray-300 px-1">DAZED (Pending)</span>
                   <span className="border border-gray-300 px-1">SSENSE (Wishlist)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

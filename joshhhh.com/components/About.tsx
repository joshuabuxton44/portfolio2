import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-12 border-l border-r border-black min-h-[80vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <img 
            src="https://picsum.photos/seed/joshface/600/600" 
            alt="Josh Buxton" 
            className="w-full filter contrast-150 grayscale border-2 border-black p-1"
          />
          <p className="text-[10px] mt-1 font-mono uppercase text-center">Fig 1. The Artist (Allegedly)</p>
        </div>
        
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-4xl font-black uppercase italic">
            "I make things for screens and sometimes real life."
          </h2>
          
          <div className="space-y-4 text-lg font-serif leading-relaxed">
            <p>
              Josh Buxton is a multidisciplinary creative director and frontend engineer based in the cloud. 
              His work explores the intersection of brutalist web design, high fashion irony, and optimized DOM elements.
            </p>
            <p>
              He has worked with brands that you definitely haven't heard of, but will in 3 years.
            </p>
          </div>

          <div className="border-t-4 border-black pt-6">
             <h3 className="font-bold uppercase underline mb-2">Contact</h3>
             <ul className="list-disc list-inside font-mono text-sm">
               <li><a href="#" className="hover:bg-black hover:text-white">EMAIL: JOSH@JOSHHHH.COM</a></li>
               <li><a href="#" className="hover:bg-black hover:text-white">INSTAGRAM: @JOSHHHH</a></li>
               <li><a href="#" className="hover:bg-black hover:text-white">ARE.NA: @JOSH</a></li>
             </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 border-t border-black pt-4">
        <h3 className="text-center text-xs font-bold uppercase mb-4">Client List / Praise / Hate Mail</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs text-gray-500 font-mono">
           <div className="border border-gray-200 p-2">VOGUE (Rejected)</div>
           <div className="border border-gray-200 p-2">DAZED (Pending)</div>
           <div className="border border-gray-200 p-2">SSENSE (Wishlist)</div>
           <div className="border border-gray-200 p-2">MOM (Approved)</div>
        </div>
      </div>
    </div>
  );
};

export default About;
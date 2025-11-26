
import React from 'react';
import { TimelineEvent } from '../types';

interface CareerProps {
  events: TimelineEvent[];
  profileImage: string;
  headline: string;
  bio: string;
}

const Career: React.FC<CareerProps> = ({ events, profileImage, headline, bio }) => {
  return (
    <div className="border-t-4 border-black pt-12 mt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Photo Column */}
        <div className="md:col-span-4 flex flex-col items-center md:items-start">
          <div className="relative w-48 h-56 border-2 border-black bg-gray-200 mb-4 rotate-[-2deg] hover:rotate-0 transition-transform">
            <img 
              src={profileImage} 
              alt="Josh Buxton" 
              className="w-full h-full object-cover grayscale contrast-125 mix-blend-multiply"
            />
            <div className="absolute -bottom-3 -right-3 bg-red-600 text-white text-lg font-bold px-2 py-0 font-sans tracking-tight">
              HIM
            </div>
          </div>
          <div className="text-center md:text-left w-full">
            <h3 className="text-xl font-black uppercase">{headline}</h3>
            <p className="text-xs font-mono mt-1 max-w-[250px] md:max-w-[200px] mx-auto md:mx-0">
              {bio}
            </p>
          </div>
        </div>

        {/* Timeline Column */}
        <div className="md:col-span-8">
          <h2 className="text-3xl font-black uppercase mb-8 italic">The Trajectory</h2>
          <div className="space-y-0">
            {events.map((event, index) => (
              <div key={index} className="flex group">
                <div className="w-16 sm:w-24 py-4 border-r-2 border-black font-mono text-sm sm:text-base font-bold text-gray-500 group-hover:text-black">
                  {event.year}
                </div>
                <div className="flex-1 py-4 pl-6 border-b border-gray-200 group-last:border-0 relative">
                  <div className="absolute left-[-5px] top-[22px] w-2 h-2 bg-black rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <h4 className="font-bold uppercase text-lg leading-none mb-2">{event.title}</h4>
                  <p className="font-serif text-sm text-gray-800 leading-tight max-w-md">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Career;
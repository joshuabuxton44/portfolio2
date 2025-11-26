import React from 'react';

interface MarqueeProps {
  text: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text }) => {
  return (
    <div className="w-full bg-black text-white overflow-hidden py-1 border-b border-black">
      <div className="whitespace-nowrap animate-marquee inline-block font-sans font-bold text-sm tracking-widest uppercase">
        {text} {text} {text} {text}
      </div>
    </div>
  );
};

export default Marquee;
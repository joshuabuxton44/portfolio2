
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Marquee from './components/Marquee';
import ProjectCard from './components/ProjectCard';
import CaseStudy from './components/CaseStudy';
import Career from './components/Career';
import Admin from './components/Admin';
import MediaModal from './components/MediaModal';
import { ViewState, SiteData, Project } from './types';
import { PROJECTS, CASE_STUDIES, CAREER_TIMELINE, MARQUEE_TEXT, PROFILE_IMAGE, PROFILE_HEADLINE, PROFILE_BIO } from './constants';

type CategoryFilter = 'ALL' | 'VIDEO' | 'PHOTO' | 'PODCAST' | 'EVENTS' | 'OTHER';

const DEFAULT_DATA: SiteData = {
  profileImage: PROFILE_IMAGE,
  profileHeadline: PROFILE_HEADLINE,
  profileBio: PROFILE_BIO,
  projects: PROJECTS,
  caseStudies: CASE_STUDIES,
  timeline: CAREER_TIMELINE
};

const App: React.FC = () => {
  // Initialize state from LocalStorage or fall back to constants
  const [siteData, setSiteData] = useState<SiteData>(() => {
    const saved = localStorage.getItem('joshhhh_cms_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure new fields exist if loading from old localstorage structure
        if (!parsed.profileHeadline) parsed.profileHeadline = DEFAULT_DATA.profileHeadline;
        if (!parsed.profileBio) parsed.profileBio = DEFAULT_DATA.profileBio;
        return parsed;
      } catch (e) {
        console.error("Failed to parse saved data", e);
        return DEFAULT_DATA;
      }
    }
    return DEFAULT_DATA;
  });

  const [viewState, setViewState] = useState<ViewState>(ViewState.GRID);
  const [filter, setFilter] = useState<CategoryFilter>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Persist data whenever it changes
  useEffect(() => {
    localStorage.setItem('joshhhh_cms_data', JSON.stringify(siteData));
  }, [siteData]);

  const filteredProjects = filter === 'ALL' 
    ? siteData.projects 
    : siteData.projects.filter(p => p.category === filter);

  if (viewState === ViewState.ADMIN) {
    return (
      <Admin 
        data={siteData} 
        onUpdate={setSiteData} 
        onClose={() => setViewState(ViewState.GRID)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white flex flex-col">
      <Marquee text={MARQUEE_TEXT} />
      
      <Header setViewState={setViewState} profileImage={siteData.profileImage} />

      <main className="flex-grow">
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          
          {/* Filter Bar */}
          <div className="mb-12 flex flex-wrap gap-2 text-xs font-bold uppercase border-b-2 border-black pb-4 sticky top-[120px] sm:top-28 lg:top-[120px] bg-white/95 backdrop-blur-sm z-40 pt-2">
            {(['ALL', 'VIDEO', 'PHOTO', 'PODCAST', 'EVENTS', 'OTHER'] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1 border border-black transition-all ${
                  filter === cat 
                    ? 'bg-black text-white shadow-[4px_4px_0px_0px_rgba(200,200,200,1)]' 
                    : 'hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto flex items-center gap-1 text-[10px] font-mono text-gray-500 hidden sm:flex">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              OPEN FOR WORK
            </span>
          </div>

          {/* Projects Header */}
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter italic">Projects</h2>
            <div className="h-[2px] bg-black flex-grow"></div>
          </div>

          {/* Works Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-2 sm:gap-x-4 gap-y-8 sm:gap-y-12 mb-24">
            {filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onClick={(p) => setSelectedProject(p)}
              />
            ))}
          </div>

          {/* Case Studies Section */}
          <div className="mb-20">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter italic">Case Studies</h2>
                <div className="h-[2px] bg-black flex-grow"></div>
              </div>
              
              <div className="space-y-4">
                {siteData.caseStudies.map(study => (
                  <CaseStudy key={study.id} data={study} />
                ))}
              </div>
          </div>

        </div>
        
        {/* Career Timeline Section (Bottom of Home) */}
        <Career 
          events={siteData.timeline} 
          profileImage={siteData.profileImage}
          headline={siteData.profileHeadline}
          bio={siteData.profileBio}
        />
      </main>

      {selectedProject && (
        <MediaModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      <footer className="border-t-2 border-black py-12 px-4 text-center bg-gray-50 relative overflow-hidden">
        <div className="mb-4">
            <span className="font-black text-2xl uppercase tracking-tighter">joshhhh.com</span>
        </div>
        <p className="text-xs font-mono uppercase text-gray-500 mb-8">
          © {new Date().getFullYear()} Josh Buxton. All Rights Reserved.<br/>
          Styles by The Internet.
        </p>

        {/* Thank You Graphic */}
        <div className="flex flex-col items-center justify-center select-none pointer-events-none opacity-90 my-8 transform hover:scale-105 transition-transform duration-500">
          <div className="text-center leading-[0.8] font-sans font-black tracking-tighter text-5xl sm:text-6xl text-[#FF0000]">
            <div style={{ WebkitTextStroke: '1px #FF0000', color: 'transparent' }}>THANK YOU</div>
            <div style={{ WebkitTextStroke: '1px #FF0000', color: 'transparent' }}>THANK YOU</div>
            <div style={{ WebkitTextStroke: '1px #FF0000', color: 'transparent' }}>THANK YOU</div>
            <div className="text-[#FF0000]">THANK YOU</div>
            <div style={{ WebkitTextStroke: '1px #FF0000', color: 'transparent' }}>THANK YOU</div>
            <div style={{ WebkitTextStroke: '1px #FF0000', color: 'transparent' }}>THANK YOU</div>
            <div style={{ WebkitTextStroke: '1px #FF0000', color: 'transparent' }}>THANK YOU</div>
          </div>
          <div className="text-[#FF0000] font-sans font-bold mt-6 text-xl sm:text-2xl tracking-wide">
            Have A Nice Day
          </div>
        </div>
        
        {/* Admin Access Button */}
        <button 
          onClick={() => setViewState(ViewState.ADMIN)}
          className="absolute bottom-4 right-4 text-[10px] uppercase font-bold text-gray-300 hover:text-black transition-colors"
        >
          [ ADMIN ]
        </button>
      </footer>
    </div>
  );
};

export default App;

import React, { useState } from 'react';
import { SiteData, Project, CaseStudy, TimelineEvent } from '../types';

interface AdminProps {
  data: SiteData;
  onUpdate: (newData: SiteData) => void;
  onClose: () => void;
}

const Admin: React.FC<AdminProps> = ({ data, onUpdate, onClose }) => {
  const [activeTab, setActiveTab] = useState<'PROJECTS' | 'CASES' | 'TIMELINE' | 'PROFILE'>('PROJECTS');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  // Generic handler for text input changes
  const handleChange = (
    section: keyof SiteData,
    index: number,
    field: string,
    value: string
  ) => {
    const newData = { ...data };
    // @ts-ignore - dynamic access is safe here given the structure
    newData[section][index][field] = value;
    onUpdate(newData);
  };

  // Handler for global text fields
  const handleGlobalChange = (field: keyof SiteData, value: string) => {
      const newData = { ...data, [field]: value };
      onUpdate(newData);
  };

  // Handler for image uploads (converts to Base64)
  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    section: keyof SiteData,
    index: number,
    isGallery: boolean = false
  ) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      if (isGallery && section === 'projects') {
        // Handle multiple gallery images
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const reader = new FileReader();
          reader.onloadend = () => {
             const result = reader.result as string;
             const newData = { ...data };
             const project = newData.projects[index];
             if (!project.gallery) project.gallery = [];
             project.gallery.push(result);
             onUpdate(newData);
          };
          reader.readAsDataURL(file);
        }
      } else {
        // Single image upload (Cover or Profile)
        const file = files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          if (section === 'profileImage') {
               const newData = { ...data, profileImage: result };
               onUpdate(newData);
          } else {
               handleChange(section, index, 'imageUrl', result);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const removeGalleryImage = (projectIndex: number, galleryIndex: number) => {
    const newData = { ...data };
    const project = newData.projects[projectIndex];
    if (project.gallery) {
      project.gallery.splice(galleryIndex, 1);
      onUpdate(newData);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1234') {
        setIsAuthenticated(true);
        setError(false);
    } else {
        setError(true);
        setPassword('');
    }
  };

  const addProject = () => {
    const newProject: Project = {
      id: `p${Date.now()}`,
      title: 'NEW PROJECT',
      category: 'OTHER',
      year: new Date().getFullYear().toString(),
      imageUrl: 'https://via.placeholder.com/800x1000',
      defaultDescription: 'Description goes here...'
    };
    onUpdate({ ...data, projects: [newProject, ...data.projects] });
  };

  const deleteProject = (index: number) => {
    if (window.confirm('Delete this project?')) {
      const newProjects = [...data.projects];
      newProjects.splice(index, 1);
      onUpdate({ ...data, projects: newProjects });
    }
  };

  const addCaseStudy = () => {
    const newCase: CaseStudy = {
      id: `cs${Date.now()}`,
      client: 'NEW CLIENT',
      title: 'CASE STUDY TITLE',
      role: 'ROLE',
      stats: 'KEY STAT',
      description: 'Case study description...',
      imageUrl: 'https://via.placeholder.com/1200x600'
    };
    onUpdate({ ...data, caseStudies: [newCase, ...data.caseStudies] });
  };

  const deleteCaseStudy = (index: number) => {
     if (window.confirm('Delete this case study?')) {
      const newCases = [...data.caseStudies];
      newCases.splice(index, 1);
      onUpdate({ ...data, caseStudies: newCases });
    }
  };

  if (!isAuthenticated) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
              <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full text-center">
                  <h2 className="text-2xl font-black uppercase mb-6">Restricted Access</h2>
                  <form onSubmit={handleLogin} className="space-y-4">
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="ENTER PASSWORD"
                        className="w-full border-2 border-black p-3 text-lg text-center font-mono focus:outline-none focus:bg-gray-50"
                        autoFocus
                      />
                      {error && <p className="text-red-600 text-xs font-bold uppercase blink">Access Denied</p>}
                      <button 
                        type="submit"
                        className="w-full bg-black text-white font-bold uppercase py-3 hover:bg-red-600 transition-colors"
                      >
                        Enter
                      </button>
                      <button 
                        type="button"
                        onClick={onClose}
                        className="w-full text-xs underline uppercase mt-4 text-gray-500 hover:text-black"
                      >
                        Return to Site
                      </button>
                  </form>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans">
      <div className="max-w-6xl mx-auto bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[90vh]">
        
        {/* Header */}
        <div className="bg-black text-white p-4 flex justify-between items-center shrink-0">
          <h1 className="text-xl font-bold uppercase tracking-wider">CMD // SITE_ADMIN_V1</h1>
          <button onClick={onClose} className="hover:text-red-500 font-bold uppercase text-sm">[ Close & Save ]</button>
        </div>

        {/* Tabs */}
        <div className="flex border-b-2 border-black overflow-x-auto shrink-0">
          {['PROJECTS', 'CASES', 'TIMELINE', 'PROFILE'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 py-4 px-6 font-black uppercase text-sm tracking-widest hover:bg-gray-200 transition-colors whitespace-nowrap ${
                activeTab === tab ? 'bg-black text-white hover:bg-black' : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-grow bg-gray-50">
          
          {/* PROFILE EDITOR */}
          {activeTab === 'PROFILE' && (
              <div className="space-y-8 max-w-3xl mx-auto">
                  <h3 className="text-xl font-black uppercase border-b-2 border-black pb-2">Global Profile Settings</h3>
                  <div className="bg-white p-6 border-2 border-black space-y-8">
                      <div>
                        <p className="mb-4 text-sm font-bold text-gray-500 uppercase">This image appears in the "Contact" dropdown and the "Career" section footer.</p>
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <img 
                                src={data.profileImage} 
                                alt="Current Profile" 
                                className="w-48 h-56 object-cover grayscale contrast-125 border-2 border-black shadow-md" 
                            />
                            <div className="flex-1 w-full">
                              <label className="block text-sm font-black uppercase mb-2">Upload New Photo</label>
                              <input 
                                  type="file" 
                                  accept="image/*"
                                  onChange={(e) => handleImageUpload(e, 'profileImage' as any, 0)}
                                  className="block w-full text-sm text-slate-500
                                  file:mr-4 file:py-3 file:px-6
                                  file:border-0
                                  file:text-xs file:font-black file:uppercase
                                  file:bg-black file:text-white
                                  hover:file:bg-gray-800
                                  cursor-pointer border border-gray-300 p-2 bg-white"
                              />
                            </div>
                        </div>
                      </div>

                      <div className="border-t-2 border-gray-200 pt-6">
                        <div className="mb-4">
                          <label className="block text-sm font-black uppercase mb-2">Name / Headline</label>
                          <input 
                            value={data.profileHeadline}
                            onChange={(e) => handleGlobalChange('profileHeadline', e.target.value)}
                            className="w-full border-2 border-black p-3 text-lg font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-black uppercase mb-2">Short Bio</label>
                          <textarea 
                            value={data.profileBio}
                            onChange={(e) => handleGlobalChange('profileBio', e.target.value)}
                            className="w-full border-2 border-black p-3 h-24"
                          />
                          <p className="text-[10px] uppercase text-gray-500 mt-1">Displayed under the photo in the career footer.</p>
                        </div>
                      </div>
                  </div>
              </div>
          )}

          {/* PROJECTS EDITOR */}
          {activeTab === 'PROJECTS' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black uppercase">Managing {data.projects.length} Projects</h3>
                <button 
                  onClick={addProject}
                  className="bg-green-600 text-white px-6 py-3 font-black uppercase text-sm hover:bg-green-700 shadow-md"
                >
                  + Add New Project
                </button>
              </div>

              {data.projects.map((project, idx) => (
                <div key={project.id} className="bg-white border-2 border-black p-6 relative shadow-sm">
                  <div className="absolute top-0 right-0 flex">
                     <div className="bg-gray-200 px-3 py-1 text-xs font-mono font-bold border-l border-b border-black">ID: {project.id}</div>
                     <button 
                        onClick={() => deleteProject(idx)}
                        className="bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase hover:bg-red-700 border-b border-black"
                      >
                        Delete
                     </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-8 mt-6">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-black uppercase mb-2">Project Title</label>
                        <input 
                          value={project.title}
                          onChange={(e) => handleChange('projects', idx, 'title', e.target.value)}
                          className="w-full border-2 border-black p-3 text-lg font-bold bg-white focus:bg-yellow-50 focus:outline-none"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold uppercase mb-2 text-gray-500">Year</label>
                          <input 
                            value={project.year}
                            onChange={(e) => handleChange('projects', idx, 'year', e.target.value)}
                            className="w-full border-2 border-black p-3 bg-white"
                          />
                        </div>
                        <div>
                           <label className="block text-xs font-bold uppercase mb-2 text-gray-500">Category</label>
                           <select 
                              value={project.category}
                              onChange={(e) => handleChange('projects', idx, 'category', e.target.value)}
                              className="w-full border-2 border-black p-3 bg-white font-bold"
                           >
                             <option value="VIDEO">VIDEO</option>
                             <option value="PHOTO">PHOTO</option>
                             <option value="PODCAST">PODCAST</option>
                             <option value="EVENTS">EVENTS</option>
                             <option value="OTHER">OTHER</option>
                           </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-black uppercase mb-2">Video URL (Optional)</label>
                        <input 
                          value={project.videoUrl || ''}
                          onChange={(e) => handleChange('projects', idx, 'videoUrl', e.target.value)}
                          placeholder="https://youtube.com/... or .mp4 link"
                          className="w-full border-2 border-black p-3 font-mono text-sm bg-gray-50"
                        />
                        <p className="text-[10px] uppercase text-gray-500 mt-1">Leave empty if this is just an image project.</p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase mb-2 text-gray-500">Description</label>
                        <textarea 
                          value={project.defaultDescription}
                          onChange={(e) => handleChange('projects', idx, 'defaultDescription', e.target.value)}
                          className="w-full border-2 border-black p-3 h-24 text-sm leading-relaxed"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Cover Image */}
                      <div>
                        <label className="block text-xs font-bold uppercase mb-2 text-gray-500">Cover Image</label>
                        <div className="border-2 border-black p-2 bg-gray-50 flex flex-col items-center justify-center">
                          <img src={project.imageUrl} alt="preview" className="w-full h-32 object-cover mb-2 border border-gray-300" />
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, 'projects', idx)}
                            className="text-xs w-full"
                          />
                        </div>
                      </div>

                      {/* Gallery Images */}
                      <div>
                        <label className="block text-xs font-bold uppercase mb-2 text-gray-500">Gallery Images</label>
                        <div className="border-2 border-black p-2 bg-gray-50">
                          <div className="grid grid-cols-2 gap-2 mb-2">
                             {(project.gallery || []).map((img, gIdx) => (
                               <div key={gIdx} className="relative group">
                                 <img src={img} className="w-full h-16 object-cover border border-gray-300" />
                                 <button 
                                   onClick={() => removeGalleryImage(idx, gIdx)}
                                   className="absolute top-0 right-0 bg-red-600 text-white w-4 h-4 flex items-center justify-center text-[10px]"
                                 >
                                   X
                                 </button>
                               </div>
                             ))}
                          </div>
                          <input 
                            type="file" 
                            accept="image/*"
                            multiple
                            onChange={(e) => handleImageUpload(e, 'projects', idx, true)}
                            className="text-xs w-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CASE STUDIES EDITOR */}
          {activeTab === 'CASES' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black uppercase">Managing {data.caseStudies.length} Case Studies</h3>
                <button 
                  onClick={addCaseStudy}
                  className="bg-green-600 text-white px-6 py-3 font-black uppercase text-sm hover:bg-green-700 shadow-md"
                >
                  + Add New Case Study
                </button>
              </div>

              {data.caseStudies.map((study, idx) => (
                <div key={study.id} className="bg-white border-2 border-black p-6 relative shadow-sm">
                   <div className="absolute top-0 right-0">
                     <button 
                        onClick={() => deleteCaseStudy(idx)}
                        className="bg-red-600 text-white px-4 py-2 text-xs font-bold uppercase hover:bg-red-700 border-l border-b border-black"
                      >
                        Delete Case
                     </button>
                  </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                      <div className="space-y-4">
                         <div>
                            <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Client Name</label>
                            <input 
                              value={study.client}
                              onChange={(e) => handleChange('caseStudies', idx, 'client', e.target.value)}
                              className="w-full border-2 border-black p-3 font-black uppercase text-lg"
                            />
                         </div>
                         <div>
                            <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Project Title</label>
                            <input 
                              value={study.title}
                              onChange={(e) => handleChange('caseStudies', idx, 'title', e.target.value)}
                              className="w-full border-2 border-black p-3 font-bold"
                            />
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Role</label>
                              <input 
                                value={study.role}
                                onChange={(e) => handleChange('caseStudies', idx, 'role', e.target.value)}
                                className="w-full border-2 border-black p-3 text-sm"
                              />
                           </div>
                           <div>
                              <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Key Stat</label>
                              <input 
                                value={study.stats}
                                onChange={(e) => handleChange('caseStudies', idx, 'stats', e.target.value)}
                                className="w-full border-2 border-black p-3 text-sm font-bold text-blue-800"
                              />
                           </div>
                         </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Description</label>
                          <textarea 
                            value={study.description}
                            onChange={(e) => handleChange('caseStudies', idx, 'description', e.target.value)}
                            className="w-full border-2 border-black p-3 h-32 text-sm leading-relaxed"
                          />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Cover Image</label>
                            <div className="flex items-center gap-4 bg-gray-50 border border-black p-2">
                              <img src={study.imageUrl} className="h-20 w-32 object-cover border border-black" />
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, 'caseStudies', idx)}
                                className="text-xs"
                              />
                            </div>
                        </div>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          )}

          {/* TIMELINE EDITOR */}
          {activeTab === 'TIMELINE' && (
             <div className="space-y-6 max-w-4xl mx-auto">
                {data.timeline.map((event, idx) => (
                  <div key={idx} className="bg-white border border-black p-6 flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-full md:w-32">
                      <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Year</label>
                      <input 
                        value={event.year}
                        onChange={(e) => handleChange('timeline', idx, 'year', e.target.value)}
                        className="w-full border-2 border-black p-3 font-mono font-bold text-center"
                      />
                    </div>
                    <div className="flex-1 w-full">
                      <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Title</label>
                      <input 
                        value={event.title}
                        onChange={(e) => handleChange('timeline', idx, 'title', e.target.value)}
                        className="w-full border-2 border-black p-3 font-bold mb-4"
                      />
                      <label className="block text-xs font-bold uppercase mb-1 text-gray-500">Description</label>
                      <textarea 
                        value={event.description}
                        onChange={(e) => handleChange('timeline', idx, 'description', e.target.value)}
                        className="w-full border-2 border-black p-3 h-24"
                      />
                    </div>
                  </div>
                ))}
             </div>
          )}

        </div>
        <div className="bg-black text-white p-2 text-center text-xs uppercase tracking-widest">
          Autosaving to local browser storage
        </div>
      </div>
    </div>
  );
};

export default Admin;
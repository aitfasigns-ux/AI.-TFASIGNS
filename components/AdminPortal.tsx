
import React, { useState, useEffect } from 'react';
import { storageService, getStorageUsage } from '../services/storage';
import { uploadToCloudinary } from '../services/cloudinary';
import { SiteContent, GalleryItem, Category, ServiceItem } from '../types';

interface AdminPortalProps {
  content: SiteContent;
  gallery: GalleryItem[];
  onUpdate: () => void;
  onClose: () => void;
}

const AdminPortal: React.FC<AdminPortalProps> = ({ content, gallery, onUpdate, onClose }) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'headlines' | 'services' | 'gallery' | 'seo' | 'integrations'>('settings');
  const [editContent, setEditContent] = useState<SiteContent>(() => JSON.parse(JSON.stringify(content)));
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [usage, setUsage] = useState(getStorageUsage());

  // Local state for manual URL inputs
  const [manualLogoUrl, setManualLogoUrl] = useState('');
  const [manualServiceUrl, setManualServiceUrl] = useState<{ [key: string]: string }>({});
  const [manualPortfolioUrl, setManualPortfolioUrl] = useState('');

  useEffect(() => {
    setUsage(getStorageUsage());
  }, [content, gallery]);

  const handleSaveAll = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsSaving(true);
    setSaveStatus('saving');
    
    try {
      storageService.setContent(editContent);
      await new Promise(r => setTimeout(r, 400));
      onUpdate();
      setSaveStatus('success');
      setUsage(getStorageUsage());
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err) {
      console.error("AdminPortal Save Failed:", err);
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const applyLogoUrl = (url: string) => {
    const updated = { ...editContent, logoUrl: url };
    setEditContent(updated);
    storageService.setContent(updated);
    onUpdate();
    setSaveStatus('success');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!editContent.cloudinaryCloudName || !editContent.cloudinaryUploadPreset) {
      alert("Configuration Required: Set Cloudinary credentials in the 'Cloud API' tab.");
      setActiveTab('integrations');
      return;
    }

    setIsUploading(true);
    try {
      const secureUrl = await uploadToCloudinary(
        file, 
        editContent.cloudinaryCloudName, 
        editContent.cloudinaryUploadPreset
      );
      applyLogoUrl(secureUrl);
    } catch (err: any) {
      alert(`Upload Error: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  const addServiceImageUrl = (serviceIdx: number, url: string) => {
    if (!url) return;
    const newServices = [...editContent.services];
    const currentImages = newServices[serviceIdx].images || [];
    newServices[serviceIdx].images = [...currentImages, url];
    
    const updatedContent = { ...editContent, services: newServices };
    setEditContent(updatedContent);
    storageService.setContent(updatedContent);
    onUpdate();
    setSaveStatus('success');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleServiceImageUpload = async (serviceIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!editContent.cloudinaryCloudName || !editContent.cloudinaryUploadPreset) {
      alert("Configuration Required: Set Cloudinary credentials in the 'Cloud API' tab.");
      setActiveTab('integrations');
      return;
    }

    setIsUploading(true);
    try {
      const secureUrl = await uploadToCloudinary(
        file,
        editContent.cloudinaryCloudName,
        editContent.cloudinaryUploadPreset
      );
      addServiceImageUrl(serviceIdx, secureUrl);
    } catch (err: any) {
      alert(`Upload Error: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveServiceImage = (serviceIdx: number, imgIdx: number) => {
    const newServices = [...editContent.services];
    if (newServices[serviceIdx].images) {
      newServices[serviceIdx].images = newServices[serviceIdx].images.filter((_, i) => i !== imgIdx);
      const updatedContent = { ...editContent, services: newServices };
      setEditContent(updatedContent);
      storageService.setContent(updatedContent);
      onUpdate();
    }
  };

  const handleAddGalleryItem = async (title: string, category: string, file?: File, directUrl?: string) => {
    let url = directUrl || '';

    if (file) {
      if (!editContent.cloudinaryCloudName || !editContent.cloudinaryUploadPreset) {
        alert("Configuration Required: Set Cloudinary credentials in the 'Cloud API' tab.");
        setActiveTab('integrations');
        return;
      }

      setIsUploading(true);
      try {
        url = await uploadToCloudinary(
          file, 
          editContent.cloudinaryCloudName, 
          editContent.cloudinaryUploadPreset
        );
      } catch (err: any) {
        alert(`Portfolio Upload Error: ${err.message}`);
        setIsUploading(false);
        return;
      }
    }

    if (!url) {
      alert("Please provide an image file or a direct URL.");
      return;
    }

    const newItem: GalleryItem = {
      id: Date.now().toString(),
      url: url,
      title,
      category
    };
    
    const newGallery = [newItem, ...gallery];
    storageService.setGallery(newGallery);
    onUpdate();
    setSaveStatus('success');
    setTimeout(() => setSaveStatus('idle'), 2000);
    setIsUploading(false);
    setManualPortfolioUrl('');
    (document.getElementById('p-title') as HTMLInputElement).value = '';
    (document.getElementById('p-file') as HTMLInputElement).value = '';
  };

  const navItems = [
    { id: 'settings', label: 'Identity', icon: '🏢', desc: 'Brand & Contact' },
    { id: 'headlines', label: 'Marketing', icon: '✍️', desc: 'Hero & Content' },
    { id: 'services', label: 'Services', icon: '🛠️', desc: 'Service Cards' },
    { id: 'gallery', label: 'Portfolio', icon: '📸', desc: 'Photo Assets' },
    { id: 'integrations', label: 'Cloud API', icon: '☁️', desc: 'Cloudinary' },
    { id: 'seo', label: 'SEO & AI', icon: '🚀', desc: 'Search Visibility' }
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-[1280px] h-[85vh] rounded-3xl shadow-2xl flex overflow-hidden border border-slate-200">
        
        {/* Sidebar */}
        <div className="w-80 bg-slate-50 border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-8 border-b border-slate-200">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xs">TFA</div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">SignManager</h2>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise CMS v2.4</p>
          </div>
          
          <nav className="flex-1 overflow-y-auto py-4">
            {navItems.map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-4 px-8 py-5 transition-all group relative ${
                  activeTab === item.id 
                    ? 'bg-white text-blue-600' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                {activeTab === item.id && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-blue-600 rounded-r-full"></div>}
                <span className={`text-2xl transition-transform ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </span>
                <div className="text-left">
                  <div className="text-sm font-bold leading-none mb-1">{item.label}</div>
                  <div className="text-[10px] font-medium text-slate-400">{item.desc}</div>
                </div>
              </button>
            ))}
          </nav>

          <div className="p-8 bg-slate-100/50 border-t border-slate-200 space-y-4">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span>Local Storage</span>
              <span className={parseFloat(usage.percent) > 80 ? 'text-red-600' : 'text-slate-600'}>{usage.percent}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className={`h-full transition-all duration-1000 ${parseFloat(usage.percent) > 80 ? 'bg-red-500' : 'bg-blue-600'}`} style={{ width: `${usage.percent}%` }}></div>
            </div>
            <button 
              onClick={() => storageService.resetData()}
              className="w-full text-center text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors"
            >
              Factory Reset Data
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-white">
          <header className="h-20 border-b border-slate-100 flex items-center justify-between px-10 shrink-0">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-bold text-slate-900">{navItems.find(n => n.id === activeTab)?.label} Settings</h3>
              {saveStatus !== 'idle' && (
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border animate-in slide-in-from-top-2 duration-300 ${
                  saveStatus === 'saving' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                  saveStatus === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                  'bg-rose-50 text-rose-600 border-rose-100'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${saveStatus === 'saving' ? 'bg-blue-600 animate-pulse' : saveStatus === 'success' ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                  {saveStatus === 'saving' ? 'Processing...' : saveStatus === 'success' ? 'All changes saved' : 'Action failed'}
                </div>
              )}
            </div>
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors">
              <span className="text-xl">✕</span>
            </button>
          </header>

          <main className="flex-1 overflow-y-auto p-12 bg-slate-50/30">
            <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
              
              {activeTab === 'settings' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-widest text-blue-600">Brand Logo</h4>
                    <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden border-4 border-slate-100 flex items-center justify-center p-6 group">
                      <img src={editContent.logoUrl} alt="Logo" className="max-h-full max-w-full object-contain" />
                      <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                        <label className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest cursor-pointer shadow-xl hover:scale-105 transition-transform">
                          {isUploading ? 'Uploading...' : 'Upload New'}
                          <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" disabled={isUploading} />
                        </label>
                      </div>
                    </div>
                    <div className="pt-4 space-y-2">
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Manual URL Paste</label>
                       <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="https://..." 
                            value={manualLogoUrl}
                            onChange={(e) => setManualLogoUrl(e.target.value)}
                            className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-blue-600" 
                          />
                          <button 
                            onClick={() => { applyLogoUrl(manualLogoUrl); setManualLogoUrl(''); }}
                            className="bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest"
                          >
                            Apply
                          </button>
                       </div>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-widest text-blue-600">Company Details</h4>
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                        <input type="text" value={editContent.contactPhone} onChange={e => setEditContent({...editContent, contactPhone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"/>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sales Email</label>
                        <input type="email" value={editContent.contactEmail} onChange={e => setEditContent({...editContent, contactEmail: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"/>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Office Address</label>
                        <input type="text" value={editContent.address} onChange={e => setEditContent({...editContent, address: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"/>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'headlines' && (
                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <h4 className="text-xs font-black uppercase tracking-widest text-blue-600">Hero Section Content</h4>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Main Headline</label>
                        <input type="text" value={editContent.heroTitle} onChange={e => setEditContent({...editContent, heroTitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"/>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Subtitle</label>
                        <textarea value={editContent.heroSubtitle} onChange={e => setEditContent({...editContent, heroSubtitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none h-28"/>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Background Image URL</label>
                        <input type="text" value={editContent.heroImageUrl || ''} onChange={e => setEditContent({...editContent, heroImageUrl: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all" placeholder="https://..."/>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-6">
                  {editContent.services.map((s, idx) => (
                    <div key={s.id} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
                      <div className="flex gap-6 items-start">
                        <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-2xl shrink-0 border border-slate-100">
                          <input type="text" value={s.icon} onChange={e => { const n = [...editContent.services]; n[idx].icon = e.target.value; setEditContent({...editContent, services: n}); }} className="w-full bg-transparent text-center outline-none" />
                        </div>
                        <div className="flex-1 space-y-3">
                          <input type="text" value={s.title} onChange={e => { const n = [...editContent.services]; n[idx].title = e.target.value; setEditContent({...editContent, services: n}); }} className="w-full font-bold text-slate-900 border-b border-transparent focus:border-blue-600 transition-all outline-none pb-1" />
                          <textarea value={s.description} onChange={e => { const n = [...editContent.services]; n[idx].description = e.target.value; setEditContent({...editContent, services: n}); }} className="w-full text-slate-500 text-xs font-medium leading-relaxed bg-transparent border-none focus:ring-0 resize-none h-16 p-0" />
                        </div>
                      </div>

                      <div className="space-y-4 border-t border-slate-100 pt-6">
                        <div className="flex justify-between items-center mb-2">
                          <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Expertise Slider Gallery</h5>
                          <div className="flex gap-4">
                            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest cursor-pointer hover:underline">
                              {isUploading ? 'Uploading...' : 'Upload File'}
                              <input type="file" accept="image/*" className="hidden" disabled={isUploading} onChange={(e) => handleServiceImageUpload(idx, e)} />
                            </label>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                           <input 
                              type="text" 
                              placeholder="Add via direct URL (https://...)" 
                              value={manualServiceUrl[s.id] || ''}
                              onChange={(e) => setManualServiceUrl({...manualServiceUrl, [s.id]: e.target.value})}
                              className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] outline-none focus:border-blue-600" 
                           />
                           <button 
                              onClick={() => { addServiceImageUrl(idx, manualServiceUrl[s.id]); setManualServiceUrl({...manualServiceUrl, [s.id]: ''}); }}
                              className="bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest"
                           >
                              Add URL
                           </button>
                        </div>

                        <div className="flex flex-wrap gap-4 mt-4">
                          {s.images?.map((img, imgIdx) => (
                            <div key={imgIdx} className="relative w-24 h-24 rounded-lg overflow-hidden border border-slate-200 group/img">
                              <img src={img} className="w-full h-full object-cover" />
                              <button 
                                onClick={() => handleRemoveServiceImage(idx, imgIdx)}
                                className="absolute inset-0 bg-red-600/80 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-[10px]"
                              >
                                REMOVE
                              </button>
                            </div>
                          ))}
                          {(!s.images || s.images.length === 0) && (
                            <div className="w-24 h-24 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-[10px] text-slate-300 font-bold text-center p-2 uppercase tracking-tight">
                              No Photos Added
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
                    <h4 className="text-xs font-black uppercase tracking-widest text-blue-600">New Portfolio Asset</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Project Name</label>
                        <input type="text" id="p-title" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-600 transition-all" placeholder="e.g. West Loop Channel Letters" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</label>
                        <select id="p-cat" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-600 transition-all">
                          {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6 items-end">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Option A: Image File</label>
                        <input type="file" id="p-file" accept="image/*" className="w-full text-[10px] py-2" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Option B: Image URL</label>
                        <input 
                          type="text" 
                          placeholder="https://..." 
                          value={manualPortfolioUrl}
                          onChange={(e) => setManualPortfolioUrl(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-600 transition-all" 
                        />
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const t = document.getElementById('p-title') as HTMLInputElement;
                        const c = document.getElementById('p-cat') as HTMLSelectElement;
                        const f = document.getElementById('p-file') as HTMLInputElement;
                        const file = f.files?.[0];
                        
                        if (t.value && (file || manualPortfolioUrl)) {
                           handleAddGalleryItem(t.value, c.value, file, manualPortfolioUrl);
                        } else {
                           alert("Missing title or image source.");
                        }
                      }}
                      className="bg-slate-900 text-white px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg flex items-center gap-3 disabled:opacity-50"
                      disabled={isUploading}
                    >
                      {isUploading ? 'Publishing...' : 'Add to Portfolio'}
                    </button>
                  </div>

                  <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                    {gallery.map(item => (
                      <div key={item.id} className="group relative aspect-square rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                        <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                        <div className="absolute inset-0 bg-rose-600/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                          <button onClick={() => { if(confirm('Delete photo?')) { storageService.setGallery(gallery.filter(i => i.id !== item.id)); onUpdate(); } }} className="bg-white text-rose-600 w-8 h-8 rounded-full flex items-center justify-center text-lg shadow-xl">✕</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'integrations' && (
                <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm space-y-8">
                  <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl shadow-sm border border-blue-100">☁️</div>
                    <div>
                      <h4 className="font-bold text-slate-900">Cloudinary Credentials</h4>
                      <p className="text-xs text-slate-500 font-medium">Authentication for automated image uploads</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cloud Name</label>
                      <input type="text" value={editContent.cloudinaryCloudName || ''} onChange={e => setEditContent({...editContent, cloudinaryCloudName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 transition-all outline-none" placeholder="Cloud ID"/>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upload Preset (Unsigned)</label>
                      <input type="text" value={editContent.cloudinaryUploadPreset || ''} onChange={e => setEditContent({...editContent, cloudinaryUploadPreset: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 transition-all outline-none" placeholder="Preset ID"/>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'seo' && (
                <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm space-y-8">
                   <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-sm border border-indigo-100">🚀</div>
                    <div>
                      <h4 className="font-bold text-slate-900">Search Engine Discovery</h4>
                      <p className="text-xs text-slate-500 font-medium">Global metadata and AI crawler instructions</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Meta Browser Title</label>
                      <input type="text" value={editContent.metaTitle} onChange={e => setEditContent({...editContent, metaTitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Meta Description (Snippet)</label>
                      <textarea value={editContent.metaDescription} onChange={e => setEditContent({...editContent, metaDescription: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 outline-none resize-none h-28" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Keywords (Indexing)</label>
                      <textarea value={editContent.keywords} onChange={e => setEditContent({...editContent, keywords: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 outline-none resize-none h-20" />
                    </div>
                  </div>
                </div>
              )}

            </div>
          </main>

          <footer className="h-24 border-t border-slate-100 px-12 flex items-center justify-end bg-white shrink-0">
            <div className="flex items-center gap-4">
              <button onClick={onClose} className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">Discard</button>
              <button 
                disabled={isSaving || isUploading}
                onClick={handleSaveAll}
                className="bg-blue-600 hover:bg-slate-950 text-white px-10 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-blue-600/10 flex items-center gap-3 active:scale-95 disabled:opacity-50"
              >
                {isSaving ? 'Processing Update...' : 'Commit Site Changes'}
              </button>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
};

export default AdminPortal;

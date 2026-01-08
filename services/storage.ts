
import { SiteContent, GalleryItem } from '../types';
import { DEFAULT_CONTENT, INITIAL_GALLERY } from '../constants';

const CONTENT_KEY = 'tfa_site_content_v2';
const GALLERY_KEY = 'tfa_site_gallery_v2';

export const getStorageUsage = () => {
  const content = localStorage.getItem(CONTENT_KEY) || '';
  const gallery = localStorage.getItem(GALLERY_KEY) || '';
  const totalBytes = (content.length + gallery.length) * 2;
  const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
  return {
    contentSize: (content.length * 2 / 1024 / 1024).toFixed(2),
    gallerySize: (gallery.length * 2 / 1024 / 1024).toFixed(2),
    totalMB,
    percent: Math.min(100, (parseFloat(totalMB) / 5) * 100).toFixed(0)
  };
};

export const storageService = {
  getContent: (): SiteContent => {
    try {
      const data = localStorage.getItem(CONTENT_KEY);
      if (!data) return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
      
      const parsed = JSON.parse(data);
      
      // Deep merge services to ensure images array exists for old data
      const mergedServices = DEFAULT_CONTENT.services.map(defaultService => {
        const savedService = parsed.services?.find((s: any) => s.id === defaultService.id);
        if (savedService) {
          return {
            ...defaultService,
            ...savedService,
            // Ensure images array is preserved if present in saved, or default if missing in saved
            images: savedService.images || defaultService.images || []
          };
        }
        return defaultService;
      });

      return { 
        ...DEFAULT_CONTENT, 
        ...parsed, 
        services: mergedServices 
      };
    } catch (e) {
      console.error("Storage Read Error:", e);
      return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
    }
  },
  
  setContent: (content: SiteContent) => {
    try {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
    } catch (e: any) {
      const msg = e.name === 'QuotaExceededError' 
        ? "Storage full. Please remove some portfolio photos."
        : `Save failed: ${e.message}`;
      alert(msg);
      throw e;
    }
  },
  
  getGallery: (): GalleryItem[] => {
    try {
      const data = localStorage.getItem(GALLERY_KEY);
      return data ? JSON.parse(data) : JSON.parse(JSON.stringify(INITIAL_GALLERY));
    } catch (e) {
      return JSON.parse(JSON.stringify(INITIAL_GALLERY));
    }
  },
  
  setGallery: (gallery: GalleryItem[]) => {
    try {
      localStorage.setItem(GALLERY_KEY, JSON.stringify(gallery));
    } catch (e: any) {
      alert("Gallery Save Failed.");
      throw e;
    }
  },
  
  resetData: () => {
    if (confirm("Reset to factory defaults? All custom changes will be lost.")) {
      localStorage.removeItem(CONTENT_KEY);
      localStorage.removeItem(GALLERY_KEY);
      window.location.reload();
    }
  }
};

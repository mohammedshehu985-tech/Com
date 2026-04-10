/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Menu, 
  Download, 
  Heart, 
  Share2, 
  X, 
  Layers, 
  Zap, 
  Image as ImageIcon,
  Smartphone,
  Info,
  ChevronRight
} from 'lucide-react';

// --- Types ---

interface Wallpaper {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  layers: string[]; // For 4D effect simulation
  author: string;
  likes: number;
}

// --- Data Generation ---

const CATEGORIES = ["All", "Amoled", "Abstract", "Nature", "Space", "Gaming", "Cyberpunk", "Automotive"];

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Amoled: ["dark", "minimal", "black", "oled"],
  Abstract: ["abstract", "texture", "fluid", "geometric"],
  Nature: ["mountains", "forest", "ocean", "landscape"],
  Space: ["galaxy", "nebula", "stars", "planet"],
  Gaming: ["gaming", "setup", "cyber", "esports"],
  Cyberpunk: ["cyberpunk", "neon", "tokyo", "futuristic"],
  Automotive: ["supercar", "hypercar", "classic", "racing", "drift"]
};

const AUTHORS = ["NeoVibe", "CosmosArt", "ZenNature", "FluidMind", "DarkSoul", "GamerX", "PixelMaster", "VividDream", "AutoVision", "SpeedHunter"];

const generateWallpapers = (count: number): Wallpaper[] => {
  const wallpapers: Wallpaper[] = [];
  const categories = Object.keys(CATEGORY_KEYWORDS);
  
  // First 1000 random
  for (let i = 1; i <= 1000; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const keywords = CATEGORY_KEYWORDS[category];
    const keyword = keywords[Math.floor(Math.random() * keywords.length)];
    const id = i.toString();
    
    const seed = `pixel4d-${id}`;
    const thumbnail = `https://picsum.photos/seed/${seed}/800/1200`;
    const layer1 = `https://picsum.photos/seed/${seed}-l1/1200/1800`;
    const layer2 = `https://picsum.photos/seed/${seed}-l2/1200/1800`;

    wallpapers.push({
      id,
      title: `${category} ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} #${i}`,
      category,
      thumbnail,
      layers: [layer1, layer2],
      author: AUTHORS[Math.floor(Math.random() * AUTHORS.length)],
      likes: Math.floor(Math.random() * 5000) + 100
    });
  }

  // Add 200 specific Automotive
  for (let i = 1001; i <= 1200; i++) {
    const category = "Automotive";
    const keywords = CATEGORY_KEYWORDS[category];
    const keyword = keywords[Math.floor(Math.random() * keywords.length)];
    const id = i.toString();
    
    const seed = `auto4d-${id}`;
    const thumbnail = `https://picsum.photos/seed/${seed}/800/1200`;
    const layer1 = `https://picsum.photos/seed/${seed}-l1/1200/1800`;
    const layer2 = `https://picsum.photos/seed/${seed}-l2/1200/1800`;

    wallpapers.push({
      id,
      title: `3D ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Beast #${i}`,
      category,
      thumbnail,
      layers: [layer1, layer2],
      author: AUTHORS[Math.floor(Math.random() * AUTHORS.length)],
      likes: Math.floor(Math.random() * 8000) + 500
    });
  }

  return wallpapers;
};

const ALL_WALLPAPERS = generateWallpapers(1200);

// --- Components ---

const ParallaxPreview = ({ 
  wallpaper, 
  onClose, 
  onDownload, 
  isDownloading 
}: { 
  wallpaper: Wallpaper, 
  onClose: () => void, 
  onDownload: (e: React.FormEvent, w: Wallpaper) => void,
  isDownloading: boolean
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-8"
    >
      <div className="relative w-full max-w-5xl h-full flex flex-col md:flex-row gap-8">
        {/* Parallax Container */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
          className="relative flex-1 bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group cursor-none"
        >
          {wallpaper.layers.map((layer, idx) => (
            <motion.div
              key={idx}
              className="absolute inset-0 w-full h-full"
              animate={{
                x: mousePos.x * (idx + 1) * 30,
                y: mousePos.y * (idx + 1) * 30,
                scale: 1.1
              }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            >
              <img 
                src={layer} 
                alt={`Layer ${idx}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}

          {/* Overlay UI */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-3 rounded-full glass hover:bg-white/10 transition-colors pointer-events-auto"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between pointer-events-none">
            <div>
              <h2 className="text-3xl font-bold mb-1">{wallpaper.title}</h2>
              <p className="text-white/60 flex items-center gap-2">
                <Layers className="w-4 h-4" /> 4D Parallax Active
              </p>
            </div>
            <div className="flex gap-3 pointer-events-auto">
              <button className="p-4 rounded-2xl glass hover:bg-white/10 transition-all">
                <Heart className="w-6 h-6" />
              </button>
              <button className="p-4 rounded-2xl glass hover:bg-white/10 transition-all">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="w-full md:w-80 flex flex-col gap-6">
          <div className="p-6 rounded-3xl glass border border-white/5">
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-4">Creator</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold">
                {wallpaper.author[0]}
              </div>
              <div>
                <p className="font-semibold">{wallpaper.author}</p>
                <p className="text-xs text-white/40">Verified Artist</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <p className="text-xs text-white/40 mb-1">Likes</p>
                <p className="font-bold">{wallpaper.likes.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <p className="text-xs text-white/40 mb-1">Downloads</p>
                <p className="font-bold">12.4K</p>
              </div>
            </div>

            <button 
              onClick={(e) => onDownload(e, wallpaper)}
              disabled={isDownloading}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                isDownloading ? 'bg-white/20 text-white/40 cursor-not-allowed' : 'bg-white text-black hover:bg-white/90'
              }`}
            >
              {isDownloading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <Download className="w-5 h-5" />
              )}
              {isDownloading ? 'Downloading...' : 'Save to Phone'}
            </button>
          </div>

          <div className="p-6 rounded-3xl glass border border-white/5 flex-1">
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-4">Features</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                Battery Optimized
              </li>
              <li className="flex items-center gap-3 text-sm">
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                  <Smartphone className="w-4 h-4" />
                </div>
                Ultra HD Resolution
              </li>
              <li className="flex items-center gap-3 text-sm">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                  <Layers className="w-4 h-4" />
                </div>
                Multi-Layer Depth
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [view, setView] = useState<'home' | 'detail'>('home');
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Infinite scroll logic
      if (view === 'home' && (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
        setVisibleCount(prev => Math.min(prev + 12, 1200));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  // Scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleDownload = async (e: React.MouseEvent | React.FormEvent, wallpaper: Wallpaper) => {
    if (e) e.stopPropagation();
    if (downloadingId) return;

    setDownloadingId(wallpaper.id);
    try {
      const response = await fetch(wallpaper.thumbnail);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${wallpaper.title.replace(/\s+/g, '_')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      window.open(wallpaper.thumbnail, '_blank');
    } finally {
      setDownloadingId(null);
    }
  };

  const filteredWallpapers = ALL_WALLPAPERS.filter(w => {
    const matchesCategory = selectedCategory === "All" || w.category === selectedCategory;
    const matchesSearch = w.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleWallpapers = filteredWallpapers.slice(0, visibleCount);

  const openWallpaper = (wallpaper: Wallpaper) => {
    setSelectedWallpaper(wallpaper);
    setView('detail');
  };

  const closeWallpaper = () => {
    setView('home');
    // We keep selectedWallpaper for the exit animation if we were using AnimatePresence 
    // but here we are switching views entirely.
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pb-20"
          >
            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'glass-dark py-4' : 'bg-transparent py-6'}`}>
              <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Layers className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-xl font-bold tracking-tight hidden sm:block">Pixel 4D Wallo</h1>
                </div>

                <div className="flex-1 max-w-md mx-8 relative hidden md:block">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input 
                    type="text" 
                    placeholder="Search 1,200+ wallpapers..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(12);
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-sm"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <button className="p-2.5 rounded-xl glass hover:bg-white/10 transition-all">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2.5 rounded-xl glass hover:bg-white/10 transition-all">
                    <Menu className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </nav>

            {/* Hero Section */}
            <header className="pt-32 pb-12 px-6 max-w-7xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative rounded-[2.5rem] overflow-hidden bg-neutral-900 aspect-[21/9] flex items-center px-12 group"
              >
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1920" 
                  alt="Hero" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
                
                <div className="relative z-10 max-w-xl">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">
                    <Zap className="w-3 h-3" /> Massive Library
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black mb-6 leading-[1.1]">1,200+ Wallpapers at Your Fingertips</h2>
                  <p className="text-lg text-white/60 mb-8 max-w-md">Browse our extensive collection of 4D parallax wallpapers across all categories, including new Automotive 3D.</p>
                  <button className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all active:scale-95 shadow-xl shadow-indigo-600/20">
                    Explore Premium
                  </button>
                </div>
              </motion.div>
            </header>

            {/* Categories */}
            <section className="px-6 max-w-7xl mx-auto mb-12">
              <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisibleCount(12);
                    }}
                    className={`px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat 
                        ? 'bg-white text-black shadow-lg shadow-white/10' 
                        : 'glass text-white/60 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            {/* Grid */}
            <main className="px-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  {selectedCategory} Wallpapers
                  <span className="text-sm font-normal text-white/30">{filteredWallpapers.length} items</span>
                </h3>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  Sort by: <span className="text-white font-medium flex items-center gap-1 cursor-pointer">Popular <ChevronRight className="w-4 h-4" /></span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {visibleWallpapers.map((wallpaper, idx) => (
                  <motion.div
                    key={wallpaper.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (idx % 12) * 0.05 }}
                    onClick={() => openWallpaper(wallpaper)}
                    className="group relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-neutral-900 cursor-pointer border border-white/5"
                  >
                    <img 
                      src={wallpaper.thumbnail} 
                      alt={wallpaper.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 flex flex-col gap-2">
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-2.5 rounded-xl glass hover:bg-white/20 transition-all"
                      >
                        <Heart className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={(e) => handleDownload(e, wallpaper)}
                        disabled={downloadingId === wallpaper.id}
                        className={`p-2.5 rounded-xl glass hover:bg-white/20 transition-all ${downloadingId === wallpaper.id ? 'text-white/20' : 'text-indigo-400'}`}
                        title="Download Wallpaper"
                      >
                        {downloadingId === wallpaper.id ? (
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                          <Download className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">{wallpaper.category}</p>
                      <h4 className="text-xl font-bold mb-3">{wallpaper.title}</h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                            {wallpaper.author[0]}
                          </div>
                          <span className="text-xs text-white/60">{wallpaper.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold">
                          <Zap className="w-3 h-3 text-yellow-400" /> 4D
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {visibleCount < filteredWallpapers.length && (
                <div className="mt-12 text-center">
                  <button 
                    onClick={() => setVisibleCount(prev => Math.min(prev + 24, filteredWallpapers.length))}
                    className="px-8 py-4 rounded-2xl glass hover:bg-white/10 transition-all font-bold"
                  >
                    Load More Wallpapers
                  </button>
                </div>
              )}

              {filteredWallpapers.length === 0 && (
                <div className="py-32 text-center">
                  <ImageIcon className="w-16 h-16 text-white/10 mx-auto mb-4" />
                  <p className="text-white/40 text-lg">No wallpapers found matching your search.</p>
                </div>
              )}
            </main>

            {/* Footer */}
            <footer className="mt-20 py-12 border-t border-white/5 px-6">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white/40" />
                  </div>
                  <p className="text-sm text-white/40 font-medium">© 2026 Pixel 4D Wallo. All rights reserved.</p>
                </div>
                
                <div className="flex flex-col items-center md:items-end gap-1">
                  <p className="text-xs text-white/20 uppercase tracking-widest font-bold">Website Manager</p>
                  <p className="text-sm font-bold text-white/80 tracking-tight">SHEHU MOHAMMED</p>
                </div>
              </div>
            </footer>

            {/* Footer / Bottom Nav for Mobile */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden">
              <div className="glass-dark rounded-full px-8 py-4 flex items-center gap-10 shadow-2xl border border-white/10">
                <button className="text-white"><ImageIcon className="w-6 h-6" /></button>
                <button className="text-white/40"><Search className="w-6 h-6" /></button>
                <button className="text-white/40"><Heart className="w-6 h-6" /></button>
                <button className="text-white/40"><Smartphone className="w-6 h-6" /></button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="min-h-screen"
          >
            {selectedWallpaper && (
              <ParallaxPreview 
                wallpaper={selectedWallpaper} 
                onClose={closeWallpaper} 
                onDownload={handleDownload}
                isDownloading={downloadingId === selectedWallpaper.id}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

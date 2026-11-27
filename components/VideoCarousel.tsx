import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Play, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

import { videoService, Video } from '../services/videoService';

const VideoCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<number, boolean>>({});
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      const data = await videoService.getAllVideos();
      setVideos(data);
      setLoading(false);
    };
    fetchVideos();
  }, []);

  // Auto-scroll the carousel
  const startAutoScroll = useCallback(() => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    autoScrollRef.current = setInterval(() => {
      if (!scrollRef.current || activeId !== null || videos.length === 0) return;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: 360, behavior: 'smooth' });
      }
    }, 4000);
  }, [activeId, videos.length]);

  useEffect(() => {
    if (videos.length > 0) {
      startAutoScroll();
    }
    return () => { if (autoScrollRef.current) clearInterval(autoScrollRef.current); };
  }, [startAutoScroll, videos.length]);

  const handleMouseEnter = (index: number) => {
    setActiveId(videos[index].id);
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);
    const vid = videoRefs.current[index];
    if (vid) {
      vid.currentTime = 0;
      vid.muted = mutedMap[index] !== false;
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = (index: number) => {
    setActiveId(null);
    startAutoScroll();
    const vid = videoRefs.current[index];
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  const toggleMute = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRefs.current[index];
    if (vid) {
      vid.muted = !vid.muted;
      setMutedMap(prev => ({ ...prev, [index]: !vid.muted }));
    }
  };

  const scrollBy = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  if (loading) return null;

  return (
    <section className="py-20 md:py-28 bg-white dark:bg-slate-950 relative overflow-hidden flex flex-col items-center">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 text-xs font-black tracking-widest uppercase mb-4 border border-indigo-500/20">
              📸 Moments
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
              Life at{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent animate-gradient">
                Datum
              </span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md text-sm md:text-base font-medium">
              Watch highlights from our events, meetups, and community moments. Hover to play.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 mr-4">
              {videos.map((v) => (
                <div
                  key={v.id}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeId === v.id ? 'bg-indigo-400 w-6' : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => scrollBy(-1)}
              className="w-11 h-11 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all border border-slate-700/50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              className="w-11 h-11 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all border border-slate-700/50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video strip */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video, i) => {
            const isActive = activeId === video.id;
            return (
              <div
                key={video.id}
                className="flex-shrink-0 snap-center"
                onMouseEnter={() => handleMouseEnter(i)}
                onMouseLeave={() => handleMouseLeave(i)}
              >
                <div
                  className={`relative w-[280px] h-[460px] md:w-[320px] md:h-[520px] rounded-[28px] overflow-hidden transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'scale-[1.03] ring-2 ring-offset-2 ring-offset-slate-950'
                      : 'scale-100'
                  }`}
                  style={{
                    boxShadow: isActive
                      ? `0 0 80px -15px ${video.accent}50, 0 25px 50px -12px rgba(0,0,0,0.6)`
                      : '0 10px 30px -10px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Video */}
                  <div className="absolute inset-0 bg-slate-900">
                    <video
                      ref={(el) => { videoRefs.current[i] = el; }}
                      src={video.src}
                      className="w-full h-full object-cover"
                      loop
                      muted
                      playsInline
                      preload="metadata"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive ? 'opacity-50' : 'opacity-70'
                  } bg-gradient-to-t from-black via-black/30 to-transparent`} />

                  {/* Tag */}
                  <div className="absolute top-4 left-4 z-20">
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-xl border border-white/10"
                      style={{ background: `${video.accent}20`, color: video.accent }}
                    >
                      {video.tag}
                    </span>
                  </div>

                  {/* Play icon (idle state) */}
                  <div className={`absolute inset-0 flex items-center justify-center z-20 transition-all duration-500 ${
                    isActive ? 'opacity-0 scale-150' : 'opacity-100 scale-100'
                  }`}>
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-2xl">
                      <Play className="w-7 h-7 text-white ml-1" fill="white" />
                    </div>
                  </div>

                  {/* Mute toggle */}
                  {isActive && (
                    <button
                      onClick={(e) => toggleMute(i, e)}
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white transition-all z-30 border border-white/10"
                    >
                      {mutedMap[i] === false ? (
                        <Volume2 className="w-4 h-4" />
                      ) : (
                        <VolumeX className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                    <div className={`transform transition-all duration-500 ${
                      isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'
                    }`}>
                      <h3 className="text-white font-black text-lg mb-1.5">
                        {video.title}
                      </h3>
                      <p className="text-white/50 text-xs leading-relaxed line-clamp-2">
                        {video.subtitle}
                      </p>
                    </div>

                    {/* Playing indicator */}
                    {isActive && (
                      <div className="mt-3 flex items-center gap-1.5">
                        <div className="flex gap-[3px] items-end">
                          {[0, 1, 2, 3].map(n => (
                            <div
                              key={n}
                              className="w-[3px] rounded-full bg-indigo-400"
                              style={{
                                height: `${10 + (n % 2 === 0 ? 6 : 10)}px`,
                                animation: `equalizer 0.${5 + n}s ease-in-out infinite alternate`,
                              }}
                            />
                          ))}
                        </div>
                        <span className="text-white/40 text-[10px] font-medium ml-1">Now playing</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Equalizer animation */}
      <style>{`
        @keyframes equalizer {
          0% { height: 4px; }
          100% { height: 16px; }
        }
      `}</style>
    </section>
  );
};

export default VideoCarousel;

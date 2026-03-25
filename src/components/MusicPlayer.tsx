import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "AI Synthwave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/200/200"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/200/200"
  },
  {
    id: 3,
    title: "Digital Pulse",
    artist: "Silicon Soul",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/200/200"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress);
    }
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-neon-pink/30 shadow-[0_0_30px_rgba(255,0,255,0.1)]">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center gap-6">
        <div className="relative w-24 h-24 flex-shrink-0">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className={`w-full h-full object-cover rounded-lg border-2 border-neon-pink/50 ${isPlaying ? 'animate-[spin_8s_linear_infinite]' : ''}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full border border-neon-pink/50" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-neon-pink truncate neon-text-pink">{currentTrack.title}</h3>
          <p className="text-neon-cyan/70 text-sm font-mono truncate">{currentTrack.artist}</p>
          
          <div className="mt-4 flex items-center gap-4">
            <button onClick={prevTrack} className="text-neon-cyan hover:text-white transition-colors">
              <SkipBack size={24} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center bg-neon-pink text-white rounded-full hover:scale-110 transition-transform shadow-[0_0_15px_#ff00ff]"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} fill="currentColor" />}
            </button>
            <button onClick={nextTrack} className="text-neon-cyan hover:text-white transition-colors">
              <SkipForward size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-neon-cyan shadow-[0_0_10px_#00ffff] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-neon-cyan/40">
        <div className="flex items-center gap-2">
          <Volume2 size={12} />
          <span>AUTO-GAIN ENABLED</span>
        </div>
        <div className="flex items-center gap-2">
          <Music size={12} />
          <span>TRACK {currentTrackIndex + 1}/{TRACKS.length}</span>
        </div>
      </div>
    </div>
  );
};

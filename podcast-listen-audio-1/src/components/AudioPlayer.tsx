import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, X } from 'lucide-react';
import { Episode } from '../data/podcastData';

interface AudioPlayerProps {
  episode: Episode | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onClose: () => void;
}

export default function AudioPlayer({ episode, isPlaying, onPlayPause, onClose }: AudioPlayerProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [speed, setSpeed] = useState(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current && episode) {
      audioRef.current = new Audio(episode.audioUrl);
      audioRef.current.addEventListener('loadedmetadata', () => {
        setDuration(audioRef.current?.duration || 0);
      });
      audioRef.current.addEventListener('timeupdate', () => {
        setCurrentTime(audioRef.current?.currentTime || 0);
      });
      audioRef.current.addEventListener('ended', () => {
        onPlayPause();
      });
    }
  }, [episode, onPlayPause]);

  useEffect(() => {
    if (audioRef.current && episode && audioRef.current.src !== episode.audioUrl) {
      audioRef.current.src = episode.audioUrl;
      audioRef.current.load();
      setCurrentTime(0);
    }
  }, [episode]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log('Playback error:', err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  if (!episode) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSkip = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(audioRef.current.currentTime + seconds, duration));
    }
  };

  const handleSpeedChange = () => {
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(speed);
    setSpeed(speeds[(currentIndex + 1) % speeds.length]);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-900 to-blue-900 border-t border-purple-700 shadow-2xl z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          <img src={episode.coverArt} alt={episode.title} className="w-16 h-16 rounded-lg" />
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-bold truncate">{episode.title}</h4>
            <p className="text-gray-300 text-sm truncate">{episode.category}</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => handleSkip(-15)} className="text-white hover:text-purple-300 transition">
              <SkipBack className="w-5 h-5" />
            </button>
            <button onClick={onPlayPause} className="bg-white rounded-full p-3 hover:bg-gray-200 transition">
              {isPlaying ? <Pause className="w-6 h-6 text-purple-900" /> : <Play className="w-6 h-6 text-purple-900 fill-purple-900" />}
            </button>
            <button onClick={() => handleSkip(15)} className="text-white hover:text-purple-300 transition">
              <SkipForward className="w-5 h-5" />
            </button>
            <button onClick={handleSpeedChange} className="text-white hover:text-purple-300 transition text-sm font-bold min-w-[40px]">
              {speed}x
            </button>
            <div className="flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-white" />
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-20" />
            </div>
            <button onClick={onClose} className="text-white hover:text-red-400 transition">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-white text-xs">{formatTime(currentTime)}</span>
          <input 
            type="range" 
            min="0" 
            max={duration || episode.duration} 
            value={currentTime} 
            onChange={handleSeek}
            className="flex-1"
          />
          <span className="text-white text-xs">{formatTime(duration || episode.duration)}</span>
        </div>
      </div>
    </div>
  );
}

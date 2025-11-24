import { X, Play, Clock, Calendar } from 'lucide-react';
import { Episode } from '../data/podcastData';

interface EpisodeModalProps {
  episode: Episode | null;
  onClose: () => void;
  onPlay: (episode: Episode) => void;
}

export default function EpisodeModal({ episode, onClose, onPlay }: EpisodeModalProps) {
  if (!episode) return null;

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} minutes`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img src={episode.coverArt} alt={episode.title} className="w-full h-64 object-cover rounded-t-2xl" />
          <button onClick={onClose} className="absolute top-4 right-4 bg-black/50 rounded-full p-2 hover:bg-black/70 transition">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="p-6">
          <span className="inline-block bg-purple-600 text-white text-xs px-3 py-1 rounded-full mb-3">{episode.category}</span>
          <h2 className="text-3xl font-bold text-white mb-4">{episode.title}</h2>
          <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatDuration(episode.duration)}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(episode.date)}
            </span>
            <span>{episode.plays.toLocaleString()} plays</span>
          </div>
          <p className="text-gray-300 leading-relaxed mb-6">{episode.description}</p>
          <button 
            onClick={() => {
              onPlay(episode);
              onClose();
            }}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 hover:from-purple-500 hover:to-blue-500 transition"
          >
            <Play className="w-6 h-6 fill-white" />
            Play Episode
          </button>
        </div>
      </div>
    </div>
  );
}

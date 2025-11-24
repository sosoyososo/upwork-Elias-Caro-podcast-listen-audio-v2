import { Play, Clock } from 'lucide-react';
import { Episode } from '../data/podcastData';
interface PodcastCardProps {
  episode: Episode;
  onPlay: (episode: Episode) => void;
  onCardClick: (episode: Episode) => void;
}
export default function PodcastCard({
  episode,
  onPlay,
  onCardClick
}: PodcastCardProps) {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };
  const formatPlays = (plays: number) => {
    if (plays >= 1000) return `${(plays / 1000).toFixed(1)}K plays`;
    return `${plays} plays`;
  };
  return <div className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group" onClick={() => onCardClick(episode)}>
      <div className="relative">
        <img src={episode.coverArt} alt={episode.title} className="w-full aspect-square object-cover" />
        <button onClick={e => {
        e.stopPropagation();
        onPlay(episode);
      }} className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-purple-600 rounded-full p-4 hover:bg-purple-500 transition-colors">
            <Play className="w-8 h-8 text-white fill-white" />
          </div>
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">{episode.title}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{episode.description}</p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDuration(episode.duration)}
          </span>
          <span>{formatPlays(episode.plays)}</span>
        </div>
      </div>
    </div>;
}
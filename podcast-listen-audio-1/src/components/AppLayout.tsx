import { useState, useMemo, useEffect } from 'react';
import { Search, Play, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { episodes as staticEpisodes, categories, Episode } from '../data/podcastData';
import PodcastCard from './PodcastCard';
import AudioPlayer from './AudioPlayer';
import EpisodeModal from './EpisodeModal';


export default function AppLayout() {
  const [selectedCategory, setSelectedCategory] = useState('Drug Development');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [dbEpisodes, setDbEpisodes] = useState<Episode[]>([]);

  useEffect(() => {
    const fetchDbPodcasts = async () => {
      const { data } = await supabase.from('podcasts').select('*');
      if (data) {
        const mapped = data.map(p => ({
          id: p.id,
          title: p.title,
          description: p.description,
          duration: p.duration,
          category: p.category,
          coverArt: p.cover_art,
          audioUrl: p.audio_url,
          plays: p.plays || 0,
          date: new Date(p.created_at).toISOString().split('T')[0]
        }));
        setDbEpisodes(mapped);
      }
    };
    fetchDbPodcasts();
  }, []);

  const episodes = [...staticEpisodes, ...dbEpisodes];

  const filteredEpisodes = useMemo(() => {
    return episodes.filter(ep => {
      const matchesCategory = ep.category === selectedCategory;
      const matchesSearch = ep.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           ep.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, episodes]);

  const handlePlay = (episode: Episode) => {
    if (currentEpisode?.id === episode.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentEpisode(episode);
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 pb-32">
      {/* Navigation Bar */}
      <nav className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <img 
            src="https://d64gsuwffb70l.cloudfront.net/68fc051b645154bb79d8525c_1761773359275_e3a54f65.jpg" 
            alt="LAB2Market 3Ci" 
            className="h-12"
          />
          <Link 
            to="/admin" 
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-semibold flex items-center gap-2 hover:from-purple-500 hover:to-blue-500 transition"
          >
            <Upload className="w-4 h-4" />
            Upload Audio

          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-gray-900">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-3xl px-4">
            <h1 className="text-6xl font-bold text-white mb-4">LAB2Market Audio Library</h1>

          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search audio..."

              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800 text-white pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                selectedCategory === cat 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Category Banner and Episodes */}
        <div>
          <div className="bg-gradient-to-r from-purple-800 to-blue-800 rounded-lg p-6 mb-6">
            <h2 className="text-4xl font-bold text-white">{selectedCategory}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredEpisodes.map(ep => (
              <PodcastCard key={ep.id} episode={ep} onPlay={handlePlay} onCardClick={setSelectedEpisode} />
            ))}
          </div>
        </div>
      </div>

      <AudioPlayer 
        episode={currentEpisode} 
        isPlaying={isPlaying} 
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onClose={() => {
          setCurrentEpisode(null);
          setIsPlaying(false);
        }}
      />

      <EpisodeModal 
        episode={selectedEpisode} 
        onClose={() => setSelectedEpisode(null)}
        onPlay={handlePlay}
      />
    </div>
  );
}

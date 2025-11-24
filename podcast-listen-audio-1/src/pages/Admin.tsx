import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload, Trash2, Plus, Home, LogOut } from 'lucide-react';
import { categories } from '@/data/podcastData';
import AdminAuthCheck from '@/components/AdminAuthCheck';


interface Podcast {
  id: string;
  title: string;
  description: string;
  duration: number;
  category: string;
  cover_art: string;
  audio_url: string;
  plays: number;
  created_at: string;
}

export default function Admin() {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Drug Development',
    audioFile: null as File | null,
    coverFile: null as File | null,
  });


  useEffect(() => {
    fetchPodcasts();
  }, []);

  const fetchPodcasts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('podcasts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      setPodcasts(data || []);
    }
    setLoading(false);
  };

  const uploadFile = async (file: File, bucket: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) throw uploadError;
    
    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
    return data.publicUrl;
  };

  const getAudioDuration = (file: File): Promise<number> => {
    return new Promise((resolve) => {
      const audio = new Audio();
      const url = URL.createObjectURL(file);
      
      audio.addEventListener('loadedmetadata', () => {
        URL.revokeObjectURL(url);
        resolve(Math.floor(audio.duration) || 180);
      });
      
      audio.addEventListener('error', () => {
        URL.revokeObjectURL(url);
        resolve(180); // Default 3 minutes if error
      });
      
      audio.src = url;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.audioFile || !formData.coverFile) {
      toast({ title: 'Error', description: 'Please upload both audio and cover art', variant: 'destructive' });
      return;
    }

    setUploading(true);
    try {
      toast({ title: 'Uploading files...', description: 'Please wait' });
      
      const audioUrl = await uploadFile(formData.audioFile, 'podcast-audio');
      const coverUrl = await uploadFile(formData.coverFile, 'podcast-covers');
      
      const duration = await getAudioDuration(formData.audioFile);

      const { data: userData } = await supabase.auth.getUser();
      
      const { error } = await supabase.from('podcasts').insert({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        audio_url: audioUrl,
        cover_art: coverUrl,
        duration,
        user_id: userData.user?.id,
      });

      if (error) throw error;

      toast({ title: 'Success!', description: 'Audio uploaded successfully' });

      setFormData({ title: '', description: '', category: 'Drug Development', audioFile: null, coverFile: null });

      fetchPodcasts();
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({ 
        title: 'Upload Failed', 
        description: error.message || 'Failed to upload audio. Check console for details.', 

        variant: 'destructive' 
      });
    }
    setUploading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('podcasts').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Audio deleted' });

      fetchPodcasts();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    window.location.reload();
  };


  return (
    <AdminAuthCheck>

      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">Audio Admin Panel</h1>
            <div className="flex gap-3">
              <Link to="/">
                <Button variant="outline"><Home className="w-4 h-4 mr-2" /> Home</Button>
              </Link>
              <Button variant="outline" onClick={handleLogout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
            </div>
          </div>

        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Plus className="w-6 h-6" /> Upload New Audio
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
            </div>
            <div>
              <Label>Category</Label>
              <Select value={formData.category} onValueChange={(v) => setFormData({...formData, category: v})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.filter(c => c !== 'All').map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Audio File (MP3, WAV, etc.)</Label>
              <Input type="file" accept="audio/*" onChange={(e) => setFormData({...formData, audioFile: e.target.files?.[0] || null})} required />
            </div>
            <div>
              <Label>Cover Art (JPG, PNG)</Label>
              <Input type="file" accept="image/*" onChange={(e) => setFormData({...formData, coverFile: e.target.files?.[0] || null})} required />
            </div>
            <Button type="submit" disabled={uploading} className="w-full">
              {uploading ? <><Loader2 className="animate-spin mr-2 w-4 h-4" /> Uploading...</> : <><Upload className="mr-2 w-4 h-4" /> Upload Audio</>}
            </Button>
          </form>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-4">Your Audio Files</h2>
          {loading ? <Loader2 className="animate-spin mx-auto" /> : (
            <div className="space-y-4">
              {podcasts.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No audio files yet. Upload your first one above!</p>
              ) : (
                podcasts.map(podcast => (
                  <div key={podcast.id} className="flex items-center gap-4 p-4 border rounded-lg bg-white">
                    <img src={podcast.cover_art} alt={podcast.title} className="w-20 h-20 rounded object-cover" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{podcast.title}</h3>
                      <p className="text-sm text-gray-600">{podcast.category} • {Math.floor(podcast.duration / 60)}m</p>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(podcast.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          )}
        </Card>
        </div>
      </div>

    </AdminAuthCheck>

  );
}

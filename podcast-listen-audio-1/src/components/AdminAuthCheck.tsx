import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Lock } from 'lucide-react';

interface AdminAuthCheckProps {
  children: React.ReactNode;
}

const ADMIN_CREDENTIALS = {
  admin1: '$1MusicaPlay',
  admin2: '$1MusicaPlay',
};

export default function AdminAuthCheck({ children }: AdminAuthCheckProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth) {
      const { user, timestamp } = JSON.parse(adminAuth);
      const hoursSinceLogin = (Date.now() - timestamp) / (1000 * 60 * 60);
      if (hoursSinceLogin < 24 && (user === 'admin1' || user === 'admin2')) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('adminAuth');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (ADMIN_CREDENTIALS[username as keyof typeof ADMIN_CREDENTIALS] === password) {
      localStorage.setItem('adminAuth', JSON.stringify({ user: username, timestamp: Date.now() }));
      setIsAuthenticated(true);
      toast({ title: 'Success', description: `Welcome ${username}!` });
    } else {
      toast({ title: 'Error', description: 'Invalid credentials', variant: 'destructive' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 p-4">
        <Card className="w-full max-w-md p-8">
          <div className="flex justify-center mb-6">
            <Lock className="w-16 h-16 text-purple-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-center">Admin Login</h1>
          <p className="text-gray-600 text-center mb-6">Only administrators can access this panel</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label>Username</Label>
              <Input 
                type="text" 
                placeholder="admin1 or admin2"
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required 
              />
            </div>
            <div>
              <Label>Password</Label>
              <Input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <Button type="submit" className="w-full">
              Login as Administrator
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}

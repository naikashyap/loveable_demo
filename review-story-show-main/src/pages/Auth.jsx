// Auth.jsx (Keeping Supabase Logic)

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../integrations/supabase/client'; // Adjusted path
import { Button } from '../components/ui/button'; // Adjusted path
import { Input } from '../components/ui/input'; // Adjusted path
import { Label } from '../components/ui/label'; // Adjusted path
import { useToast } from '../hooks/use-toast'; // Adjusted path

// REMOVED: import { User, Session } from '@supabase/supabase-js';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  // Removed explicit type annotations for state
  const [user, setUser] = useState(null); 
  const [session, setSession] = useState(null); 
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Removed type annotation for data destructuring
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        // Uses standard JS nullish coalescing (??)
        setUser(session?.user ?? null); 
        
        if (session?.user) {
          navigate('/product');
        }
      }
    );

    // Removed type annotation for data destructuring
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        navigate('/product');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Removed type annotation for event
  const handleAuth = async (e) => { 
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // Supabase sign-in logic (kept)
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        toast({
          title: 'Success!',
          description: 'You have been logged in.',
        });
      } else {
        // Supabase sign-up logic (kept)
        const redirectUrl = `${window.location.origin}/product`;
        
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirectUrl,
            data: {
              username: username,
            },
          },
        });

        if (error) throw error;

        toast({
          title: 'Success!',
          description: 'Your account has been created. You can now log in.',
        });
      }
    } catch (error) { // Removed type annotation ': any'
      toast({
        title: 'Error',
        description: error.message || 'An error occurred',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  // ... (JSX render section is identical)
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">LuxeFragrance</h1>
          <p className="text-muted-foreground">
            {isLogin ? 'Welcome back!' : 'Create your account'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6 bg-card p-8 rounded-2xl border border-border">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required={!isLogin}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Loading...' : isLogin ? 'Log In' : 'Sign Up'}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;
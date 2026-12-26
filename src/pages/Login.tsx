import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { trackLandingEvent } from '@/lib/analytics';
import { toast } from 'sonner';
import { validateEmail } from '@/lib/validation';
import { ArrowLeft } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, signIn, signInWithMagicLink } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const verified = params.get('verified');
    if (verified === '1') {
      toast.success('Email verified! You can sign in.');
    } else if (verified === '0') {
      toast.error('Verification link is invalid or expired.');
    }
    if (verified !== null) {
      params.delete('verified');
      const nextQuery = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}`);
    }
  }, []);

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    trackLandingEvent('landing_form_submit', {
      form_name: 'login_password',
      step: 'submitted',
    });
    
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      toast.error(emailValidation.error);
      return;
    }

    setLoading(true);
    try {
      const { error } = await signIn(email, password);
      if (error) throw error;
      toast.success('Signed in successfully!');
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();

    trackLandingEvent('landing_form_submit', {
      form_name: 'login_magic_link',
      step: 'submitted',
    });
    
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      toast.error(emailValidation.error);
      return;
    }

    setLoading(true);
    try {
      const { error } = await signInWithMagicLink(email);
      if (error) throw error;
      toast.success('Magic link sent! Check your email to sign in.');
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12 relative z-10">
        <div className="w-full max-w-sm sm:max-w-md mx-auto animate-fade-in">
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>

          <Card className="shadow-2xl border-border/50 backdrop-blur-sm bg-card/95">
            <CardHeader className="space-y-3 pb-2 pt-6 sm:pt-8 px-6 sm:px-8">
              <Logo iconSize="lg" className="justify-center" />
              <CardDescription className="text-center text-sm sm:text-base">
                Sign in to your account
              </CardDescription>
            </CardHeader>
            <CardContent className="px-6 sm:px-8 pb-6 sm:pb-8">
              <Tabs defaultValue="password" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4 bg-muted/50">
                  <TabsTrigger value="password" className="text-xs sm:text-sm data-[state=active]:bg-background">
                    Email & Password
                  </TabsTrigger>
                  <TabsTrigger value="magic" className="text-xs sm:text-sm data-[state=active]:bg-background">
                    Magic Link
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="password" className="animate-fade-in mt-4">
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email-password">Email</Label>
                      <Input
                        id="email-password"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-10 sm:h-11 transition-all focus:ring-2 focus:ring-primary/20 bg-background/50"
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
                        className="h-10 sm:h-11 transition-all focus:ring-2 focus:ring-primary/20 bg-background/50"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-10 sm:h-11 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                      disabled={loading}
                    >
                      {loading ? 'Signing in...' : 'Sign In'}
                    </Button>

                    <div className="space-y-2 text-center pt-1">
                      <Link
                        to="/signup"
                        className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        Don't have an account? Sign up
                      </Link>
                      <Link
                        to="/reset-password"
                        className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        Forgot password?
                      </Link>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent value="magic" className="animate-fade-in mt-4">
                  <form onSubmit={handleMagicLink} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email-magic">Email</Label>
                      <Input
                        id="email-magic"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-10 sm:h-11 transition-all focus:ring-2 focus:ring-primary/20 bg-background/50"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-10 sm:h-11 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                      disabled={loading}
                    >
                      {loading ? 'Sending...' : 'Send Magic Link'}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      We'll send you a magic link to sign in without a password
                    </p>

                    <div className="text-center">
                      <Link
                        to="/signup"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        Don't have an account? Sign up
                      </Link>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground mt-4">
            🗄️ Your data is stored by the hosting provider you configure
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;

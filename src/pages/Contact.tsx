import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SITE_CONFIG, type SocialLinkConfig } from '@/lib/siteConfig';
import { ArrowLeft, Mail, Globe, Instagram, Facebook, Youtube, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ICON_MAP: Record<SocialLinkConfig['id'], typeof Mail> = {
  email: Mail,
  website: Globe,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  github: Github,
};

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="container mx-auto px-4 py-8 flex-1">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="max-w-4xl mx-auto space-y-8">
          <Logo iconSize="lg" className="justify-center" />
          
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">Contact Us</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions, feedback, or need support? We'd love to hear from you. Reach out through any of the channels below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SITE_CONFIG.socialLinks.map((method) => {
              const Icon = ICON_MAP[method.id];
              return (
                <Card key={method.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{method.label}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                    <a
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm font-medium"
                    >
                      {method.linkText}
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;

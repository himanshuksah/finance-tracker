import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const About = () => {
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

        <div className="max-w-3xl mx-auto space-y-8">
          <Logo iconSize="lg" className="justify-center" />
          
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <h1 className="text-3xl font-bold text-center mb-8">About {SITE_CONFIG.appName}</h1>
            
            <p className="text-muted-foreground text-lg">
              {SITE_CONFIG.appName} is a comprehensive personal finance management application designed to help you take control of your financial life. Built with modern technologies and a focus on user experience, our platform makes tracking your income, expenses, and budgets simple and intuitive.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              We believe everyone deserves access to powerful financial tools. Our mission is to provide a free, easy-to-use platform that helps individuals and families make informed financial decisions and achieve their financial goals.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Key Features</h2>
            <ul className="text-muted-foreground space-y-2">
              <li>📊 Track income and expenses with detailed categories</li>
              <li>💰 Set and monitor budgets for different spending categories</li>
              <li>📈 Visual analytics and spending insights</li>
              <li>🔄 Record recurring transactions for planning</li>
              <li>🌙 Dark and light mode support</li>
              <li>🗄️ Self-hosted storage using your configured MySQL database</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">About the Developer</h2>
            <p className="text-muted-foreground">
              {SITE_CONFIG.appName} is maintained by{' '}
              {SITE_CONFIG.ownerUrl ? (
                <a
                  href={SITE_CONFIG.ownerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {SITE_CONFIG.ownerName}
                </a>
              ) : (
                <span>{SITE_CONFIG.ownerName}</span>
              )}
              , dedicated to creating useful tools and applications that make a difference in people's lives.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;

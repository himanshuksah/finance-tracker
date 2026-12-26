import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CookiePolicy = () => {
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
            <h1 className="text-3xl font-bold text-center mb-8">Cookie Policy</h1>
            <p className="text-sm text-muted-foreground text-center mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-xl font-semibold mt-6 mb-3">1. What Are Cookies</h2>
            <p className="text-muted-foreground">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the website owners.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">2. How We Use Cookies</h2>
            <p className="text-muted-foreground">
              This version of {SITE_CONFIG.appName} does not set first-party HTTP cookies by default. It uses browser local storage for sign-in state and the theme preference:
            </p>
            <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-2">
              <li>Sign-in token and basic account display information</li>
              <li>Light or dark theme preference</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-3">3. Analytics and third-party services</h2>
            
            <p className="text-muted-foreground">
              No analytics or advertising service is loaded by this project by default. If the website operator adds one, that service may use its own storage or cookies; the operator should update this policy and provide any consent required for their location and use case.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">4. Managing browser storage</h2>
            <p className="text-muted-foreground">
              Use your browser's site-data controls to clear this app's local storage. Clearing it signs you out and removes the saved theme preference. The operator must disclose any additional storage added to their deployment.
            </p>
            <h2 className="text-xl font-semibold mt-6 mb-3">5. Updates to this policy</h2>
            <p className="text-muted-foreground">
              We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">6. Contact the operator</h2>
            <p className="text-muted-foreground">
              If you have any questions about our use of cookies, please contact us at{' '}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-primary hover:underline">
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicy;

import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Disclaimer = () => {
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
            <h1 className="text-3xl font-bold text-center mb-8">Disclaimer</h1>
            <p className="text-sm text-muted-foreground text-center mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-xl font-semibold mt-6 mb-3">1. General Information</h2>
            <p className="text-muted-foreground">
              The information provided by {SITE_CONFIG.appName} ("we," "us," or "our") on this application is for general informational purposes only. All information on the application is provided in good faith; however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the application.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">2. Not Financial Advice</h2>
            <p className="text-muted-foreground">
              The application is not intended to provide financial, investment, tax, legal, or accounting advice. Nothing contained in this application constitutes a solicitation, recommendation, endorsement, or offer by {SITE_CONFIG.appName}. You should consult with a qualified professional for specific advice tailored to your situation.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">3. External Links Disclaimer</h2>
            <p className="text-muted-foreground">
              The application may contain links to external websites that are not provided or maintained by or in any way affiliated with {SITE_CONFIG.appName}. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">4. Errors and Omissions Disclaimer</h2>
            <p className="text-muted-foreground">
              While we have made every attempt to ensure that the information contained in this application has been obtained from reliable sources, {SITE_CONFIG.appName} is not responsible for any errors or omissions or for the results obtained from the use of this information.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">5. Fair Use Disclaimer</h2>
            <p className="text-muted-foreground">
              This application may contain copyrighted material the use of which has not always been specifically authorized by the copyright owner. We are making such material available for criticism, comment, news reporting, teaching, scholarship, or research. We believe this constitutes a "fair use" of any such copyrighted material.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">6. Views Expressed Disclaimer</h2>
            <p className="text-muted-foreground">
              Any views or opinions represented in this application belong solely to the content creators and do not represent those of people, institutions, or organizations that {SITE_CONFIG.appName} or creators may or may not be associated with in a professional or personal capacity.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">7. No Responsibility Disclaimer</h2>
            <p className="text-muted-foreground">
              The information on the application is provided with the understanding that {SITE_CONFIG.appName} is not herein engaged in rendering legal, accounting, tax, or other professional advice and services. As such, it should not be used as a substitute for consultation with professional accounting, tax, legal, or other competent advisers.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">8. "Use at Your Own Risk" Disclaimer</h2>
            <p className="text-muted-foreground">
              All information in this application is provided "as is," with no guarantee of completeness, accuracy, timeliness, or of the results obtained from the use of this information, and without warranty of any kind, express or implied.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">9. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have any questions about this Disclaimer, please contact us at{' '}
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

export default Disclaimer;

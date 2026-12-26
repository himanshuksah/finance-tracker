import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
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
            <h1 className="text-3xl font-bold text-center mb-8">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground text-center mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-xl font-semibold mt-6 mb-3">1. Information We Collect</h2>
            <p className="text-muted-foreground">
              When you use a deployment of {SITE_CONFIG.appName}, the account details and finance records you enter are stored in the MySQL database configured by that deployment's operator. {SITE_CONFIG.ownerName} does not receive those records through this application's source code.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">2. How We Use Your Information</h2>
            <p className="text-muted-foreground">
              The deployed app uses account information to sign you in and associate your transactions, budgets, recurring records, and preferences with your account. Email delivery is handled by the host configured by the operator.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">3. Data Security</h2>
            <p className="text-muted-foreground">
              Passwords are stored as password hashes, and the API uses signed, revocable sessions. HTTPS and encryption at rest depend on the hosting and database settings selected by the operator; this project does not certify a particular security standard.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">4. Data Sharing</h2>
            <p className="text-muted-foreground">
              The app does not send transaction or budget records to an analytics provider by default. An operator may add hosting, analytics, email, or other services; that operator must describe those services in the policy for their deployment.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">5. Data Retention</h2>
            <p className="text-muted-foreground">
              Records remain in the operator's MySQL database and backups until the operator removes them under their retention policy. This version does not provide an in-app account deletion or data export function.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">6. Your Rights</h2>
            <p className="text-muted-foreground">
              Contact the operator of the website where you created your account to ask about access, correction, or deletion. The operator is responsible for handling requests and backups for that deployment.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">7. Cookies</h2>
            <p className="text-muted-foreground">
              The app stores the sign-in token, basic account display information, and theme preference in your browser's local storage; it does not set an HTTP cookie for these functions. Clearing browser storage signs you out and resets the saved theme.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">8. Changes to This Policy</h2>
            <p className="text-muted-foreground">
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">9. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have questions about this privacy policy, please contact us at{' '}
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

export default PrivacyPolicy;

import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TermsAndConditions = () => {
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
            <h1 className="text-3xl font-bold text-center mb-8">Terms and Conditions</h1>
            <p className="text-sm text-muted-foreground text-center mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-xl font-semibold mt-6 mb-3">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using {SITE_CONFIG.appName}, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our service.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">2. Description of Service</h2>
            <p className="text-muted-foreground">
              {SITE_CONFIG.appName} is a personal finance management application that allows users to track income, expenses, set budgets, and manage recurring transactions. The service is provided "as is" and we reserve the right to modify or discontinue the service at any time.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">3. User Accounts</h2>
            <p className="text-muted-foreground">
              You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">4. User Data</h2>
            <p className="text-muted-foreground">
              You retain ownership of all data you enter into {SITE_CONFIG.appName}. We do not sell or share your personal financial data with third parties. Your data is stored securely in the deployment's configured database.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">5. Acceptable Use</h2>
            <p className="text-muted-foreground">
              You agree not to use the service for any unlawful purpose or in any way that could damage, disable, or impair the service. You may not attempt to gain unauthorized access to any part of the service.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">6. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              {SITE_CONFIG.appName} and its developers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service. We do not provide financial advice; all financial decisions are your own responsibility.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">7. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the modified terms.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">8. Contact</h2>
            <p className="text-muted-foreground">
              For questions about these terms, please contact us at{' '}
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

export default TermsAndConditions;

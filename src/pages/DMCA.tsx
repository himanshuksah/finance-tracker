import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DMCA = () => {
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
            <h1 className="text-3xl font-bold text-center mb-8">DMCA Policy</h1>
            <p className="text-sm text-muted-foreground text-center mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-xl font-semibold mt-6 mb-3">1. Digital Millennium Copyright Act Notice</h2>
            <p className="text-muted-foreground">
              {SITE_CONFIG.appName} respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 ("DMCA"), we will respond expeditiously to claims of copyright infringement committed using our application.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">2. DMCA Takedown Notice</h2>
            <p className="text-muted-foreground">
              If you are a copyright owner, or authorized on behalf of one, and you believe that the copyrighted work has been copied in a way that constitutes copyright infringement, please submit your claim via email to our designated agent with the following information:
            </p>
            <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-2">
              <li>A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
              <li>Identification of the copyrighted work claimed to have been infringed.</li>
              <li>Identification of the material that is claimed to be infringing and where it is located on the application.</li>
              <li>Information reasonably sufficient to permit us to contact you, such as your address, telephone number, and email address.</li>
              <li>A statement that you have a good faith belief that use of the material is not authorized by the copyright owner, its agent, or the law.</li>
              <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-3">3. Counter-Notification</h2>
            <p className="text-muted-foreground">
              If you believe that your content was removed or disabled by mistake or misidentification, you may submit a counter-notification containing the following information:
            </p>
            <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-2">
              <li>Your physical or electronic signature.</li>
              <li>Identification of the material that has been removed or to which access has been disabled.</li>
              <li>A statement under penalty of perjury that you have a good faith belief that the material was removed or disabled as a result of mistake or misidentification.</li>
              <li>Your name, address, and telephone number, and a statement that you consent to the jurisdiction of the courts in your area.</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-3">4. Repeat Infringers</h2>
            <p className="text-muted-foreground">
              {SITE_CONFIG.appName} will, in appropriate circumstances, terminate the accounts of users who are repeat infringers. We maintain a policy that provides for the termination of accounts of users who are repeat infringers of copyright.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">5. Good Faith</h2>
            <p className="text-muted-foreground">
              Please note that under Section 512(f) of the DMCA, any person who knowingly materially misrepresents that material or activity is infringing may be subject to liability. Therefore, please ensure that your claims are accurate before submitting a DMCA notice.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">6. Designated Agent</h2>
            <p className="text-muted-foreground">
              Our designated agent for receiving DMCA takedown notices is:
            </p>
            <div className="bg-muted/30 p-4 rounded-lg mt-2">
              <p className="text-muted-foreground">
                <strong>{SITE_CONFIG.ownerName}</strong><br />
                Email: <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-primary hover:underline">{SITE_CONFIG.supportEmail}</a><br />
                {SITE_CONFIG.ownerUrl && (
                  <>Website: <a href={SITE_CONFIG.ownerUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{SITE_CONFIG.ownerUrl}</a></>
                )}
              </p>
            </div>

            <h2 className="text-xl font-semibold mt-6 mb-3">7. Modifications</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify, alter, or update this DMCA Policy at any time. Any modifications will be effective immediately upon posting the updated policy on this page.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">8. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have any questions about this DMCA Policy, please contact us at{' '}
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

export default DMCA;

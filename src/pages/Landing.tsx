import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { trackLandingEvent } from '@/lib/analytics';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  PieChart, 
  Wallet, 
  Target,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Clock3,
  Gauge,
  BadgeCheck,
  Users,
  Star,
  Quote,
  Handshake
} from 'lucide-react';

const Landing = () => {
  const trackedSections = useRef<Set<string>>(new Set());

  useEffect(() => {
    trackLandingEvent('landing_page_view', { source: 'landing' });

    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-landing-section]'));
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const sectionName = entry.target.getAttribute('data-landing-section');
          if (!sectionName || trackedSections.current.has(sectionName)) {
            return;
          }

          trackedSections.current.add(sectionName);
          trackLandingEvent('landing_section_scroll', {
            section: sectionName,
            viewport_ratio: Number(entry.intersectionRatio.toFixed(2)),
          });
        });
      },
      {
        threshold: [0.45],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleCtaClick = (location: string, ctaType: 'signup' | 'login') => {
    trackLandingEvent('landing_cta_click', {
      location,
      cta_type: ctaType,
    });
  };

  const handleFormSubmitCapture = () => {
    trackLandingEvent('landing_form_submit', {
      location: 'landing',
    });
  };

  const features = [
    {
      icon: Wallet,
      title: 'Track Expenses',
      description: 'Add transactions and organize spending by category'
    },
    {
      icon: TrendingUp,
      title: 'Income Management',
      description: 'Keep track of all income sources in one place'
    },
    {
      icon: Target,
      title: 'Budget Goals',
      description: 'Set category budgets and review spending against them'
    },
    {
      icon: PieChart,
      title: 'Visual Analytics',
      description: 'Beautiful charts and reports to understand your finances'
    },
    {
      icon: Shield,
      title: 'Your Hosting, Your Data',
      description: 'Deploy the PHP API and MySQL database on hosting you choose'
    },
    {
      icon: Zap,
      title: 'Access Across Devices',
      description: 'Use the web app on supported desktop and mobile browsers'
    }
  ];

  const benefits = [
    'Self-host the app with your own PHP and MySQL setup',
    'Simple and intuitive interface',
    'Works on all devices',
    'Your data stays in the database you configure',
    'Self-host the code with PHP and MySQL'
  ];

  const userBenefits = [
    {
      icon: TrendingUp,
      title: 'Save More Every Month',
      description: 'Spot overspending patterns quickly and shift money toward your savings goals.',
      result: 'Review income and spending by category'
    },
    {
      icon: PieChart,
      title: 'Make Better Decisions Faster',
      description: 'Use instant visual breakdowns to understand where your money is going.',
      result: 'See income and expenses in dashboard summaries'
    },
    {
      icon: Users,
      title: 'Stay Consistent With Habits',
      description: 'Simple daily tracking helps you stick to budgets and avoid end-of-month surprises.',
      result: 'Record recurring transactions for planning'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Freelance Designer',
      quote:
        'I finally know exactly where my money goes each week. The dashboard is clean, and the budget alerts keep me accountable.',
      rating: 5
    },
    {
      name: 'Arjun Mehta',
      role: 'Small Business Owner',
      quote:
        'This replaced my spreadsheets completely. I can track personal and business spending patterns without any confusion.',
      rating: 5
    },
    {
      name: 'Neha Verma',
      role: 'Operations Manager',
      quote:
        'The reports are practical and easy to read on mobile. It helped me build a monthly savings plan I can actually maintain.',
      rating: 5
    },
    {
      name: 'Rohan Gupta',
      role: 'Software Engineer',
      quote:
        'I now review weekly spending in under ten minutes. The visual categories make decisions much faster.',
      rating: 5
    },
    {
      name: 'Ananya Rao',
      role: 'Marketing Consultant',
      quote:
        'Budget planning became less stressful. I can forecast my month with confidence and avoid last-minute surprises.',
      rating: 5
    },
    {
      name: 'Kunal Bhatia',
      role: 'Startup Founder',
      quote:
        'Clean interface, practical insights, and reliable sync. It keeps my personal finances disciplined every day.',
      rating: 5
    },
    {
      name: 'Sana Iqbal',
      role: 'HR Manager',
      quote:
        'The savings-rate view is my favorite. It helped me turn inconsistent tracking into a clear monthly routine.',
      rating: 4
    },
    {
      name: 'Vikram Sethi',
      role: 'Sales Lead',
      quote:
        'I used to miss subscriptions and duplicate spends. Now everything is visible, organized, and easier to control.',
      rating: 5
    },
    {
      name: 'Ishita Nair',
      role: 'Doctor',
      quote:
        'Even on a busy schedule, logging expenses takes seconds. Mobile performance is smooth and very reliable.',
      rating: 5
    },
    {
      name: 'Manav Joshi',
      role: 'Chartered Accountant',
      quote:
        'The category-level clarity is excellent. It gives me a trustworthy snapshot of cash flow at any moment.',
      rating: 5
    },
    {
      name: 'Pooja Kulkarni',
      role: 'Content Strategist',
      quote:
        'I like how straightforward the app feels. No clutter, just useful financial visibility and realistic progress.',
      rating: 4
    },
    {
      name: 'Rahul Taneja',
      role: 'Business Analyst',
      quote:
        'It helped me align spending with goals. My monthly reviews are now structured and much more actionable.',
      rating: 5
    },
    {
      name: 'Sneha Patil',
      role: 'Teacher',
      quote:
        'Great for everyday families. I can track school, home, and lifestyle expenses without feeling overwhelmed.',
      rating: 5
    },
    {
      name: 'Aditya Malhotra',
      role: 'Product Manager',
      quote:
        'The dashboard balance of detail and simplicity is perfect. I can act quickly without digging through numbers.',
      rating: 5
    },
    {
      name: 'Meera Kapoor',
      role: 'Interior Architect',
      quote:
        'Finally an app that feels professional and calm. My budgeting habits improved within the first month.',
      rating: 5
    },
    {
      name: 'Devansh Chawla',
      role: 'E-commerce Manager',
      quote:
        'I use it daily for personal planning. The trend insights helped me cut impulse spending significantly.',
      rating: 4
    },
    {
      name: 'Ritika Bansal',
      role: 'Lawyer',
      quote:
        'The app gives dependable numbers and a clean structure. It is now my single source for monthly planning.',
      rating: 5
    },
    {
      name: 'Yash Arora',
      role: 'Data Scientist',
      quote:
        'The analytics are concise and useful. I can spot changes quickly and adjust budgets before they drift.',
      rating: 5
    },
    {
      name: 'Kavya Menon',
      role: 'UX Researcher',
      quote:
        'Super approachable for non-finance users. The language, visuals, and actions are clear and confidence-building.',
      rating: 5
    },
    {
      name: 'Nitin Agarwal',
      role: 'Operations Consultant',
      quote:
        'I onboarded in minutes and started tracking right away. It is practical, fast, and genuinely useful.',
      rating: 4
    },
    {
      name: 'Tanvi Deshpande',
      role: 'Pharmacist',
      quote:
        'My monthly goals finally feel realistic. The reminder-style structure keeps me consistent without extra effort.',
      rating: 5
    },
    {
      name: 'Aman Khanna',
      role: 'Mechanical Engineer',
      quote:
        'Excellent app for building discipline. I can compare planned vs actual spending and improve every cycle.',
      rating: 5
    }
  ];

  const highlights = [
    {
      icon: Gauge,
      title: 'Clear Financial Snapshot',
      description: 'Know your balance, spending trends, and budget status at a glance.'
    },
    {
      icon: Clock3,
      title: 'Fast Daily Logging',
      description: 'Add transactions in seconds with smart defaults and quick categories.'
    },
    {
      icon: BadgeCheck,
      title: 'Self-Hosted Data',
      description: 'Financial records stay in the MySQL database configured for your installation.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo iconSize="sm" />
            <nav className="hidden sm:flex items-center gap-4">
              <Link to="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Login
              </Link>
              <Link to="/signup" onClick={() => handleCtaClick('header_desktop', 'signup')}>
                <Button size="sm" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                  Get Started
                </Button>
              </Link>
            </nav>
            <Link to="/signup" className="sm:hidden" onClick={() => handleCtaClick('header_mobile', 'signup')}>
              <Button size="sm" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                Access Now
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1" onSubmitCapture={handleFormSubmitCapture}>
        {/* Hero Section */}
        <section data-landing-section="hero" className="py-12 sm:py-20 lg:py-24 border-b border-border/40 bg-gradient-to-b from-background via-background to-muted/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-md border border-border/60 bg-muted/40 px-3 py-1.5 text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-5">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  Built for smarter personal money management
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight mb-4 sm:mb-6">
                  Take Control of Your
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Finances</span>
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-xl mb-6 sm:mb-8">
                  Plan budgets, track spending, and grow savings with one focused dashboard designed for everyday clarity.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link to="/signup" onClick={() => handleCtaClick('hero_primary', 'signup')}>
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 text-base sm:text-lg px-6 sm:px-8">
                      Access Now
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                  </Link>
                  <Link to="/login" onClick={() => handleCtaClick('hero_secondary', 'login')}>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8">
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:gap-5">
                {highlights.map((item, index) => (
                  <Card key={index} className="border-border/60 bg-card/80 shadow-sm">
                    <CardContent className="p-5 sm:p-6 flex items-start gap-4">
                      <div className="h-11 w-11 flex-shrink-0 rounded-md bg-gradient-to-r from-primary/15 to-accent/15 flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-base sm:text-lg font-semibold text-foreground mb-1.5">{item.title}</h2>
                        <p className="text-sm sm:text-base text-muted-foreground">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section data-landing-section="social-proof" className="py-8 sm:py-10 border-b border-border/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="rounded-md border border-border/50 bg-card/60 p-4 text-center">
                <p className="text-xl sm:text-2xl font-bold text-foreground">Transactions</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Track income and spending</p>
              </div>
              <div className="rounded-md border border-border/50 bg-card/60 p-4 text-center">
                <p className="text-xl sm:text-2xl font-bold text-foreground">Budgets</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Plan by category</p>
              </div>
              <div className="rounded-md border border-border/50 bg-card/60 p-4 text-center">
                <p className="text-xl sm:text-2xl font-bold text-foreground">Self-hosted</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Choose your hosting</p>
              </div>
              <div className="rounded-md border border-border/50 bg-card/60 p-4 text-center">
                <p className="text-xl sm:text-2xl font-bold text-foreground">Mobile-ready</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Installable web app</p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 rounded-md border border-border/50 bg-muted/30 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 text-foreground font-medium text-sm sm:text-base">
                  <Handshake className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Designed for professionals, families, and first-time budget planners
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-accent" />
                  Your host · Your database · Your choice
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* User Benefits Section */}
        <section data-landing-section="user-benefits" className="py-12 sm:py-16 lg:py-20 border-b border-border/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Benefits You Can Feel in Real Life
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                More clarity, less stress, and stronger money habits with a workflow designed for consistent progress.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {userBenefits.map((benefit, index) => (
                <Card key={index} className="border-border/50 bg-card/70 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-5 sm:p-6">
                    <div className="w-11 h-11 rounded-md bg-gradient-to-r from-primary/10 to-accent/10 flex items-center justify-center mb-4">
                      <benefit.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground mb-4">{benefit.description}</p>
                    <div className="rounded-md border border-border/60 bg-muted/30 px-3 py-2 text-xs sm:text-sm text-foreground font-medium">
                      {benefit.result}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section data-landing-section="features" className="py-12 sm:py-16 lg:py-20 bg-muted/30 border-b border-border/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Everything You Need in One Place
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
                Consistent tools that make day-to-day finance decisions easier and faster.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-border/50 bg-card/70 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-4 sm:p-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gradient-to-r from-primary/10 to-accent/10 flex items-center justify-center mb-3 sm:mb-4">
                      <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section (opt-in via SITE_CONFIG.showSampleTestimonials) */}
        {SITE_CONFIG.showSampleTestimonials && (
          <section data-landing-section="testimonials" className="py-12 sm:py-16 lg:py-20 bg-muted/20 border-b border-border/40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                  What Users Say
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                  Illustrative sample copy, not verified customer reviews. Replace it with real feedback before launch.
                </p>
              </div>

              <div className="relative overflow-hidden group">
                <div className="testimonial-marquee">
                  {[...testimonials, ...testimonials].map((testimonial, index) => (
                    <Card
                      key={`${testimonial.name}-${index}`}
                      className="w-[280px] sm:w-[320px] md:w-[360px] border-border/50 bg-card/80 shrink-0"
                    >
                      <CardContent className="p-5 sm:p-6 flex flex-col h-full">
                        <div className="flex items-center justify-between mb-4">
                          <Quote className="h-5 w-5 text-primary" />
                          <div className="flex items-center gap-1" aria-label={`${testimonial.rating} star rating`}>
                            {Array.from({ length: testimonial.rating }).map((_, ratingIndex) => (
                              <Star key={ratingIndex} className="h-4 w-4 text-accent fill-accent" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed flex-1">
                          {testimonial.quote}
                        </p>
                        <div className="pt-5 mt-5 border-t border-border/50">
                          <p className="text-sm sm:text-base font-semibold text-foreground">{testimonial.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Benefits Section */}
        <section data-landing-section="benefits" className="py-12 sm:py-16 lg:py-20 border-b border-border/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 sm:mb-6">
                  Why Finance Tracker Works
                </h2>
                <ul className="space-y-3 sm:space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-sm sm:text-base text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="rounded-md border border-border/60 bg-gradient-to-br from-card to-muted/30 p-6 sm:p-8">
                  <div className="grid grid-cols-2 gap-4 sm:gap-5">
                    <div className="rounded-md border border-border/50 bg-background/80 p-4">
                      <p className="text-xs text-muted-foreground mb-1">Monthly Income</p>
                      <p className="text-lg sm:text-xl font-semibold text-foreground">₹95,000</p>
                    </div>
                    <div className="rounded-md border border-border/50 bg-background/80 p-4">
                      <p className="text-xs text-muted-foreground mb-1">Monthly Expense</p>
                      <p className="text-lg sm:text-xl font-semibold text-foreground">₹62,400</p>
                    </div>
                    <div className="rounded-md border border-border/50 bg-background/80 p-4">
                      <p className="text-xs text-muted-foreground mb-1">Savings Rate</p>
                      <p className="text-lg sm:text-xl font-semibold text-primary">34%</p>
                    </div>
                    <div className="rounded-md border border-border/50 bg-background/80 p-4">
                      <p className="text-xs text-muted-foreground mb-1">Budget Health</p>
                      <p className="text-lg sm:text-xl font-semibold text-accent">On Track</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section data-landing-section="cta" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
              Ready to Build Better Financial Habits?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto">
              Start in minutes and keep every rupee, dollar, and goal under one trusted system.
            </p>
            <Link to="/signup" onClick={() => handleCtaClick('bottom_cta', 'signup')}>
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 text-base sm:text-lg px-6 sm:px-8">
                Access Now - It's Free
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Landing;

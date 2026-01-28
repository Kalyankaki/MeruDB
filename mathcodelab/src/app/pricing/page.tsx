import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  CheckCircle2,
  ArrowRight,
  Zap,
  Building2,
  Users,
  Shield,
  Brain,
  Cloud,
  Clock,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    description: "Perfect for learning and personal projects",
    price: "$0",
    period: "forever",
    highlight: false,
    features: [
      "5 DBA Agent conversations/day",
      "Access to practice problems",
      "Basic leaderboard access",
      "Community forum access",
      "1 PostgreSQL instance",
    ],
    limitations: [
      "Limited query history",
      "Basic recommendations",
    ],
    cta: "Get Started",
    ctaLink: "/auth/signin",
  },
  {
    name: "Pro",
    description: "For professionals and growing teams",
    price: "$29",
    period: "/month",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited DBA Agent conversations",
      "All practice problems & paths",
      "Priority leaderboard placement",
      "Expert badge applications",
      "10 PostgreSQL instances",
      "Advanced performance analytics",
      "Custom alerts & notifications",
      "API access",
      "Email support",
    ],
    limitations: [],
    cta: "Start Pro Trial",
    ctaLink: "/auth/signin?plan=pro",
  },
  {
    name: "Team",
    description: "For teams managing multiple databases",
    price: "$99",
    period: "/month",
    highlight: false,
    features: [
      "Everything in Pro",
      "Unlimited PostgreSQL instances",
      "Team collaboration features",
      "Shared dashboards",
      "Role-based access control",
      "Audit logging",
      "Custom integrations",
      "Slack/Teams notifications",
      "Priority support",
    ],
    limitations: [],
    cta: "Start Team Trial",
    ctaLink: "/auth/signin?plan=team",
  },
  {
    name: "Enterprise",
    description: "For organizations with advanced needs",
    price: "Custom",
    period: "",
    highlight: false,
    badge: "Contact Sales",
    features: [
      "Everything in Team",
      "Custom AI model training",
      "On-premise deployment",
      "SSO/SAML integration",
      "Dedicated success manager",
      "SLA guarantees",
      "Custom compliance (HIPAA, SOC 2)",
      "24/7 phone support",
      "Professional services",
    ],
    limitations: [],
    cta: "Contact Sales",
    ctaLink: "/contact",
  },
];

const faqs = [
  {
    question: "What counts as a PostgreSQL instance?",
    answer: "Any PostgreSQL database you connect to MeruDB for monitoring and management. This includes RDS, Cloud SQL, Azure Database, or self-hosted instances.",
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer: "Yes, you can change your plan at any time. When upgrading, you'll be charged a prorated amount. When downgrading, you'll receive credit for the unused time.",
  },
  {
    question: "Is there a free trial for paid plans?",
    answer: "Yes, all paid plans include a 14-day free trial with full access to features. No credit card required to start.",
  },
  {
    question: "How does the DBA Agent work?",
    answer: "Our AI-powered DBA Agent analyzes your queries, configurations, and performance metrics using proprietary models trained on millions of PostgreSQL scenarios to provide expert recommendations.",
  },
  {
    question: "What security certifications do you have?",
    answer: "MeruDB is SOC 2 Type II certified and GDPR compliant. Enterprise plans include additional compliance options for HIPAA and other regulations.",
  },
  {
    question: "Can I self-host MeruDB?",
    answer: "Enterprise plans include the option for on-premise deployment with full feature parity and dedicated support.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-background to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Simple, Transparent <span className="text-gradient">Pricing</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-4 max-w-2xl mx-auto">
              Start free and scale as you grow. All plans include access to our 
              learning platform and community.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>14-day free trial on paid plans</span>
              <span className="mx-2">•</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>No credit card required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {plans.map((plan, i) => (
              <Card
                key={i}
                className={`relative flex flex-col ${
                  plan.highlight
                    ? "card-enterprise border-2 border-cyan-500/50 scale-[1.02]"
                    : "card-magical"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className={`${
                      plan.highlight 
                        ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white border-0" 
                        : "bg-secondary"
                    }`}>
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="pt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-3 flex-1 mb-6">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limitation, j) => (
                      <li key={j} className="flex items-start gap-2 text-muted-foreground">
                        <span className="h-4 w-4 mt-0.5 shrink-0 text-center">-</span>
                        <span className="text-sm">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.highlight
                        ? "bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500"
                        : ""
                    }`}
                    variant={plan.highlight ? "default" : "outline"}
                    asChild
                  >
                    <Link href={plan.ctaLink}>
                      {plan.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-gradient-to-b from-background to-cyan-950/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Compare <span className="text-gradient">Features</span>
            </h2>
            <p className="text-muted-foreground">
              Detailed breakdown of what&apos;s included in each plan
            </p>
          </div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-4 px-4 font-medium">Feature</th>
                  <th className="text-center py-4 px-4 font-medium">Free</th>
                  <th className="text-center py-4 px-4 font-medium text-cyan-400">Pro</th>
                  <th className="text-center py-4 px-4 font-medium">Team</th>
                  <th className="text-center py-4 px-4 font-medium">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "PostgreSQL Instances", free: "1", pro: "10", team: "Unlimited", enterprise: "Unlimited" },
                  { feature: "DBA Agent Conversations", free: "5/day", pro: "Unlimited", team: "Unlimited", enterprise: "Unlimited" },
                  { feature: "Practice Problems", free: "Basic", pro: "All", team: "All", enterprise: "All + Custom" },
                  { feature: "Performance Analytics", free: "-", pro: "✓", team: "✓", enterprise: "✓" },
                  { feature: "Custom Alerts", free: "-", pro: "✓", team: "✓", enterprise: "✓" },
                  { feature: "Team Features", free: "-", pro: "-", team: "✓", enterprise: "✓" },
                  { feature: "API Access", free: "-", pro: "✓", team: "✓", enterprise: "✓" },
                  { feature: "Custom AI Training", free: "-", pro: "-", team: "-", enterprise: "✓" },
                  { feature: "On-Premise Option", free: "-", pro: "-", team: "-", enterprise: "✓" },
                  { feature: "SSO/SAML", free: "-", pro: "-", team: "-", enterprise: "✓" },
                  { feature: "SLA Guarantee", free: "-", pro: "-", team: "99.9%", enterprise: "99.99%" },
                  { feature: "Support", free: "Community", pro: "Email", team: "Priority", enterprise: "24/7 Phone" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/30 hover:bg-card/30">
                    <td className="py-4 px-4 font-medium">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.free}</td>
                    <td className="py-4 px-4 text-center">{row.pro}</td>
                    <td className="py-4 px-4 text-center">{row.team}</td>
                    <td className="py-4 px-4 text-center">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="card-enterprise max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full" />
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <Building2 className="h-6 w-6 text-cyan-400" />
                    <span className="text-sm text-cyan-400 font-medium">Enterprise</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    Need a Custom Solution?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Our enterprise team can help you build a custom solution that fits 
                    your organization&apos;s specific requirements, including on-premise deployment, 
                    custom AI training, and dedicated support.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {[
                      "Custom AI model training on your data",
                      "On-premise or private cloud deployment",
                      "Advanced compliance (HIPAA, FedRAMP)",
                      "Dedicated success manager",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3">
                    <Button className="bg-gradient-to-r from-cyan-600 to-teal-600" asChild>
                      <Link href="/contact">
                        Contact Sales
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline">Schedule Demo</Button>
                  </div>
                </div>
                <div className="hidden md:flex flex-col gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-card/50 border border-border/50">
                    <Shield className="h-8 w-8 text-cyan-400" />
                    <div>
                      <p className="font-semibold">SOC 2 Certified</p>
                      <p className="text-xs text-muted-foreground">Type II Compliant</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-card/50 border border-border/50">
                    <Clock className="h-8 w-8 text-teal-400" />
                    <div>
                      <p className="font-semibold">99.99% Uptime SLA</p>
                      <p className="text-xs text-muted-foreground">Enterprise guarantee</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-card/50 border border-border/50">
                    <Brain className="h-8 w-8 text-purple-400" />
                    <div>
                      <p className="font-semibold">Custom AI Models</p>
                      <p className="text-xs text-muted-foreground">Trained on your data</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gradient-to-b from-background to-cyan-950/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto grid gap-4">
            {faqs.map((faq, i) => (
              <Card key={i} className="card-magical">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of PostgreSQL professionals using MeruDB 
              to level up their database management.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 glow-cyan"
              asChild
            >
              <Link href="/auth/signin">
                Start Free Today
                <Sparkles className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Database className="h-6 w-6 text-cyan-400" />
              <span className="text-lg font-bold text-gradient">MeruDB</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 MeruDB. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

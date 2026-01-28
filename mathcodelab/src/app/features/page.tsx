import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Brain,
  Cloud,
  Shield,
  Zap,
  LineChart,
  Server,
  GitBranch,
  Users,
  Trophy,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Globe,
  Lock,
  Activity,
  Bell,
  Code2,
  Cpu,
  RefreshCw,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-background to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-teal-600/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
              Enterprise-Grade Platform
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Everything You Need for{" "}
              <span className="text-gradient">PostgreSQL Excellence</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              From control plane management to AI-powered DBAs and gamified learning, 
              MeruDB provides a comprehensive platform for PostgreSQL at any scale.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500"
                asChild
              >
                <Link href="/auth/signin">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Control Plane Features */}
      <section id="control-plane" className="py-20 bg-gradient-to-b from-background to-cyan-950/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-4">
              <Cloud className="h-4 w-4 text-cyan-400" />
              <span className="text-sm text-cyan-300">Control Plane</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Unified PostgreSQL <span className="text-gradient">Management</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A single pane of glass for all your PostgreSQL instances, whether on-premise, 
              in the cloud, or hybrid environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: "Multi-Cloud Support",
                description: "Manage PostgreSQL across AWS RDS, Google Cloud SQL, Azure Database, and any other provider from a single dashboard.",
              },
              {
                icon: Server,
                title: "On-Premise Integration",
                description: "Seamlessly integrate your on-premise PostgreSQL instances with cloud deployments for true hybrid management.",
              },
              {
                icon: Activity,
                title: "Real-Time Monitoring",
                description: "Monitor performance metrics, connection pools, and query statistics in real-time with customizable dashboards.",
              },
              {
                icon: Bell,
                title: "Intelligent Alerts",
                description: "AI-powered alerting that learns your patterns and notifies you before issues become problems.",
              },
              {
                icon: RefreshCw,
                title: "Automated Failover",
                description: "Configure automatic failover with customizable policies to ensure high availability for critical workloads.",
              },
              {
                icon: Lock,
                title: "Security & Compliance",
                description: "Built-in security scanning, audit logging, and compliance reporting for SOC 2, HIPAA, and GDPR.",
              },
            ].map((feature, i) => (
              <Card key={i} className="card-magical hover:scale-[1.02] transition-transform">
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Agentic DBA Features */}
      <section id="agentic-dba" className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 mb-4">
                <Brain className="h-4 w-4 text-teal-400" />
                <span className="text-sm text-teal-300">Agentic DBAs</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                AI-Powered <span className="text-gradient">Database Administration</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Our proprietary AI models are trained on millions of PostgreSQL scenarios, 
                providing enterprise-grade DBA capabilities that work 24/7.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { title: "Query Optimization", desc: "Automatic analysis and optimization recommendations for slow queries" },
                  { title: "Proactive Monitoring", desc: "AI detects anomalies before they become incidents" },
                  { title: "Index Recommendations", desc: "Smart suggestions for indexes based on actual query patterns" },
                  { title: "Security Scanning", desc: "Continuous vulnerability detection and remediation guidance" },
                  { title: "Capacity Planning", desc: "Predictive analytics for resource scaling decisions" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-teal-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button className="bg-gradient-to-r from-teal-600 to-emerald-600" asChild>
                <Link href="/dba-agent">
                  Try DBA Agent Free
                  <Brain className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="lg:w-1/2">
              <Card className="card-enterprise">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Simulated agent interaction */}
                    <div className="p-4 rounded-lg bg-card/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                          <Brain className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-sm font-medium">DBA Agent</span>
                        <Badge className="text-xs" variant="outline">Auto-detected</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        I noticed a sequential scan on the `orders` table that&apos;s causing 
                        slow response times. Creating an index on `created_at` could 
                        improve performance by 95%.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
                        <Zap className="h-6 w-6 text-emerald-400 mb-2" />
                        <p className="text-2xl font-bold">95%</p>
                        <p className="text-xs text-muted-foreground">Faster Queries</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                        <Clock className="h-6 w-6 text-cyan-400 mb-2" />
                        <p className="text-2xl font-bold">24/7</p>
                        <p className="text-xs text-muted-foreground">Monitoring</p>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      Apply Recommendation
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Platform Features */}
      <section id="learning" className="py-20 bg-gradient-to-b from-background to-purple-950/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 mb-4">
              <GraduationCap className="h-4 w-4 text-purple-400" />
              <span className="text-sm text-purple-300">Learning Platform</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Gamified Learning</span> for PostgreSQL Mastery
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Duolingo meets Chess.com. Master PostgreSQL through daily practice, 
              competitive rankings, and expert-designed challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Zap,
                title: "Daily Challenges",
                description: "New PostgreSQL problems every day to keep your skills sharp",
                color: "from-yellow-500 to-orange-500",
              },
              {
                icon: Trophy,
                title: "ELO Rating System",
                description: "Chess-style competitive rating that reflects your true skill level",
                color: "from-purple-500 to-violet-500",
              },
              {
                icon: Users,
                title: "Global Leaderboards",
                description: "Compete with PostgreSQL experts worldwide",
                color: "from-cyan-500 to-teal-500",
              },
              {
                icon: Code2,
                title: "Real Scenarios",
                description: "Practice with problems from real production databases",
                color: "from-emerald-500 to-green-500",
              },
            ].map((feature, i) => (
              <Card key={i} className="card-magical text-center hover:scale-[1.02] transition-transform">
                <CardContent className="p-6">
                  <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-4`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skill Paths */}
          <Card className="card-enterprise">
            <CardHeader>
              <CardTitle>Comprehensive Skill Paths</CardTitle>
              <CardDescription>
                Structured learning paths covering every aspect of PostgreSQL expertise
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  "SQL Fundamentals",
                  "Query Optimization",
                  "Indexing Strategies",
                  "Replication",
                  "Performance Tuning",
                  "Security",
                  "High Availability",
                  "Cloud PostgreSQL",
                  "Extensions",
                  "Migrations",
                ].map((skill, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-card/50 border border-border/50 hover:border-purple-500/30 transition-colors text-center"
                  >
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Community Features */}
      <section id="community" className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Community Members", value: "12,450+", color: "text-cyan-400" },
                  { label: "Expert Contributors", value: "156", color: "text-teal-400" },
                  { label: "Discussions", value: "3,421", color: "text-purple-400" },
                  { label: "Solutions Shared", value: "8,932", color: "text-amber-400" },
                ].map((stat, i) => (
                  <Card key={i} className="card-magical">
                    <CardContent className="p-6 text-center">
                      <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 mb-4">
                <Users className="h-4 w-4 text-amber-400" />
                <span className="text-sm text-amber-300">Expert Community</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Learn from <span className="text-gradient-gold">PostgreSQL Experts</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Join a thriving community of PostgreSQL professionals. Share experiences, 
                get help, and contribute to improving our Agentic DBA models.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Expert-verified answers and solutions",
                  "Earn badges and recognition for contributions",
                  "Help train AI models with your expertise",
                  "Network with DBAs from leading companies",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button variant="outline" asChild>
                <Link href="/community">
                  Join Community
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/10 via-teal-600/10 to-cyan-600/10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience the Future of{" "}
              <span className="text-gradient">PostgreSQL Management</span>?
            </h2>
            <p className="text-muted-foreground mb-8">
              Start free and upgrade as you grow. No credit card required.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 glow-cyan"
                asChild
              >
                <Link href="/auth/signin">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Enterprise Plans</Link>
              </Button>
            </div>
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

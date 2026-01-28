import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Database,
  Trophy,
  Zap,
  Target,
  Users,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Brain,
  Award,
  Shield,
  Cloud,
  Server,
  GitBranch,
  LineChart,
  Cpu,
  Globe,
  CheckCircle2,
  Sparkles,
  Play,
  Code2,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";

// Force dynamic rendering
export const dynamic = "force-dynamic";

// Demo leaderboard data
const leaderboardData = [
  { rank: 1, username: "pg_master", displayName: "PostgreSQL Master", rating: 2890, tier: "GRANDMASTER", streak: 45 },
  { rank: 2, username: "query_optimizer", displayName: "Query Optimizer", rating: 2756, tier: "GRANDMASTER", streak: 32 },
  { rank: 3, username: "index_guru", displayName: "Index Guru", rating: 2612, tier: "MASTER", streak: 28 },
  { rank: 4, username: "dba_ninja", displayName: "DBA Ninja", rating: 2498, tier: "MASTER", streak: 21 },
  { rank: 5, username: "replication_pro", displayName: "Replication Pro", rating: 2345, tier: "DIAMOND", streak: 19 },
];

const getTierColor = (tier: string) => {
  const colors: Record<string, string> = {
    GRANDMASTER: "text-red-400",
    MASTER: "text-purple-400",
    DIAMOND: "text-blue-400",
    PLATINUM: "text-cyan-400",
    GOLD: "text-yellow-400",
    SILVER: "text-slate-300",
    BRONZE: "text-amber-700",
  };
  return colors[tier] || "text-slate-400";
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-background to-background" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-teal-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-cyan-500/5 to-transparent rounded-full blur-3xl" />

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-8">
              <Database className="h-4 w-4 text-cyan-400" />
              <span className="text-sm text-cyan-300">The Future of PostgreSQL Management</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-gradient">Control Plane</span> for
              <br />
              <span className="text-foreground">PostgreSQL Anywhere</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Enterprise-grade PostgreSQL management with{" "}
              <span className="text-cyan-400 font-semibold">Agentic DBAs</span> powered by 
              proprietary AI tuning models. Join the community of PostgreSQL experts 
              and evolve your database skills.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white px-8 h-14 text-lg glow-cyan"
                asChild
              >
                <Link href="/auth/signin">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500/50 hover:bg-cyan-500/10 h-14 text-lg"
                asChild
              >
                <Link href="/features">
                  <Play className="mr-2 h-5 w-5 text-cyan-400" />
                  Watch Demo
                </Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-cyan-400" />
                <span>Enterprise Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-teal-400" />
                <span>Multi-Cloud Support</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
              {[
                { icon: Server, label: "Databases Managed", value: "50,000+" },
                { icon: Users, label: "DBA Experts", value: "2,500+" },
                { icon: Code2, label: "Queries Optimized", value: "10M+" },
                { icon: Cpu, label: "AI Recommendations", value: "500K+" },
              ].map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-xl bg-card/30 border border-border/50">
                  <stat.icon className="h-6 w-6 text-cyan-400 mx-auto mb-2" />
                  <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 bg-gradient-to-b from-background to-cyan-950/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Three Pillars</span> of MeruDB
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive platform for PostgreSQL excellence - from management to mastery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pillar 1: Control Plane */}
            <Card className="card-enterprise group hover:scale-[1.02] transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Cloud className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-2xl">Control Plane</CardTitle>
                <CardDescription className="text-base">
                  Unified management for PostgreSQL running anywhere
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Multi-cloud orchestration (AWS, GCP, Azure)",
                    "On-premise & hybrid deployments",
                    "Automated failover & recovery",
                    "Real-time monitoring & alerts",
                    "Cost optimization insights",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-1 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline" asChild>
                  <Link href="/features#control-plane">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Pillar 2: Agentic DBAs */}
            <Card className="card-enterprise group hover:scale-[1.02] transition-all duration-300 relative overflow-visible">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full text-xs font-semibold text-white">
                AI-Powered
              </div>
              <CardHeader className="pb-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-2xl">Agentic DBAs</CardTitle>
                <CardDescription className="text-base">
                  AI-powered database administration as a service
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "24/7 autonomous monitoring",
                    "Proactive query optimization",
                    "Index recommendations",
                    "Security vulnerability detection",
                    "Proprietary tuning models",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <Sparkles className="h-4 w-4 text-teal-400 mt-1 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500" asChild>
                  <Link href="/dba-agent">
                    Try DBA Agent <Brain className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Pillar 3: Expert Community */}
            <Card className="card-enterprise group hover:scale-[1.02] transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-2xl">Expert Community</CardTitle>
                <CardDescription className="text-base">
                  Learn, share, and contribute with PostgreSQL experts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Gamified PostgreSQL learning",
                    "ELO-rated skill challenges",
                    "Expert knowledge sharing",
                    "Contribute to DBA agents",
                    "Earn recognition & rewards",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <Award className="h-4 w-4 text-purple-400 mt-1 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline" asChild>
                  <Link href="/practice">
                    Start Learning <GraduationCap className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Practice Module Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Info */}
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 mb-4">
                <GraduationCap className="h-4 w-4 text-teal-400" />
                <span className="text-sm text-teal-300">Duolingo meets Chess.com</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-gradient">Master PostgreSQL</span>
                <br />Through Daily Practice
              </h2>
              <p className="text-muted-foreground mb-6">
                Our gamified learning platform combines the addictive progression of Duolingo 
                with the competitive ranking system of Chess.com. Challenge yourself daily, 
                climb the leaderboards, and become a PostgreSQL Grandmaster.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Target, label: "Adaptive Difficulty", desc: "Problems match your skill" },
                  { icon: TrendingUp, label: "ELO Rating", desc: "Track your progress" },
                  { icon: Zap, label: "Daily Challenges", desc: "New problems every day" },
                  { icon: Trophy, label: "Leaderboards", desc: "Compete globally" },
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-card/50 border border-border/50">
                    <feature.icon className="h-5 w-5 text-cyan-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">{feature.label}</p>
                      <p className="text-xs text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500"
                  asChild
                >
                  <Link href="/practice">
                    Start Practicing
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/leaderboard">
                    <Trophy className="mr-2 h-4 w-4 text-yellow-400" />
                    View Leaderboard
                  </Link>
                </Button>
              </div>
            </div>

            {/* Mini Leaderboard */}
            <div className="lg:w-1/2">
              <Card className="card-magical">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-400" />
                    Top PostgreSQL Experts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leaderboardData.map((user, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-4 p-3 rounded-lg ${
                          i === 0 ? "bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20" :
                          i === 1 ? "bg-gradient-to-r from-slate-400/10 to-transparent border border-slate-400/20" :
                          i === 2 ? "bg-gradient-to-r from-amber-700/10 to-transparent border border-amber-700/20" :
                          "bg-card/50 border border-border/50"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          i === 0 ? "bg-yellow-500/20 text-yellow-400" :
                          i === 1 ? "bg-slate-400/20 text-slate-300" :
                          i === 2 ? "bg-amber-700/20 text-amber-600" :
                          "bg-secondary text-muted-foreground"
                        }`}>
                          {user.rank}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{user.displayName}</p>
                          <p className="text-xs text-muted-foreground">@{user.username}</p>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold ${getTierColor(user.tier)}`}>{user.rating}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                            <Zap className="h-3 w-3 text-amber-400" />
                            {user.streak} day streak
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline" asChild>
                    <Link href="/leaderboard">
                      View Full Rankings
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* DBA Agent Section */}
      <section className="py-20 bg-gradient-to-b from-background to-teal-950/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-4">
                <Brain className="h-4 w-4 text-emerald-400" />
                <span className="text-sm text-emerald-300">Proprietary AI Models</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Meet Your <span className="text-gradient">Agentic DBA</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our AI-powered DBA agents are trained on millions of PostgreSQL scenarios, 
                providing enterprise-grade database administration that never sleeps.
              </p>
            </div>

            {/* Agent Capabilities */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  icon: LineChart,
                  title: "Performance Analysis",
                  description: "Real-time query analysis, slow query detection, and automatic optimization recommendations.",
                },
                {
                  icon: Shield,
                  title: "Security Monitoring",
                  description: "Continuous vulnerability scanning, access pattern analysis, and compliance reporting.",
                },
                {
                  icon: GitBranch,
                  title: "Schema Evolution",
                  description: "Safe migration planning, zero-downtime schema changes, and rollback strategies.",
                },
                {
                  icon: Server,
                  title: "Capacity Planning",
                  description: "Predictive scaling, resource optimization, and cost-efficient growth recommendations.",
                },
              ].map((capability, i) => (
                <Card key={i} className="card-magical group">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <capability.icon className="h-6 w-6 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{capability.title}</h3>
                        <p className="text-sm text-muted-foreground">{capability.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 glow-teal"
                asChild
              >
                <Link href="/dba-agent">
                  <Brain className="mr-2 h-5 w-5" />
                  Try DBA Agent Free
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Master Every Aspect</span> of PostgreSQL
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive learning paths covering all areas of PostgreSQL expertise.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { name: "SQL Fundamentals", icon: Code2, color: "from-blue-500 to-cyan-500" },
              { name: "Query Optimization", icon: Zap, color: "from-yellow-500 to-orange-500" },
              { name: "Indexing", icon: Database, color: "from-emerald-500 to-green-500" },
              { name: "Replication", icon: GitBranch, color: "from-purple-500 to-violet-500" },
              { name: "Performance Tuning", icon: LineChart, color: "from-pink-500 to-rose-500" },
              { name: "Security", icon: Shield, color: "from-red-500 to-orange-500" },
              { name: "Monitoring", icon: Target, color: "from-cyan-500 to-teal-500" },
              { name: "High Availability", icon: Server, color: "from-indigo-500 to-blue-500" },
              { name: "Cloud Postgres", icon: Cloud, color: "from-slate-500 to-zinc-500" },
              { name: "Extensions", icon: Sparkles, color: "from-amber-500 to-yellow-500" },
            ].map((skill, i) => (
              <Link
                key={i}
                href={`/practice?category=${skill.name.toLowerCase().replace(/\s+/g, '_')}`}
                className="group"
              >
                <Card className="card-magical h-full hover:scale-105 transition-transform">
                  <CardContent className="p-4 text-center">
                    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                      <skill.icon className="h-5 w-5 text-white" />
                    </div>
                    <p className="text-sm font-medium">{skill.name}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/10 via-teal-600/10 to-cyan-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-600/5 via-transparent to-transparent" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your{" "}
              <span className="text-gradient">PostgreSQL Operations</span>?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of DBAs, developers, and enterprises who trust MeruDB 
              for their PostgreSQL management and learning needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white px-10 h-14 text-lg glow-cyan-lg"
                asChild
              >
                <Link href="/auth/signin">
                  Get Started Free
                  <Sparkles className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 text-lg"
                asChild
              >
                <Link href="/pricing">
                  View Enterprise Plans
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Database className="h-6 w-6 text-cyan-400" />
                <span className="text-lg font-bold text-gradient">MeruDB</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                The control plane for PostgreSQL running anywhere. 
                Enterprise management with Agentic DBAs.
              </p>
              <div className="flex gap-4">
                <a href="https://twitter.com" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="https://github.com" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="https://linkedin.com" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/features" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="/dba-agent" className="hover:text-foreground transition-colors">DBA Agent</Link></li>
                <li><Link href="/practice" className="hover:text-foreground transition-colors">Practice</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/docs" className="hover:text-foreground transition-colors">Documentation</Link></li>
                <li><Link href="/community" className="hover:text-foreground transition-colors">Community</Link></li>
                <li><Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="/changelog" className="hover:text-foreground transition-colors">Changelog</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="/careers" className="hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 MeruDB. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Built with PostgreSQL for PostgreSQL
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

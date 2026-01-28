"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Trophy,
  Users,
  TrendingUp,
  ArrowRight,
  MessageSquare,
  BookOpen,
  Brain,
  Award,
  Clock,
  Heart,
  Eye,
  Search,
  Filter,
  Plus,
  Sparkles,
  Star,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

// Categories for filtering
const categories = [
  { id: "all", label: "All Posts" },
  { id: "discussion", label: "Discussions" },
  { id: "question", label: "Q&A" },
  { id: "showcase", label: "Showcase" },
  { id: "experience", label: "Experience" },
];

// Sample community posts
const communityPosts = [
  {
    id: "1",
    title: "How I optimized a query from 30s to 50ms using partial indexes",
    category: "experience",
    author: { name: "Sarah Chen", username: "query_wizard", tier: "MASTER", isExpert: true },
    likes: 234,
    views: 1523,
    comments: 45,
    tags: ["indexing", "optimization", "performance"],
    createdAt: "2 hours ago",
    excerpt: "I recently faced a challenging performance issue at work. Our main dashboard query was taking over 30 seconds...",
  },
  {
    id: "2",
    title: "Best practices for PostgreSQL connection pooling with PgBouncer?",
    category: "question",
    author: { name: "Mike Johnson", username: "pg_learner", tier: "GOLD", isExpert: false },
    likes: 89,
    views: 654,
    comments: 23,
    tags: ["pgbouncer", "connection-pooling", "high-availability"],
    createdAt: "5 hours ago",
    excerpt: "We're scaling our application and need to implement connection pooling. What are the recommended settings for PgBouncer?",
  },
  {
    id: "3",
    title: "Introducing pg_stat_monitor: Better query statistics for PostgreSQL",
    category: "showcase",
    author: { name: "Alex Rivera", username: "postgres_pro", tier: "GRANDMASTER", isExpert: true },
    likes: 567,
    views: 3421,
    comments: 78,
    tags: ["monitoring", "extensions", "performance"],
    createdAt: "1 day ago",
    excerpt: "I've been working on a new extension that provides more detailed query statistics than pg_stat_statements...",
  },
  {
    id: "4",
    title: "Discussion: Should you use UUID vs BIGSERIAL for primary keys?",
    category: "discussion",
    author: { name: "Emily Watson", username: "db_architect", tier: "DIAMOND", isExpert: true },
    likes: 189,
    views: 1234,
    comments: 56,
    tags: ["schema-design", "performance", "best-practices"],
    createdAt: "2 days ago",
    excerpt: "This is a debate that comes up often. Let's discuss the pros and cons of each approach...",
  },
];

// Top contributors
const topContributors = [
  { name: "Alex Rivera", username: "postgres_pro", tier: "GRANDMASTER", contributions: 156, badges: 12 },
  { name: "Sarah Chen", username: "query_wizard", tier: "MASTER", contributions: 134, badges: 9 },
  { name: "David Kim", username: "dba_expert", tier: "MASTER", contributions: 98, badges: 7 },
  { name: "Emily Watson", username: "db_architect", tier: "DIAMOND", contributions: 87, badges: 6 },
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

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    discussion: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    question: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    showcase: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    experience: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  };
  return colors[category] || "bg-slate-500/20 text-slate-400 border-slate-500/30";
};

export default function CommunityPage() {
  const { data: session } = useSession();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredPosts = selectedCategory === "all"
    ? communityPosts
    : communityPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="text-gradient">PostgreSQL Community</span>
            </h1>
            <p className="text-muted-foreground">
              Connect with experts, share experiences, and contribute to the PostgreSQL ecosystem
            </p>
          </div>
          {session && (
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600">
              <Plus className="mr-2 h-4 w-4" />
              Create Post
            </Button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search discussions..."
                  className="w-full h-10 pl-10 pr-4 rounded-lg bg-secondary/50 border border-border/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>
              <Button variant="outline" className="shrink-0">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id 
                    ? "bg-gradient-to-r from-cyan-600 to-teal-600" 
                    : ""}
                >
                  {category.label}
                </Button>
              ))}
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="card-magical hover:scale-[1.01] transition-all cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      {/* Author Avatar */}
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shrink-0">
                        <span className="text-white font-bold">
                          {post.author.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* Category & Title */}
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className={getCategoryColor(post.category)}>
                            {post.category}
                          </Badge>
                          {post.author.isExpert && (
                            <Badge variant="outline" className="bg-teal-500/20 text-teal-400 border-teal-500/30">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Expert
                            </Badge>
                          )}
                        </div>
                        
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{post.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{post.author.name}</span>
                            <span className={`text-xs ${getTierColor(post.author.tier)}`}>
                              {post.author.tier}
                            </span>
                            <span className="text-muted-foreground">·</span>
                            <span className="text-muted-foreground">{post.createdAt}</span>
                          </div>
                          <div className="flex items-center gap-4 text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-4 w-4" />
                              {post.comments}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              {post.views}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button variant="outline" className="w-full">
              Load More Posts
            </Button>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contribute CTA */}
            <Card className="card-enterprise relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-500/20 to-transparent rounded-bl-full" />
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Contribute to DBA Agents</h3>
                    <p className="text-sm text-muted-foreground">Help improve our AI</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Share your PostgreSQL expertise to train and improve our Agentic DBA models. 
                  Earn XP and recognition for your contributions.
                </p>
                <Button className="w-full bg-gradient-to-r from-teal-600 to-emerald-600" asChild>
                  <Link href="/contribute">
                    Start Contributing
                    <Sparkles className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-400" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {topContributors.map((contributor, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      i === 0 ? "bg-yellow-500/20 text-yellow-400" :
                      i === 1 ? "bg-slate-400/20 text-slate-300" :
                      i === 2 ? "bg-amber-700/20 text-amber-600" :
                      "bg-secondary text-muted-foreground"
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{contributor.name}</p>
                      <p className={`text-xs ${getTierColor(contributor.tier)}`}>{contributor.tier}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{contributor.contributions}</p>
                      <p className="text-xs text-muted-foreground">posts</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full" size="sm" asChild>
                  <Link href="/leaderboard?tab=contributors">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Expert Badges */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-purple-400" />
                  Expert Badges
                </CardTitle>
                <CardDescription>
                  Become a verified expert in PostgreSQL domains
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Query Optimization", holders: 45 },
                  { name: "Performance Tuning", holders: 32 },
                  { name: "Replication Expert", holders: 28 },
                  { name: "Security Specialist", holders: 19 },
                ].map((badge, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2 rounded-lg bg-card/50 border border-border/50"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-400" />
                      <span className="text-sm font-medium">{badge.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{badge.holders} experts</span>
                  </div>
                ))}
                <Button variant="outline" className="w-full" size="sm">
                  Apply for Expert Badge
                </Button>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-cyan-400" />
                  Community Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-2xl font-bold text-cyan-400">12,450</p>
                    <p className="text-xs text-muted-foreground">Members</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-2xl font-bold text-teal-400">3,421</p>
                    <p className="text-xs text-muted-foreground">Discussions</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-2xl font-bold text-purple-400">156</p>
                    <p className="text-xs text-muted-foreground">Experts</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-2xl font-bold text-amber-400">89%</p>
                    <p className="text-xs text-muted-foreground">Answered</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

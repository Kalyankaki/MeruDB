"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Trophy,
  Zap,
  Target,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Brain,
  Award,
  Clock,
  CheckCircle2,
  Lock,
  Play,
  Code2,
  Flame,
  Star,
  ChevronRight,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

// Skill categories with their details
const skillCategories = [
  {
    id: "sql_fundamentals",
    name: "SQL Fundamentals",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    description: "Master SELECT, INSERT, UPDATE, DELETE and basic queries",
    problems: 45,
    completedProblems: 12,
    xpReward: 50,
  },
  {
    id: "query_optimization",
    name: "Query Optimization",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    description: "Learn EXPLAIN ANALYZE and query performance tuning",
    problems: 38,
    completedProblems: 5,
    xpReward: 75,
  },
  {
    id: "indexing",
    name: "Indexing Strategies",
    icon: Database,
    color: "from-emerald-500 to-green-500",
    description: "B-tree, GIN, GiST, BRIN indexes and when to use them",
    problems: 32,
    completedProblems: 0,
    xpReward: 100,
  },
  {
    id: "replication",
    name: "Replication",
    icon: RefreshCw,
    color: "from-purple-500 to-violet-500",
    description: "Streaming and logical replication setups",
    problems: 28,
    completedProblems: 0,
    xpReward: 125,
  },
  {
    id: "performance_tuning",
    name: "Performance Tuning",
    icon: BarChart3,
    color: "from-pink-500 to-rose-500",
    description: "Memory, CPU, I/O optimization for PostgreSQL",
    problems: 35,
    completedProblems: 0,
    xpReward: 150,
  },
];

// Sample daily challenge
const dailyChallenge = {
  title: "Optimize This Query",
  difficulty: "MEDIUM",
  category: "Query Optimization",
  xpBonus: 100,
  timeLimit: 15,
  description: "A complex query is running slow. Use EXPLAIN ANALYZE to identify and fix the bottleneck.",
};

// Sample problems for practice
const sampleProblems = [
  {
    id: "1",
    title: "Index Selection Challenge",
    difficulty: "EASY",
    category: "Indexing",
    xp: 50,
    rating: 1200,
    solvedBy: 2341,
    isCompleted: false,
  },
  {
    id: "2",
    title: "JOIN Performance Analysis",
    difficulty: "MEDIUM",
    category: "Query Optimization",
    xp: 75,
    rating: 1450,
    solvedBy: 1523,
    isCompleted: true,
  },
  {
    id: "3",
    title: "Deadlock Prevention",
    difficulty: "HARD",
    category: "Performance Tuning",
    xp: 125,
    rating: 1800,
    solvedBy: 423,
    isCompleted: false,
  },
  {
    id: "4",
    title: "Partition Strategy Design",
    difficulty: "EXPERT",
    category: "Schema Design",
    xp: 175,
    rating: 2100,
    solvedBy: 156,
    isCompleted: false,
  },
];

const getDifficultyColor = (difficulty: string) => {
  const colors: Record<string, string> = {
    BEGINNER: "bg-green-500/20 text-green-400 border-green-500/30",
    EASY: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    MEDIUM: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    HARD: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    EXPERT: "bg-red-500/20 text-red-400 border-red-500/30",
    LEGENDARY: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  };
  return colors[difficulty] || "bg-slate-500/20 text-slate-400 border-slate-500/30";
};

export default function PracticePage() {
  const { data: session } = useSession();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Mock user stats
  const userStats = {
    currentStreak: 7,
    totalXP: 2450,
    level: 12,
    rating: 1580,
    tier: "PLATINUM",
    problemsSolved: 87,
    accuracy: 78,
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="text-gradient">PostgreSQL Practice</span>
            </h1>
            <p className="text-muted-foreground">
              Master PostgreSQL through daily challenges and skill-based problems
            </p>
          </div>

          {session && (
            <div className="flex items-center gap-4">
              {/* Streak */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20">
                <Flame className="h-5 w-5 text-orange-400 streak-glow" />
                <div>
                  <p className="text-xs text-muted-foreground">Streak</p>
                  <p className="font-bold text-orange-400">{userStats.currentStreak} days</p>
                </div>
              </div>

              {/* XP */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20">
                <Star className="h-5 w-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Total XP</p>
                  <p className="font-bold text-cyan-400">{userStats.totalXP.toLocaleString()}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500/10 to-violet-500/10 border border-purple-500/20">
                <Trophy className="h-5 w-5 text-purple-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                  <p className="font-bold text-purple-400">{userStats.rating}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Daily Challenge */}
            <Card className="card-enterprise relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full" />
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Daily Challenge
                        <Badge variant="outline" className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                          +{dailyChallenge.xpBonus} XP Bonus
                        </Badge>
                      </CardTitle>
                      <CardDescription>Complete today&apos;s challenge to maintain your streak</CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Time Remaining</p>
                    <p className="font-mono text-lg font-bold text-cyan-400">14:32:18</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-card/50 rounded-xl p-4 border border-border/50 mb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{dailyChallenge.title}</h3>
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(dailyChallenge.difficulty)}>
                          {dailyChallenge.difficulty}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{dailyChallenge.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{dailyChallenge.timeLimit} min</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{dailyChallenge.description}</p>
                  <Button className="w-full bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500">
                    <Play className="mr-2 h-4 w-4" />
                    Start Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Skill Categories */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Skill Paths</h2>
                <Button variant="ghost" size="sm">
                  View All
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {skillCategories.slice(0, 4).map((category) => {
                  const progress = Math.round((category.completedProblems / category.problems) * 100);
                  return (
                    <Card
                      key={category.id}
                      className={`card-magical cursor-pointer hover:scale-[1.02] transition-all ${
                        selectedCategory === category.id ? "ring-2 ring-cyan-500" : ""
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shrink-0`}>
                            <category.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold mb-1">{category.name}</h3>
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{category.description}</p>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">
                                {category.completedProblems}/{category.problems} problems
                              </span>
                              <span className="text-cyan-400">+{category.xpReward} XP each</span>
                            </div>
                            {/* Progress bar */}
                            <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                              <div
                                className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all progress-fill`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Problem List */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Recommended Problems</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Target className="mr-2 h-4 w-4" />
                    For Your Level
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                {sampleProblems.map((problem) => (
                  <Card key={problem.id} className="card-magical hover:scale-[1.01] transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                          problem.isCompleted
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-secondary text-muted-foreground"
                        }`}>
                          {problem.isCompleted ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Code2 className="h-5 w-5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium">{problem.title}</h3>
                            <Badge className={getDifficultyColor(problem.difficulty)} variant="outline">
                              {problem.difficulty}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{problem.category}</span>
                            <span className="flex items-center gap-1">
                              <Trophy className="h-3 w-3" />
                              {problem.rating}
                            </span>
                            <span>{problem.solvedBy.toLocaleString()} solved</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-cyan-400">+{problem.xp} XP</p>
                          <Button size="sm" className="mt-1" variant={problem.isCompleted ? "outline" : "default"}>
                            {problem.isCompleted ? "Review" : "Solve"}
                            <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                Load More Problems
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Overview */}
            {session ? (
              <Card className="card-enterprise">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-cyan-400" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Level Progress */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Level {userStats.level}</span>
                      <span className="text-sm text-muted-foreground">2450/3000 XP</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full"
                        style={{ width: "82%" }}
                      />
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                      <p className="text-xs text-muted-foreground">Problems Solved</p>
                      <p className="text-xl font-bold">{userStats.problemsSolved}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                      <p className="text-xs text-muted-foreground">Accuracy</p>
                      <p className="text-xl font-bold">{userStats.accuracy}%</p>
                    </div>
                  </div>

                  {/* Tier Badge */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                        <Trophy className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Current Tier</p>
                        <p className="font-bold text-cyan-400">{userStats.tier}</p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-sm text-muted-foreground">Rating</p>
                        <p className="font-bold">{userStats.rating}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="card-enterprise">
                <CardContent className="p-6 text-center">
                  <Lock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Sign In to Track Progress</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create an account to save your progress, earn XP, and compete on leaderboards.
                  </p>
                  <Button className="w-full bg-gradient-to-r from-cyan-600 to-teal-600" asChild>
                    <Link href="/auth/signin">
                      Sign In with Google
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Achievements */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-400" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "First Query", desc: "Solved your first problem", icon: "🎯" },
                  { name: "Week Warrior", desc: "7 day streak achieved", icon: "🔥" },
                  { name: "Index Master", desc: "Completed Indexing path", icon: "📚" },
                ].map((achievement, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-card/50 border border-border/50">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <p className="font-medium text-sm">{achievement.name}</p>
                      <p className="text-xs text-muted-foreground">{achievement.desc}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full" size="sm">
                  View All Achievements
                </Button>
              </CardContent>
            </Card>

            {/* Learning Tips */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-teal-400" />
                  Pro Tip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="p-4 rounded-lg bg-teal-500/10 border border-teal-500/20">
                  <p className="text-sm text-teal-300 mb-2">
                    <strong>EXPLAIN ANALYZE</strong> is your best friend for query optimization. 
                    Always analyze the execution plan before optimizing.
                  </p>
                  <Button variant="ghost" size="sm" className="text-teal-400 hover:text-teal-300 p-0 h-auto">
                    Learn more about EXPLAIN →
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

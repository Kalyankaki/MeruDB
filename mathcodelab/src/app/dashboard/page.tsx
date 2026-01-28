"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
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
  Play,
  Code2,
  Flame,
  Star,
  ChevronRight,
  BarChart3,
  Calendar,
  Activity,
  Cpu,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  // Mock user data
  const userData = {
    name: session?.user?.name || "PostgreSQL Learner",
    level: 12,
    xp: 2450,
    xpToNextLevel: 3000,
    rating: 1580,
    tier: "PLATINUM",
    currentStreak: 7,
    longestStreak: 14,
    problemsSolved: 87,
    totalPracticeTime: 1250, // minutes
    accuracy: 78,
    rank: 1523,
  };

  // Mock activity data
  const recentActivity = [
    { type: "problem", title: "Solved: Index Selection Challenge", xp: 50, time: "2 hours ago" },
    { type: "achievement", title: "Earned: Week Warrior Badge", xp: 100, time: "Yesterday" },
    { type: "problem", title: "Solved: JOIN Performance Analysis", xp: 75, time: "Yesterday" },
    { type: "streak", title: "7 Day Streak Achieved!", xp: 50, time: "Yesterday" },
    { type: "problem", title: "Solved: Basic SELECT Queries", xp: 25, time: "2 days ago" },
  ];

  // Mock skill distribution
  const skills = [
    { name: "SQL Fundamentals", level: 15, progress: 80 },
    { name: "Query Optimization", level: 8, progress: 45 },
    { name: "Indexing", level: 5, progress: 25 },
    { name: "Performance Tuning", level: 3, progress: 15 },
    { name: "Replication", level: 1, progress: 5 },
  ];

  // Weekly activity
  const weeklyActivity = [
    { day: "Mon", problems: 5, xp: 250 },
    { day: "Tue", problems: 3, xp: 150 },
    { day: "Wed", problems: 7, xp: 350 },
    { day: "Thu", problems: 4, xp: 200 },
    { day: "Fri", problems: 6, xp: 300 },
    { day: "Sat", problems: 2, xp: 100 },
    { day: "Sun", problems: 8, xp: 400 },
  ];

  if (status === "loading") {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-secondary rounded w-1/4"></div>
            <div className="h-64 bg-secondary rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, <span className="text-gradient">{userData.name?.split(" ")[0]}</span>
            </h1>
            <p className="text-muted-foreground">
              Keep up the great work! You&apos;re on a {userData.currentStreak} day streak.
            </p>
          </div>
          <div className="flex gap-3">
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600" asChild>
              <Link href="/practice">
                <Play className="mr-2 h-4 w-4" />
                Continue Practice
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="card-magical">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                      <Flame className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Current Streak</p>
                      <p className="text-2xl font-bold text-orange-400">{userData.currentStreak}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-magical">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Rating</p>
                      <p className="text-2xl font-bold text-purple-400">{userData.rating}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-magical">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                      <Star className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total XP</p>
                      <p className="text-2xl font-bold text-cyan-400">{userData.xp.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-magical">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Solved</p>
                      <p className="text-2xl font-bold text-emerald-400">{userData.problemsSolved}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Level Progress */}
            <Card className="card-enterprise">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-cyan-400" />
                  Level Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <div className="relative h-24 w-24">
                    <svg className="transform -rotate-90 h-24 w-24">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-secondary"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={`${(userData.xp / userData.xpToNextLevel) * 251.2} 251.2`}
                        className="text-cyan-400"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="#14b8a6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold">{userData.level}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Level {userData.level}</span>
                      <span className="text-sm text-muted-foreground">
                        {userData.xp.toLocaleString()} / {userData.xpToNextLevel.toLocaleString()} XP
                      </span>
                    </div>
                    <div className="h-3 bg-secondary rounded-full overflow-hidden mb-3">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full"
                        style={{ width: `${(userData.xp / userData.xpToNextLevel) * 100}%` }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {userData.xpToNextLevel - userData.xp} XP needed for Level {userData.level + 1}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card className="card-enterprise">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-teal-400" />
                  This Week&apos;s Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between gap-2 h-40">
                  {weeklyActivity.map((day, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full bg-gradient-to-t from-cyan-500/50 to-teal-500/50 rounded-t-lg transition-all hover:from-cyan-500 hover:to-teal-500"
                        style={{ height: `${(day.problems / 8) * 100}%`, minHeight: "8px" }}
                      />
                      <span className="text-xs text-muted-foreground">{day.day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
                  <div>
                    <p className="text-sm text-muted-foreground">Problems This Week</p>
                    <p className="text-xl font-bold">{weeklyActivity.reduce((a, b) => a + b.problems, 0)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">XP Earned</p>
                    <p className="text-xl font-bold text-cyan-400">+{weeklyActivity.reduce((a, b) => a + b.xp, 0)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skill Progress */}
            <Card className="card-enterprise">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-400" />
                  Skill Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">Level {skill.level}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full transition-all"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tier Card */}
            <Card className="card-enterprise relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-bl-full" />
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="h-20 w-20 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center mb-4">
                    <Trophy className="h-10 w-10 text-white" />
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 mb-2">
                    {userData.tier}
                  </Badge>
                  <p className="text-2xl font-bold mb-1">{userData.rating}</p>
                  <p className="text-sm text-muted-foreground">Global Rank #{userData.rank.toLocaleString()}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/50 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Longest Streak</p>
                    <p className="font-bold">{userData.longestStreak} days</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Accuracy</p>
                    <p className="font-bold">{userData.accuracy}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-amber-400" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                      activity.type === "problem" ? "bg-cyan-500/20 text-cyan-400" :
                      activity.type === "achievement" ? "bg-yellow-500/20 text-yellow-400" :
                      "bg-orange-500/20 text-orange-400"
                    }`}>
                      {activity.type === "problem" ? <Code2 className="h-4 w-4" /> :
                       activity.type === "achievement" ? <Award className="h-4 w-4" /> :
                       <Flame className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{activity.title}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-cyan-400">+{activity.xp} XP</span>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/practice">
                    <Zap className="mr-2 h-4 w-4 text-yellow-400" />
                    Daily Challenge
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/dba-agent">
                    <Brain className="mr-2 h-4 w-4 text-teal-400" />
                    Ask DBA Agent
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/leaderboard">
                    <Trophy className="mr-2 h-4 w-4 text-purple-400" />
                    Leaderboard
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/community">
                    <Cpu className="mr-2 h-4 w-4 text-cyan-400" />
                    Community
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

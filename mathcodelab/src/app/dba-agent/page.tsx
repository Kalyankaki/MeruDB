"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Brain,
  Send,
  Sparkles,
  Zap,
  Shield,
  LineChart,
  Server,
  GitBranch,
  Code2,
  CheckCircle2,
  ChevronRight,
  MessageSquare,
  Cpu,
  Activity,
  AlertTriangle,
  ArrowRight,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

// Sample agent capabilities
const agentCapabilities = [
  {
    icon: LineChart,
    title: "Performance Analysis",
    description: "Analyze query performance, identify bottlenecks, and get optimization recommendations.",
    examples: [
      "Why is my query slow?",
      "Analyze this EXPLAIN output",
      "Optimize this SELECT statement",
    ],
  },
  {
    icon: Shield,
    title: "Security Assessment",
    description: "Review security configurations, identify vulnerabilities, and ensure compliance.",
    examples: [
      "Audit my PostgreSQL security",
      "Review user permissions",
      "Check for SQL injection risks",
    ],
  },
  {
    icon: GitBranch,
    title: "Schema Design",
    description: "Get recommendations for schema design, normalization, and data modeling.",
    examples: [
      "Review my table design",
      "Should I use partitioning?",
      "Suggest indexes for this schema",
    ],
  },
  {
    icon: Server,
    title: "Configuration Tuning",
    description: "Optimize PostgreSQL configuration for your workload and hardware.",
    examples: [
      "Tune my postgresql.conf",
      "What's the ideal shared_buffers?",
      "Configure for OLAP workload",
    ],
  },
];

// Sample chat messages for demo
const demoMessages = [
  {
    role: "user",
    content: "My query is running slow. Here's the EXPLAIN ANALYZE output:\n```\nSeq Scan on orders (cost=0.00..12345.00 rows=500000 width=50)\n  Filter: (created_at > '2024-01-01')\n  Rows Removed by Filter: 450000\n  Planning Time: 0.5ms\n  Execution Time: 2500ms\n```",
  },
  {
    role: "assistant",
    content: `I've analyzed your query execution plan. Here are my findings:

**Issue Identified:** Sequential Scan on a large table

The query is performing a full table scan on 500,000 rows, filtering out 450,000 of them. This is highly inefficient.

**Recommendation:** Create an index on the \`created_at\` column

\`\`\`sql
CREATE INDEX idx_orders_created_at ON orders (created_at);
\`\`\`

**Expected Improvement:**
- Execution time: ~2500ms → ~5-10ms
- Scan type: Seq Scan → Index Scan

**Additional Suggestions:**
1. If you frequently filter by date ranges, consider a BRIN index for even better performance with time-series data
2. Run \`ANALYZE orders;\` after creating the index to update statistics

Would you like me to explain the difference between B-tree and BRIN indexes for this use case?`,
  },
];

export default function DBAAgentPage() {
  const { data: session } = useSession();
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 mb-4">
            <Brain className="h-4 w-4 text-teal-400" />
            <span className="text-sm text-teal-300">AI-Powered PostgreSQL Assistant</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Meet Your <span className="text-gradient">Agentic DBA</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get instant, expert-level PostgreSQL assistance powered by proprietary AI models 
            trained on millions of real-world database scenarios.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="card-enterprise h-[600px] flex flex-col">
              <CardHeader className="border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                      <Brain className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">DBA Agent</CardTitle>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs text-emerald-400">Online</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-teal-500/20 text-teal-400 border-teal-500/30">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Pro Model
                  </Badge>
                </div>
              </CardHeader>

              {/* Chat Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Welcome message */}
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shrink-0">
                    <Brain className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-card/50 rounded-xl rounded-tl-none p-4 border border-border/50">
                      <p className="text-sm mb-3">
                        Hello! I&apos;m your Agentic DBA, trained to help with all aspects of PostgreSQL 
                        database administration. I can help you with:
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li className="flex items-center gap-2">
                          <Zap className="h-3 w-3 text-yellow-400" />
                          Query optimization and performance tuning
                        </li>
                        <li className="flex items-center gap-2">
                          <Shield className="h-3 w-3 text-cyan-400" />
                          Security audits and best practices
                        </li>
                        <li className="flex items-center gap-2">
                          <Database className="h-3 w-3 text-teal-400" />
                          Schema design and indexing strategies
                        </li>
                        <li className="flex items-center gap-2">
                          <Server className="h-3 w-3 text-purple-400" />
                          Configuration and infrastructure guidance
                        </li>
                      </ul>
                      <p className="text-sm mt-3">
                        How can I assist you today?
                      </p>
                    </div>
                  </div>
                </div>

                {/* Demo conversation */}
                {demoMessages.map((message, i) => (
                  <div key={i} className={`flex items-start gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                    {message.role === "assistant" ? (
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shrink-0">
                        <Brain className="h-4 w-4 text-white" />
                      </div>
                    ) : (
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shrink-0">
                        <span className="text-white text-xs font-bold">U</span>
                      </div>
                    )}
                    <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                      <div className={`inline-block text-left rounded-xl p-4 border border-border/50 ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-tr-none"
                          : "bg-card/50 rounded-tl-none"
                      }`}>
                        <pre className="text-sm whitespace-pre-wrap font-sans">{message.content}</pre>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shrink-0">
                      <Brain className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-card/50 rounded-xl rounded-tl-none p-4 border border-border/50">
                      <span className="typing-dots text-muted-foreground">Analyzing</span>
                    </div>
                  </div>
                )}
              </CardContent>

              {/* Input Area */}
              <div className="p-4 border-t border-border/50">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask about query optimization, schema design, performance tuning..."
                      className="w-full h-12 px-4 py-3 rounded-xl bg-secondary/50 border border-border/50 focus:outline-none focus:ring-2 focus:ring-teal-500/50 resize-none"
                      rows={1}
                    />
                  </div>
                  <Button
                    className="h-12 px-6 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500"
                    disabled={!inputValue.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {session ? (
                    "Powered by MeruDB proprietary AI models"
                  ) : (
                    <>
                      <Link href="/auth/signin" className="text-teal-400 hover:underline">Sign in</Link>
                      {" "}to save conversations and get personalized recommendations
                    </>
                  )}
                </p>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Capabilities */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-teal-400" />
                  Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {agentCapabilities.map((capability, i) => (
                  <div key={i} className="p-3 rounded-lg bg-card/50 border border-border/50 hover:border-teal-500/30 transition-colors">
                    <div className="flex items-center gap-2 mb-2">
                      <capability.icon className="h-4 w-4 text-teal-400" />
                      <span className="font-medium text-sm">{capability.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{capability.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {capability.examples.slice(0, 2).map((example, j) => (
                        <Button
                          key={j}
                          variant="ghost"
                          size="sm"
                          className="text-xs h-auto py-1 px-2 text-teal-400 hover:text-teal-300 hover:bg-teal-500/10"
                          onClick={() => setInputValue(example)}
                        >
                          &quot;{example}&quot;
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Examples */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-cyan-400" />
                  Try These
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  "Optimize this slow query",
                  "Review my index strategy",
                  "Tune postgresql.conf for OLTP",
                  "Debug this deadlock",
                  "Plan my migration",
                ].map((prompt, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="w-full justify-start text-left text-sm h-auto py-2"
                    onClick={() => setInputValue(prompt)}
                  >
                    <Code2 className="h-4 w-4 mr-2 text-cyan-400 shrink-0" />
                    <span className="truncate">{prompt}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Agent Stats */}
            <Card className="card-magical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-emerald-400" />
                  Agent Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-xl font-bold text-emerald-400">99.2%</p>
                    <p className="text-xs text-muted-foreground">Accuracy</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-xl font-bold text-cyan-400">1.2s</p>
                    <p className="text-xs text-muted-foreground">Avg Response</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-xl font-bold text-purple-400">500K+</p>
                    <p className="text-xs text-muted-foreground">Queries Helped</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-card/50 border border-border/50">
                    <p className="text-xl font-bold text-amber-400">4.9/5</p>
                    <p className="text-xs text-muted-foreground">User Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enterprise CTA */}
            <Card className="card-enterprise relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-teal-500/20 to-transparent rounded-bl-full" />
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Need More Power?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Upgrade to Enterprise for unlimited conversations, custom model training, 
                  and direct database integration.
                </p>
                <Button className="w-full" variant="outline" asChild>
                  <Link href="/pricing">
                    View Enterprise Plans
                    <ArrowRight className="ml-2 h-4 w-4" />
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

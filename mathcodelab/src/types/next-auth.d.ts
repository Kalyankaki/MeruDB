import { DefaultSession, DefaultUser } from "next-auth";
import { UserRole, Tier } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: UserRole;
      tier?: Tier;
      username?: string | null;
      xp?: number;
      level?: number;
      currentStreak?: number;
      totalSolved?: number;
      isExpert?: boolean;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    role?: UserRole;
    tier?: Tier;
    username?: string | null;
    xp?: number;
    level?: number;
    currentStreak?: number;
    totalSolved?: number;
    isExpert?: boolean;
  }
}

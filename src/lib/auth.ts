/**
 * auth.ts
 * 
 * Authentication configuration settings.
 */
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

// Initialize Better Auth with Prisma adapter
export const auth = betterAuth({
    secret: process.env.BETTER_AUTH_SECRET,
    url: process.env.BETTER_AUTH_URL,
    database: prismaAdapter(prisma, {
        provider: "mysql",
    }),
});
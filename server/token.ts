import jwt from "jsonwebtoken";
import type { Role, User } from "./types/user.ts";

export type AuthPayload = { sub: string; role: Role };

function getSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32 || secret === "replace-with-a-long-random-secret") {
        throw new Error("Настройте JWT_SECRET в .env");
    }
    return secret;
}

export function createToken(user: Pick<User, "id" | "role">): string {
    return jwt.sign({ role: user.role }, getSecret(), {
        subject: String(user.id), algorithm: "HS256", expiresIn: "2h"
    });
}

export function readToken(token: string): AuthPayload | null {
    const secret = getSecret();
    try {
        const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
        if (typeof payload === "string" || typeof payload.sub !== "string" ||
            !/^[1-9]\d*$/.test(payload.sub) || !Number.isSafeInteger(Number(payload.sub)) ||
            Number(payload.sub) > 2147483647 || typeof payload.exp !== "number" ||
            (payload.role !== "user" && payload.role !== "moderator")) return null;
        return { sub: payload.sub, role: payload.role };
    } catch {
        return null;
    }
}

import type { Request, Response, NextFunction } from "express";
import { readToken } from "../token.ts";
import type { AuthUser } from "../types/user.ts";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.token;
    const payload = typeof token === "string" ? readToken(token) : null;
    if (!payload) {
        res.status(401).json({ error: "Требуется вход" });
        return;
    }
    const user: AuthUser = { id: Number(payload.sub), role: payload.role };
    res.locals.auth = user;
    next();
}

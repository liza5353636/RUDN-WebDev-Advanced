import type { Request, Response } from "express";
import * as authService from "../services/auth.service.ts";

export async function register(req: Request, res: Response) {
    const { email, displayName, password } = req.body;
    const user = await authService.register(email, typeof displayName === "string" ? displayName : email, password);
    if (user === null) {
        res.status(409).json({ error: "Такая почта уже зарегистрирована" });
        return;
    }
    res.status(201).json(user);
}

const AUTH_COOKIE = { httpOnly: true, sameSite: "lax" as const, path: "/", maxAge: 2 * 60 * 60 * 1000 };

export async function login(req: Request, res: Response) {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string") {
        res.status(400).json({ error: "Укажите почту и пароль" });
        return;
    }
    const result = await authService.login(email, password);
    if (!result) {
        res.status(401).json({ error: "Неверная почта или пароль" });
        return;
    }
    res.cookie("token", result.token, AUTH_COOKIE);
    res.json(result.user);
}

export function logout(_req: Request, res: Response) {
    res.clearCookie("token", { httpOnly: true, sameSite: "lax", path: "/" });
    res.status(204).end();
}

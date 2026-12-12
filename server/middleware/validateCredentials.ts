import type { Request, Response, NextFunction } from "express";

export function validateCredentials(req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email)) {
        res.status(400).json({ error: "Укажите корректную почту" });
        return;
    }
    if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        res.status(400).json({ error: "Пароль: минимум 8 символов и максимум 72 байта" });
        return;
    }
    next();
}

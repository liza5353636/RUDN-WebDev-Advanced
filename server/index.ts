import cookieParser from "cookie-parser";
import { authRouter } from "./routes/auth.routes.ts";
import type { Request, Response, NextFunction } from "express";
import express from 'express';
import { cardsRouter } from './routes/cards.routes.ts';
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/cards", cardsRouter);
app.use("/auth", authRouter);

app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Адрес не найден" });
});

app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) { next(err); return; }
    if (err instanceof SyntaxError && "status" in err && err.status === 400) {
        res.status(400).json({ error: "Некорректный JSON" });
        return;
    }
    console.error(err);
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(3001, () => {
    console.log('Сервер запущен: http://localhost:3001')
});
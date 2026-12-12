import { createCard, deleteCard, getAllCards, setCardDone } from "../services/cards.service.ts";
import type { Request, Response } from "express";
import type { AuthUser } from "../types/user.ts";

function parseCardId(value: unknown): number | undefined {
    if (typeof value !== "string" || !/^\d+$/.test(value)) return undefined;
    const id = Number(value);
    return Number.isSafeInteger(id) && id > 0 && id <= 2147483647 ? id : undefined;
}

function authUser(res: Response): AuthUser {
    return res.locals.auth as AuthUser;
}

function mutationError(res: Response, result: "forbidden" | "not-found") {
    if (result === "forbidden") {
        res.status(403).json({ error: "Нет доступа к карточке" });
    } else {
        res.status(404).json({ error: "Карточка не найдена" });
    }
}

export async function getCards(req: Request, res: Response) {
    const value = req.query.hideDone;
    if (value !== undefined && value !== "true" && value !== "false") {
        res.status(400).json({ error: "hideDone должен быть true или false" });
        return;
    }
    res.json(await getAllCards(value === "true"));
}

export async function postCard(req: Request, res: Response) {
    const newCard = await createCard(req.body.title, authUser(res));
    res.status(201).json(newCard);
}

export async function removeCard(req: Request, res: Response) {
    const id = parseCardId(req.params.id);
    if (id === undefined) {
        res.status(400).json({ error: "Некорректный идентификатор карточки" });
        return;
    }
    const result = await deleteCard(id, authUser(res));
    if (result !== "deleted") { mutationError(res, result); return; }
    res.status(204).end();
}

export async function markCardDone(req: Request<{ id: string }>, res: Response) {
    const id = parseCardId(req.params.id);
    if (id === undefined) {
        res.status(400).json({ error: "Некорректный идентификатор карточки" });
        return;
    }
    const result = await setCardDone(id, req.body.isDone, authUser(res));
    if (result.kind !== "updated") { mutationError(res, result.kind); return; }
    res.status(200).json(result.card);
}

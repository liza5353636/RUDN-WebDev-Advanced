import { createCard, deleteCard, getAllCards } from "../services/cards.service.ts";
import type { Request, Response } from "express";

export async function getCards(req: Request, res: Response) {
    const ourCards = await getAllCards();
    
    res.json(ourCards);
}

export async function postCard(req: Request, res: Response) {
    const title = req.body.title;
    const newCard = await createCard(title);

    res.status(201).json(newCard);
}

export async function removeCard(req: Request, res: Response) {
    const id = req.params.id;
    if (typeof id !== "string" || !(await deleteCard(id))) {
        res.status(404).json({ error: "Карточка не найдена" });
        return;
    }
    res.status(204).end();
}
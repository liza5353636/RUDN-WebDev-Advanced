import { Router } from "express";
import {
    getCards,
    postCard,
    removeCard
} from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", getCards);
cardsRouter.post("/", validateNewCard, postCard);
cardsRouter.delete("/:id", removeCard);

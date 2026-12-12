import { validateCardDone } from "../middleware/validateCardDone.ts";
import { Router } from "express";
import {
    getCards,
    postCard,
    removeCard,
    markCardDone
} from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", getCards);
cardsRouter.post("/", validateNewCard, postCard);
cardsRouter.delete("/:id", removeCard);


cardsRouter.patch("/:id/done", validateCardDone, markCardDone);

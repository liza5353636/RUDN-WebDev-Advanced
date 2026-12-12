import { requireAuth } from "../middleware/requireAuth.ts";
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
cardsRouter.post("/", requireAuth, validateNewCard, postCard);
cardsRouter.delete("/:id", requireAuth, removeCard);


cardsRouter.patch("/:id/done", requireAuth, validateCardDone, markCardDone);

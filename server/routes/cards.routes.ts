import { Router } from "express";
import {
    getCards,
    postCard,
    removeCard
} from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", getCards);
cardsRouter.post("/", checkCard, postCard);
cardsRouter.delete("/:id", removeCard);

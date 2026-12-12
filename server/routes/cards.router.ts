import { Router } from "express";
import { getCards, postCard, removeCard } from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";

export const cardsRouter = Router();

cardsRouter.get('/cards', getCards);

cardsRouter.post(
    '/cards', 
    checkCard,
    postCard
);

cardsRouter.delete('/cards/:id', removeCard);
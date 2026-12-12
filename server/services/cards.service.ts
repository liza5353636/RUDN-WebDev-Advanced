import { randomUUID } from "node:crypto";
import type { Card } from "../types/card.ts";

let cards: Card[] = [
    {
        "id": "1",
        "title": "Спроектировать структуру доски",
        "isDone": true,
        "isUrgent": false
    },
    {
        "id": "2",
        "title": "Подключить доску к серверу",
        "isDone": false,
        "isUrgent": true
    },
    {
        "id": "3",
        "title": "Добавить фильтр выполненных карточек",
        "isDone": false,
        "isUrgent": false
    }
];

export async function getAllCards() {
    return cards;
}

export async function createCard(title: string) {
    const newCard: Card = {
        id: randomUUID(),
        title: title,
        isDone: false,
        isUrgent: false
    };

    cards.push(newCard);

    return newCard;
}

export async function deleteCard(id: string) {
    const newCards = cards.filter(card => card.id !== id);
    const isDeleted = newCards.length !== cards.length;
    cards = newCards;
    return isDeleted;
}

export async function setCardDone(id: string, isDone: boolean): Promise<Card | undefined> {
    const card = cards.find(card => card.id === id);
    if (!card) return undefined;
    card.isDone = isDone;
    return card;
}

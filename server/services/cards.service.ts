import * as repository from "../repositories/cards.repository.ts";

// Временно, до темы 6: пока входа нет, все карточки создаёт один и тот же пользователь.
// Это id пользователя из seed.sql — после npm run db:reset он всегда равен 1.
const CURRENT_USER_ID = 1;

export async function getAllCards() {
    return repository.findAll();
}

export async function createCard(title: string) {
    return repository.insert(title, CURRENT_USER_ID);
}

export async function deleteCard(id: string | number) {
    return repository.deleteById(Number(id));
}

export async function setCardDone(id: string | number, isDone: boolean) {
    return repository.updateDone(Number(id), isDone);
}

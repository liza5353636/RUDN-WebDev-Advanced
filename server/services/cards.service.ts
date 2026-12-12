import * as repository from "../repositories/cards.repository.ts";
import type { AuthUser } from "../types/user.ts";
import type { Card } from "../types/card.ts";

type Access = "allowed" | "forbidden" | "not-found";
type MutationResult = "deleted" | "forbidden" | "not-found";
type DoneResult = { kind: "updated"; card: Card } | { kind: "forbidden" | "not-found" };

export async function getAllCards(hideDone = false) {
    return repository.findAll(hideDone);
}

export async function createCard(title: string, user: AuthUser) {
    return repository.insert(title, user.id);
}

async function checkAccess(id: number, user: AuthUser): Promise<Access> {
    const ownerId = await repository.findOwnerId(id);
    if (ownerId === undefined) return "not-found";
    return ownerId === user.id || user.role === "moderator" ? "allowed" : "forbidden";
}

export async function deleteCard(id: number, user: AuthUser): Promise<MutationResult> {
    const access = await checkAccess(id, user);
    if (access !== "allowed") return access;
    return await repository.deleteById(id) ? "deleted" : "not-found";
}

export async function setCardDone(id: number, isDone: boolean, user: AuthUser): Promise<DoneResult> {
    const access = await checkAccess(id, user);
    if (access !== "allowed") return { kind: access };
    const card = await repository.updateDone(id, isDone);
    return card ? { kind: "updated", card } : { kind: "not-found" };
}

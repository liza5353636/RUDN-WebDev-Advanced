import { createToken } from "../token.ts";
import bcrypt from "bcryptjs";
import * as usersRepository from "../repositories/users.repository.ts";
import type { User } from "../types/user.ts";

export async function register(email: string, displayName: string, password: string): Promise<User | null> {
    const passwordHash = await bcrypt.hash(password, 10);
    return usersRepository.insert(email, displayName, passwordHash);
}

export async function login(email: string, password: string): Promise<{ user: User; token: string } | null> {
    if (Buffer.byteLength(password, "utf8") > 72) return null;
    const found = await usersRepository.findByEmailWithHash(email);
    // Для неизвестной почты тоже выполняем bcrypt, чтобы ответы были похожи по времени.
    const hash = found?.passwordHash ?? "$2b$10$KVTX3/0jzl3qkiKA3Fhi7.GfU7kV.7eqK5iCK2hgsx6ipWSLZNKXe";
    const matches = await bcrypt.compare(password, hash);
    if (!found || !matches) return null;
    return { user: found.user, token: createToken(found.user) };
}

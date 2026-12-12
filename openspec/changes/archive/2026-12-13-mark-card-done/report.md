# Отчёт о работе с агентом: отметка выполнения карточки

**Ветка:** feature/mark-card-done · **Коммитов:** 4 · **Период:** 2026-12-12 — 2026-12-13

| Шаг | Что сделал агент | Что я правил руками и почему |
| --- | --- | --- |
| 1.1 | Добавил `setCardDone` в сервис, `markCardDone` в контроллер, middleware `validateCardDone` (проверка isDone: boolean), PATCH-роут `/cards/:id/done` | |
| 2.1 | Добавил `updateCardDone` в `client/src/api/cards.ts`, подключил чекбокс в `BoardCard` с обновлением кэша через QueryClient, передал `id` через `BoardColumn` | |
| — | Создал OpenSpec-документы: `proposal.md`, `spec.md`, `design.md`, `tasks.md` | |

## Что осталось незакрытым

Невыполненных шагов и известных проблем нет.
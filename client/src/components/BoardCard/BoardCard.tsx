import { useQueryClient } from "@tanstack/react-query";
import { updateCardDone } from "../../api/cards";
import type { Card } from "../../types/card";
import { useState } from "react";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete: () => Promise<void>;
};

export function BoardCard({ id, title, isDone, onDelete }: BoardCardProps) {
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function toggleDone(value: boolean) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const updated = await updateCardDone(id, value);
      queryClient.setQueryData<Card[]>(["cards"], old =>
        old?.map(card => card.id === id ? updated : card)
      );
      await queryClient.invalidateQueries({ queryKey: ["cards"] });
    } catch {
      setError("Не удалось изменить отметку карточки");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (busy || !window.confirm("Удалить карточку?")) return;
    setBusy(true);
    setError("");
    try {
      await onDelete();
    } catch {
      setError("Не удалось удалить карточку");
      setBusy(false);
    }
  }

  return (
    <div className={styles.card}>
      <label>
        <input type="checkbox" checked={isDone} disabled={busy}
          onChange={event => void toggleDone(event.target.checked)}
          aria-label={"Выполнена карточка: " + title} />
        {" "}<span className={isDone ? styles.doneTitle : undefined}>{title}</span>
      </label>
      <button type="button" className={styles.deleteButton} disabled={busy}
        onClick={remove} aria-label={"Удалить карточку: " + title}>
        Удалить
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

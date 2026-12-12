import { useState } from "react";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone: boolean;
  onDelete: () => Promise<void>;
};

export function BoardCard({ title, isDone, onDelete }: BoardCardProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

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
      <span className={isDone ? styles.doneTitle : undefined}>{title}</span>
      <button type="button" className={styles.deleteButton} disabled={busy}
        onClick={remove} aria-label={"Удалить карточку: " + title}>
        Удалить
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

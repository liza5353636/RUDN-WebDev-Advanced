import { useState } from "react";
import styles from "./NewCardForm.module.css";

type Props = {
  onAdd: (title: string) => Promise<void>;
};

export function NewCardForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function addCard() {
    if (busy || !title.trim()) return;

    setBusy(true);
    setError("");

    try {
      await onAdd(title);
      setTitle("");
    } catch {
      setError("Не удалось добавить карточку");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className={styles.form}>
        <input
          className={styles.input}
          placeholder="Название карточки"
          value={title}
          disabled={busy}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button
          className={styles.button}
          type="button"
          disabled={busy || !title.trim()}
          onClick={addCard}
        >
          Добавить
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

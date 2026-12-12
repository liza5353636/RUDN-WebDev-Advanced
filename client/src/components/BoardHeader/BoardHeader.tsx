import { useBoardFiltersStore } from "../../stores/useBoardFiltersStore";
import styles from "./BoardHeader.module.css";

export function BoardHeader() {
  const hideDone = useBoardFiltersStore(s => s.hideDone);
  const setHideDone = useBoardFiltersStore(s => s.setHideDone);
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Канбан-доска</h1>
      <div className={styles.controls}>
        <label>
          <input type="checkbox" checked={hideDone}
            onChange={event => setHideDone(event.target.checked)} />
          {" "}Скрыть выполненные
        </label>
      </div>
    </header>
  );
}

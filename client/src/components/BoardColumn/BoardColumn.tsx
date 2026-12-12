import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
  onDelete: (id: string) => Promise<void>;
};

export function BoardColumn(props: Props) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {props.cards.map((card) => (
          <BoardCard id={card.id} onDelete={() => props.onDelete(card.id)}
            key={card.id}
            title={card.title}
            isDone={card.isDone}
          />
        ))}
      </div>
    </section>
  );
}

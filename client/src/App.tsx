import { useBoardFiltersStore } from "./stores/useBoardFiltersStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { fetchCards, createCard, deleteCard } from "./api/cards";
import styles from "./App.module.css";

function App() {
  const hideDone = useBoardFiltersStore(s => s.hideDone);
  const queryClient = useQueryClient();

  const { data: cards = [], isError } = useQuery({
    queryKey: ["cards", hideDone],
    queryFn: () => fetchCards(hideDone),
  });

  async function addCard(title: string) {
    await createCard(title);
    await queryClient.invalidateQueries({
      queryKey: ["cards"],
    });
  }

  async function removeCard(id: string) {
    await deleteCard(id);
    await queryClient.invalidateQueries({ queryKey: ["cards"] });
  }

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm onAdd={addCard} />
        {isError && <p>Не удалось загрузить карточки</p>}
        <div className={styles.columns}>
          <BoardColumn cards={cards} onDelete={removeCard} />
        </div>
      </main>
    </div>
  );
}

export default App;

import { useEffect } from "react";
import { useCounterStore } from "./store/counterStore";
import { usePostStore } from "./store/postStore";

function App() {
  // const {count , decrement, increment} = useCounterStore.getState()   // De esta manera no se actualiza el componente, ya que no se subscribe a los cambios del estado. Este metodo es útil para obtener el estado actual sin necesidad de renderizar el componente.
  // const {count, decrement, increment } = useCounterStore((state) => state) // De esta manera el componente se subscribe a los cambios del estado, pero solo se renderiza cuando alguna de las propiedades del objeto cambia. Este metodo es útil para evitar renderizados innecesarios cuando el estado tiene muchas propiedades.
  const { count } = useCounterStore();
  const { posts } = usePostStore();
  const { decrement, increment, multiply } = useCounterStore();
  const { getPosts , clearStore } = usePostStore();
  // Buena Practica: Separar las funciones de las propiedades de useCounterStore

  useEffect(() => {
    getPosts()
  }, [getPosts]);

  return (
    <div>
      App {count} <button onClick={() => increment(1)}>+1</button>
      <button onClick={() => decrement(1)}>-1</button>
      <button onClick={() => multiply(2)}>multiply by 2</button>
      <button onClick={() => clearStore()}>Clear Store</button>
      <h1>Posts: </h1>
      <p>{posts.length} posts</p>
      <p>{posts[0]?.title}</p>
      <p>{JSON.stringify(posts)}</p>
    </div>
  );
}

export default App;

import "./App.css";
import Batsman from "./batsman";
import Counter from "./counter";

function App() {
  function handleClick() {
    alert("I am clicked.");
  }

  return (
    <>
      <h1>Vite + React</h1>

      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button>Click Me</button>
    </>
  );
}

export default App;

import { Suspense } from "react";
import "./App.css";
import Batsman from "./batsman";
import Counter from "./counter";
import User from "./user";
import Friends from "./friends";

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};

function App() {
  const friendsPromise = fetchFriends();
  function handleClick() {
    alert("I am clicked.");
  }

  return (
    <>
      <h1>Vite + React</h1>

      <Suspense fallback={<h3>Loading</h3>}>
        <User fetchUsers={fetchUsers}></User>
      </Suspense>

      <Suspense fallback={<h3>Friends are coming for treat</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>

      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button>Click Me</button>
    </>
  );
}

export default App;

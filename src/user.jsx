import { use } from "react";
import Friends from "./friends";

export default function User({ fetchUsers }) {
  const users = use(fetchUsers);
  console.log(users);
  return (
    <div className="card">
      <h3>Users: {users.length}</h3>
    </div>
  );
}

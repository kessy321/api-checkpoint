import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  // state to store users
  const [users, setUsers] = useState([]);

  // fetch data when page loads
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="users-container">
      {users.map((user) => (
        <div className="user-card" key={user.id}>
          <h2>{user.name}</h2>

          <p>Email: {user.email}</p>

          <p>Phone: {user.phone}</p>

          <p>Website: {user.website}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;
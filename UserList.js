import React, { useEffect, useState } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>User List</h2>
      <ul style={styles.list}>
        {listOfUser.map((user) => (
          <li key={user.id} style={styles.item}>
            <strong>{user.name}</strong> <br />
            <em>{user.email}</em>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    margin: "20px auto",
    width: "90%",
    maxWidth: "600px",
    padding: "20px",
    background: "#f3f3f3",
    borderRadius: "10px",
  },
  title: {
    textAlign: "center",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    background: "#fff",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
};
export default UserList;





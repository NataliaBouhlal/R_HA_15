import React, { useState, useMemo, useCallback } from "react";
import styles from "./UserList.module.css"

const UserList = () => {

  const usersData = [
    { id: 1, name: "Natalia" },
    { id: 2, name: "Alex" },
    { id: 3, name: "Maria" },
    { id: 4, name: "Anvar" },
    { id: 5, name: "Sofiia" },
  ];

  const [filter, setFilter] = useState("");

 
  const filterUsers = useCallback(
    (text) => {
      return usersData.filter((user) =>
        user.name.toLowerCase().includes(text.toLowerCase())
      );
    },
    [usersData]
  );


  const filteredUsers = useMemo(() => filterUsers(filter), [filter, filterUsers]);


  const renderedList = useMemo(() => {
    return filteredUsers.map((user) => <li key={user.id}>{user.name}</li>);
  }, [filteredUsers]);

  return (
    <div className={styles.containerStyle}>
      <h2 className={styles.userlist_title }>Список пользователей</h2>
      <input
      className={styles.userlist_input }
        type="text"
        placeholder="Фильтр по имени"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        
      />
      <ul className={styles.userlist}>
        {filteredUsers.map((user) => (
          <li key={user.id} className={styles.userlist_item}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};


export default React.memo(UserList);
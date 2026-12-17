import { useState } from "react";
import UserList from "./components/UserList";

const UsersApp = () => {
  const [endPoint, setendPoint] = useState("users");

  const handleFetch = () => {
    setendPoint("comments");
  };

  return (
    <>
      <h1>Lista de Usuarios</h1>
      <UserList endPoint={endPoint}></UserList>
      <button onClick={handleFetch}>Aqui llamo a la API</button>
    </>
  );
};

export default UsersApp;

import React from "react";
import { useState } from "react";

// //   const handleClick = (event, p2) => {
// const handleClick = (value) => {
//   value += 1;
//   console.log(value);
// };
// const Button = () => {
//   return (
//     <button onClick={handleClick}>
//       Soy un botton
//     </button>
//   );
// };

const ContadorApp = ({ value }) => {
  const [contador, setContador] = useState(value);
  const handleClick = () => {
    setContador(contador + 1);
  };
  return (
    <>
      <h1>Contador: </h1>
      <p>{contador}</p>
      {/* <Button /> */}
      {/* <button onClick={handleClick}>Soy un botton</button> */}
      <button onClick={handleClick}>Cambiar</button>
    </>
  );
};

export default ContadorApp;

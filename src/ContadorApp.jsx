import React from "react";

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
  const handleClick = () => {
    value += 1;
    console.log(value);
  };
  return (
    <>
      <h1>Contador: </h1>
      <p>{value}</p>
      {/* <Button /> */}
      {/* <button onClick={handleClick}>Soy un botton</button> */}
      <button onClick={handleClick}>Soy el boton 2</button>
    </>
  );
};

export default ContadorApp;

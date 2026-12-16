import { useState } from "react";

const AgregarTarea = () => {
  const [inputValue, setInputValue] = useState("");
  const onInputChange = (event) => {
    setInputValue(event.target.value);
    console.log(inputValue);
  };
  const onSubmit = (event) => {
    event.preventDefault();
    console.log("formularios");
  };
  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Ingresar Tarea..."
        value={inputValue}
        onChange={onInputChange}
      />
    </form>
  );
};

export default AgregarTarea;

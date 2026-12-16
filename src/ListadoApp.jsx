import React from "react";
import { useState } from "react";

const Items = ({ nombre, visto }) => {
  return (
    <li className="rojito">
      {nombre}
      {visto ? "✅" : "⛔"}
      {/* {visto && "✅"} */}
    </li>
  );
};

const ListadoApp = () => {
  let listadoSecciones = [
    { nombre: "Instalaciones", visto: true },
    { nombre: "Uso de vite", visto: true },
    { nombre: "Componentes", visto: true },
    { nombre: "Variables en JSX", visto: true },
    { nombre: "Props", visto: true },
    { nombre: "Eventos", visto: true },
    { nombre: "useState", visto: true },
    { nombre: "Redux", visto: false },
    { nombre: "customHook", visto: false },
  ];
  const [arreglo, setArreglo] = useState(listadoSecciones);

  const addTask = () => {
    // arreglo.push({ nombre: "nuevo", visto: false });
    setArreglo([...arreglo, { nombre: "nuevo", visto: false }]);
    console.log(arreglo);
  };
  console.log(arreglo);
  return (
    <>
      <h1>Listado de Temas del Curso</h1>
      <ol>
        {arreglo.map((item, index) => (
          <Items key={index} nombre={item.nombre} visto={item.visto}></Items>
        ))}
      </ol>
      <button onClick={() => addTask()}>Agregar Tarea</button>
    </>
  );
};

export default ListadoApp;

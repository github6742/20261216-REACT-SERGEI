import React from "react";
import { useState } from "react";
import AgregarTarea from "./components/AgregarTarea";

const Items = ({ nombre, visto }) => {
  return (
    <li>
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
    setArreglo([...arreglo, { nombre: "nuevo", visto: false }]);
  };
  return (
    <>
      <h1>Listado de Temas del Curso</h1>
      <AgregarTarea agregarTarea={setArreglo}></AgregarTarea>
      <ol>
        {arreglo.map((item, index) => (
          <Items key={index} nombre={item.nombre} visto={item.visto}></Items>
        ))}
      </ol>
    </>
  );
};

export default ListadoApp;

import React from "react";
import { useState } from "react";

const Items = ({ nombre, visto }) => {
  return (
    <li>
      {nombre}
      {/* {visto ? "✅" : "⛔"} */}
      {visto && "✅"}
    </li>
  );
};

const ListadoApp = () => {
  return (
    <>
      <h1>Listado de Temas del Curso</h1>
      <ol>
        <Items nombre="Instalaciones" visto={true}></Items>
        <Items nombre="Uso de vite" visto={true}></Items>
        <Items nombre="Componentes" visto={true}></Items>
        <Items nombre="Variables en JSX" visto={true}></Items>
        <Items nombre="Props" visto={true}></Items>
        <Items nombre="Eventos" visto={true}></Items>
        <Items nombre="UseState" visto={true}></Items>
        <Items nombre="Redux" visto={false}></Items>
        <Items nombre="customHooks" visto={false}></Items>
      </ol>
    </>
  );
};

export default ListadoApp;

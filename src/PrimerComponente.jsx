import "./PrimerComponente.css";

import PropTypes from "prop-types";

const string = "Esto es un texto";
const number = 123456;
const array = ["curso de react", "youtube", 4, 1110000];
const boolean = true;
const funcion = () => 1 + 1;
const objeto = { nombre: "curso de react", duracion: 4 };
const fecha = new Date();

const PrimerComponente = ({ titulo, subtitulo = "Seccion" }) => {
  return (
    <>
      {/* <h1>Variables en jsx</h1>
      <h4>Variable tipo string: </h4> <p>{string}</p>
      <h4>Variable tipo number: </h4> <p>{number}</p>
      <h4>Variable tipo array: </h4> <p>{array}</p>
      <h4>Variable tipo boolean: </h4> <p>{boolean}</p>
      <h4>Variable tipo funcion: </h4> <p>{funcion()}</p>
      <h4>Variable tipo objeto: </h4> <p>{JSON.stringify(objeto)}</p>
      <h4>Variable tipo fecha: </h4> <p>{JSON.stringify(fecha)}</p> */}
      <h1>{titulo}</h1>
      <h3>{subtitulo}</h3>
    </>
  );
};

PrimerComponente.PropTypes = {
  titulo: PropTypes.string.isRequired,
  subtitulo: PropTypes.number.isRequired,
};

PrimerComponente.defaultProps = {
  titulo: "Curso de react",
  subtitulo: "99999",
};

export default PrimerComponente;

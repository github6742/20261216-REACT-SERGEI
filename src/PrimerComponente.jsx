import "./PrimerComponente.css";

const string = "Esto es un texto";
const number = 123456;
const array = ["curso de react", "youtube", 4, 1110000];
const boolean = true;
const funcion = () => 1 + 1;
const objeto = { nombre: "curso de react", duracion: 4 };
const fecha = new Date();

const PrimerComponente = () => {
  return (
    <>
      <h1>Variables en jsx</h1>
      <h4>Variable tipo string: </h4> <p>{string}</p>
      <h4>Variable tipo number: </h4> <p>{number}</p>
      <h4>Variable tipo array: </h4> <p>{array}</p>
      <h4>Variable tipo boolean: </h4> <p>{boolean}</p>
      <h4>Variable tipo funcion: </h4> <p>{funcion()}</p>
      <h4>Variable tipo objeto: </h4> <p>{JSON.stringify(objeto)}</p>
      <h4>Variable tipo fecha: </h4> <p>{JSON.stringify(fecha)}</p>
    </>
  );
};

export default PrimerComponente;

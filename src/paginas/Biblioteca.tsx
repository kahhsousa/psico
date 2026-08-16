import estilos from "./Biblioteca.module.css";
import type { Categoria } from "../tipos/Categoria";
import { Link } from "react-router-dom";

import {
  FaBrain,
  FaHeart,
  FaPills,
  FaHome,
  FaHeartbeat,
  FaRocket,
  FaFire,
  FaUsers,
} from "react-icons/fa";

const categorias: Categoria[] = [
  {
    id: 1,
    nome: "Depressão",
    classe: estilos.depressao,
    icone: <FaBrain size={22} />,
    rota: "/Depressao",
  },
  {
    id: 2,
    nome: "Ansiedade",
    classe: estilos.ansiedade,
    icone: <FaHeart size={22} />,
    rota: "/Ansiedade",
  },
  {
    id: 3,
    nome: "Drogas",
    classe: estilos.drogas,
    icone: <FaPills size={22} />,
    rota: "/Drogas",
  },
  {
    id: 4,
    nome: "Família",
    classe: estilos.familia,
    icone: <FaHome size={22} />,
    rota: "/Familia",
  },
  {
    id: 5,
    nome: "Saúde",
    classe: estilos.saude,
    icone: <FaHeartbeat size={22} />,
    rota: "/Saude",
  },
  {
    id: 6,
    nome: "Futuro",
    classe: estilos.futuro,
    icone: <FaRocket size={22} />,
    rota: "/Futuro",
  },
  {
    id: 7,
    nome: "Raiva",
    classe: estilos.raiva,
    icone: <FaFire size={22} />,
    rota: "/Raiva",
  },
  {
    id: 8,
    nome: "Bullying",
    classe: estilos.bullying,
    icone: <FaUsers size={22} />,
    rota: "/Bullying",
  },
];

export function Biblioteca() {
  return (
    <section className={estilos.biblioteca}>

      <div className={estilos.formaSuperior}></div>
      <div className={estilos.formaInferior}></div>

      <h2 className={estilos.titulo}>
        Biblioteca de Conteúdos
      </h2>
<div className={estilos.grid}>

  {/* Percorre todas as categorias */}
  {categorias.map((categoria) => (
    
    <Link
      key={categoria.id} // Identifica o card
      to={categoria.rota} // Define a rota
      className={`${estilos.card} ${categoria.classe}`} // Define os estilos
    >

      {/* Mostra o ícone */}
      <div className={estilos.bolinha}>
        {categoria.icone}
      </div>

      {/* Mostra o nome */}
      <span className={estilos.nome}>
        {categoria.nome}
      </span>

    </Link>
  ))}
</div>

    </section>
  );
}
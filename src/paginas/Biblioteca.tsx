import estilos from "./Biblioteca.module.css";
import type { Categoria } from "../tipos/Categoria";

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
  },
  {
    id: 2,
    nome: "Ansiedade",
    classe: estilos.ansiedade,
    icone: <FaHeart size={22} />,
  },
  {
    id: 3,
    nome: "Drogas",
    classe: estilos.drogas,
    icone: <FaPills size={22} />,
  },
  {
    id: 4,
    nome: "Família",
    classe: estilos.familia,
    icone: <FaHome size={22} />,
  },
  {
    id: 5,
    nome: "Saúde",
    classe: estilos.saude,
    icone: <FaHeartbeat size={22} />,
  },
  {
    id: 6,
    nome: "Futuro",
    classe: estilos.futuro,
    icone: <FaRocket size={22} />,
  },
  {
    id: 7,
    nome: "Raiva",
    classe: estilos.raiva,
    icone: <FaFire size={22} />,
  },
  {
    id: 8,
    nome: "Bullying",
    classe: estilos.bullying,
    icone: <FaUsers size={22} />,
  },
];

export function Biblioteca() {
  return (
    
    <section className={estilos.biblioteca}>
          <div className={estilos.formaSuperior}></div>
      <div className={estilos.formaInferior}></div>
      <h2 className={estilos.titulo}>Biblioteca de Conteúdos</h2>
      

      <div className={estilos.grid}>
        {categorias.map((categoria) => (
          <div
            key={categoria.id}
            className={`${estilos.card} ${categoria.classe}`}
          >
            <div className={estilos.bolinha}>
              {categoria.icone}
            </div>
            

            <span className={estilos.nome}>
              {categoria.nome}
            </span>
          
          </div>
          
          
        ))}
      </div>
    </section>
  );
}
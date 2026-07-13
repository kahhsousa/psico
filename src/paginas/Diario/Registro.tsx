import estilos from "./Registro.module.css";

import { FaSearch } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa6";

export function Registro() {

    const registros = [
        {
            id: 1,
            humor: "😊",
            titulo: "Um dia produtivo",
            descricao: "Consegui estudar bastante hoje e avançar no projeto do TCC.",
            data: "11/07/2026",
            hora: "15:30",
            tags: ["Estudos", "Trabalho"]
        },
        {
            id: 2,
            humor: "😁",
            titulo: "Gratidão e felicidade",
            descricao: "Passei um tempo muito bom com minha família hoje.",
            data: "10/07/2026",
            hora: "21:10",
            tags: ["Família", "Amigos"]
        },
        {
            id: 3,
            humor: "😔",
            titulo: "Dia cansativo",
            descricao: "Muitas tarefas e pouco tempo para descansar.",
            data: "09/07/2026",
            hora: "18:45",
            tags: ["Trabalho"]
        }
    ];

    return (

        <div className={estilos.container}>

            <h1>Meus Registros</h1>

            <p>
                Confira todos os seus registros e acompanhe sua jornada.
            </p>

            <div className={estilos.filtros}>

                <div className={estilos.busca}>

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Buscar registro..."
                    />

                </div>

                <select>

                    <option>Todos os humores</option>

                </select>

                <select>

                    <option>Mais recentes</option>

                </select>

            </div>

            <div className={estilos.lista}>

                {registros.map((registro) => (

                    <div
                        key={registro.id}
                        className={estilos.card}
                    >

                        <div className={estilos.emoji}>
                            {registro.humor}
                        </div>

                        <div className={estilos.informacoes}>

                            <h3>{registro.titulo}</h3>

                            <p>{registro.descricao}</p>

                            <div className={estilos.tags}>

                                {registro.tags.map((tag) => (

                                    <span key={tag}>
                                        {tag}
                                    </span>

                                ))}

                            </div>

                        </div>

                        <div className={estilos.data}>

                            <span>{registro.data}</span>

                            <span>{registro.hora}</span>

                        </div>

                        <FaChevronRight className={estilos.seta}/>

                    </div>

                ))}

            </div>

            <div className={estilos.paginacao}>

                <button>{"<"}</button>

                <button className={estilos.ativo}>1</button>

                <button>2</button>

                <button>3</button>

                <button>{">"}</button>

            </div>

        </div>

    );

}
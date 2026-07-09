import estilos from './Profissionais.module.css'
import { useState } from 'react'
import { profissionais } from '../componentes/DadosProfissionais'
import { Link } from 'react-router-dom'
import { AiFillCaretRight } from "react-icons/ai"


export function Profissionais() {

    /*Esse negócio com o number no final serve para dizer que a variável vai armazenar 
    um número (que é o id de cada profissional) ou vazio (nenhum profissional aberto)
    e null é também o estado inicial, ou seja, quando a página é carregada, nenhum profissional
    está aberto*/
    const [profissionalAberto, setProfissionalAberto] = useState<number | null>(null);

    return (
        <main className={estilos.conteiner}>

            <div className={estilos.cabecalho}>
                <h1 className={estilos.titulo}>Profissionais da Região</h1>

                <Link
                    className={estilos.link}
                    to={"/profiRegiao"}
                >
                    <AiFillCaretRight />
                </Link>
            </div>

            <h2 className={estilos.subtitulo}>Entendendo cada profissional</h2>
            <h2 className={estilos.subtitulo}>Quem procurar? </h2>

            <div className={estilos.resumos}>

                {profissionais.map((profissional) => (

                    //esta parte é onde as informações definidas em DadosProfissionais.tsx vão ser exibidas
                    <div
                        className={estilos.resumo}
                        key={profissional.id}
                    >
                        <h3 className={estilos.nome}>{profissional.nome}</h3>

                        <p className={estilos.indicacao}>
                            <strong>Indicação:</strong>{" "}
                            {profissional.indicacao}
                        </p>

                        <button
                            className={estilos.mais}
                            onClick={() =>
                                setProfissionalAberto(
                                    profissionalAberto === profissional.id
                                        ? null
                                        : profissional.id
                                )
                            }
                        > Clique para saber mais
                        </button>

                    </div>

                ))}

            </div>

            <div className={estilos.formaSuperior}></div>
            <div className={estilos.formaInferior}></div>

            <div className={estilos.detalhes}>

                {profissionais
                    .filter(
                        (profissional) =>
                            profissional.id === profissionalAberto
                    )
                    .map((profissional) => (
                        <div
                            className={estilos.cardDetalhado}
                            key={profissional.id}
                        >
                            <h3 className={estilos.nome}>{profissional.nome}</h3>

                            <p className={estilos.descricao}>{profissional.descricao}</p>

                            <p className={estilos.procurar}>
                                <strong>Quando procurar:</strong>{" "}
                                {profissional.quandoProcurar}
                            </p>
                        </div>
                    ))}

            </div>

        </main>
    )
}
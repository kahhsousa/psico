import { useState } from "react";
import estilos from "./Ansiedade.module.css";
import { FaLink } from "react-icons/fa";
import type { Pergunta } from "../../tipos/Pergunta";

export function Ansiedade() {

    // Guarda o ID da pergunta cuja resposta está aberta
    const [respostaAberta, setRespostaAberta] = useState(1);

    // Lista de perguntas e respostas
    // Pergunta[] significa que este é um array
    // formado por objetos do tipo Pergunta
    const perguntas: Pergunta[] = [
        {
            id: 1,
            pergunta: "O que é ansiedade?",
            resposta: `A ansiedade é uma reação natural do corpo diante de situações que causam preocupação, medo ou insegurança. Ela pode acontecer antes de uma prova, uma apresentação ou uma situação nova.

Porém, quando a ansiedade aparece com muita frequência ou começa a atrapalhar a rotina, os estudos, os relacionamentos ou outras atividades, é importante conversar com um adulto de confiança ou buscar ajuda de um profissional da saúde.`
        },

        {
            id: 2,
            pergunta: "Como posso controlar a ansiedade?",
            resposta: `Algumas atitudes podem ajudar a lidar melhor com a ansiedade, como organizar sua rotina, dormir bem, praticar atividades físicas, reservar momentos para descansar e conversar sobre o que você está sentindo com alguém de confiança.

Também é importante lembrar que cada pessoa lida com a ansiedade de uma maneira diferente. Se ela estiver atrapalhando sua vida, procure ajuda de um profissional da saúde.`
        }
    ];

    return (
        <main className={estilos.conteudo}>

            {/* Bolha decorativa da direita */}
            <div className={estilos.bolhaDireita}></div>

            {/* Bolha decorativa da esquerda */}
            <div className={estilos.bolhaEsquerda}></div>

            {/* Título principal */}
            <h1>Biblioteca de Conteúdos</h1>

            {/* Card principal */}
            <section className={estilos.card}>

                {/* Área das perguntas */}
                <div className={estilos.perguntas}>

                    {/* Título da categoria */}
                    <div className={estilos.tituloCategoria}>

                        {/* Ícone da categoria */}
                        <div className={estilos.iconeCategoria}>
                            <FaLink />
                        </div>

                        {/* Nome da categoria */}
                        <h2>Ansiedade</h2>

                    </div>

                    {/* 
                        map() passa por todas as perguntas do
                         array e, para cada uma, cria o <p>
                          mostrando o ID e o texto daquela pergunta.
                    */}
                    {perguntas.map((perguntaAtual) => (

                        <div
                            className={estilos.pergunta}
                            key={perguntaAtual.id}
                        >

                            {/* Mostra o número e o texto da pergunta */}
                            <p>
                                {perguntaAtual.id}. {perguntaAtual.pergunta}
                            </p>

                            {/* Botão para selecionar a pergunta */}
                            <button
                                className={estilos.botaoResposta}
                                onClick={() =>
                                    setRespostaAberta(perguntaAtual.id)
                                }
                            >
                                Ver resposta
                            </button>

                        </div>

                    ))}

                </div>

                {/* Linha divisória */}
                <div className={estilos.divisoria}></div>

                {/* Área da resposta */}
                <div className={estilos.resposta}>

                    {/* Mostra o número da pergunta selecionada */}
                    <h3>
                        {respostaAberta}. Resposta:
                    </h3>

                    {/* 
                        "Pegue o ID da pergunta que você está analisando 
                        e veja se ele é igual ao ID da pergunta que o
                         usuário clicou para ver a resposta. Se for 
                         igual, pegue o elemento resposta dela e retorne."
                    */}
                    <p>
                        {
                            perguntas.find(
                                (perguntaAtual) =>
                                    perguntaAtual.id === respostaAberta
                            )?.resposta
                        }
                    </p>

                </div>

            </section>

        </main>
    );
}
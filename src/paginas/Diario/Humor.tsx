import estilos from "./Humor.module.css";

export function Humor() {

    return (

        <div className={estilos.container}>

            <h1>Acompanhamento de Humor</h1>

            <p>
                Visualize seus padrões emocionais ao longo do tempo.
            </p>

            <div className={estilos.resumo}>

                <div className={estilos.cardResumo}>
                    <span className={estilos.emoji}>😊</span>

                    <h3>Humor médio</h3>

                    <h2>Calmo</h2>

                    <span>3.8 / 5</span>
                </div>

                <div className={estilos.cardResumo}>
                    <span className={estilos.emoji}>😁</span>

                    <h3>Melhor dia</h3>

                    <h2>Feliz</h2>

                    <span>09/07/2026</span>
                </div>

                <div className={estilos.cardResumo}>
                    <span className={estilos.emoji}>😔</span>

                    <h3>Dia mais difícil</h3>

                    <h2>Ansioso</h2>

                    <span>08/07/2026</span>
                </div>

                <div className={estilos.cardResumo}>
                    <h3>Registros</h3>

                    <h2>7</h2>

                    <span>esta semana</span>
                </div>

            </div>

            <div className={estilos.graficos}>

                <div className={estilos.cardGrafico}>

                    <h3>Evolução do humor</h3>

                    <div className={estilos.grafico}>

                        Aqui ficará o gráfico

                    </div>

                </div>

                <div className={estilos.cardGrafico}>

                    <h3>Distribuição do humor</h3>

                    <div className={estilos.grafico}>

                        Aqui ficará o gráfico

                    </div>

                </div>

            </div>

            <div className={estilos.insights}>

                <h3>💡 Insights</h3>

                <p>

                    Você apresentou mais dias positivos esta semana.

                    Continue assim!

                </p>

                <p>

                    Seu humor melhora nos finais de semana.

                </p>

            </div>

        </div>

    );

}
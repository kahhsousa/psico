import estilos from "./NovoRegistro.module.css";

export function NovoRegistro() {
    return (
        <section className={estilos.container}>

            <div className={estilos.cabecalho}>
                <h1>Novo Registro</h1>
                <p>
                    Registre seus sentimentos, pensamentos e acontecimentos do seu dia.
                </p>
            </div>

            <div className={estilos.grid}>

                {/* COLUNA ESQUERDA */}

                <div className={estilos.esquerda}>

                    <div className={estilos.card}>

                        <h3>Como você está se sentindo?</h3>

                        <div className={estilos.humores}>
                            <button>😊<span>Feliz</span></button>
                            <button>🙂<span>Calmo</span></button>
                            <button>😐<span>Neutro</span></button>
                            <button>😢<span>Triste</span></button>
                            <button>😰<span>Ansioso</span></button>
                            <button>😡<span>Irritado</span></button>

                        </div>

                    </div>

                    <div className={estilos.card}>
                        <label>Título do registro</label>
                        <input
                            type="text"
                            placeholder="Ex.: Um dia produtivo"
                        />

                        <label>Escreva sobre seu dia</label>
                        <textarea
                            rows={9}
                            placeholder="Conte como foi seu dia..."
                        />

                    </div>

                </div>

                {/* COLUNA DIREITA */}

                <div className={estilos.direita}>
                    <div className={estilos.card}>
                        <h3>Detalhes do registro</h3>
                        <div className={estilos.linha}>
                            <div>
                                <label>Data</label>
                                <input type="date" />
                            </div>
                            <div>
                                <label>Hora</label>
                                <input type="time" />

                            </div>

                        </div>

                        <label>Tags</label>

                        <select>

                            <option>Estudos</option>

                            <option>Família</option>

                            <option>Saúde</option>

                        </select>

                        <label>Imagem (opcional)</label>

                        <input type="file" />

                        <button className={estilos.botao}>
                            Salvar Registro
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}
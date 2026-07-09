import estilos from "./Home.module.css";

export function Home() {
  return (
    <main className={estilos.container}>
      <section className={estilos.conteudo}>
        <h1 className={estilos.titulo}>
          Bem-vindo(a) ao Psico-Acessível
        </h1>

        <p className={estilos.texto}>
          Sua plataforma de apoio psicológico, acolhimento e informação.
        </p>

        <p className={estilos.texto}>
          Explore os recursos no menu e aproveite a experiência.
        </p>
         <div className={estilos.formaSuperior}></div>
      <div className={estilos.formaInferior}></div>

        <div className={estilos.bolinhas}>
          <span className={estilos.amarela}></span>
          <span className={estilos.lilas}></span>
          <span className={estilos.azul}></span>
          <span className={estilos.amarela}></span>
          <span className={estilos.lilas}></span>
          <span className={estilos.azul}></span>
          <span className={estilos.amarela}></span>
          <span className={estilos.lilas}></span>
          <span className={estilos.azul}></span>
          <span className={estilos.amarela}></span>
          <span className={estilos.lilas}></span>
          <span className={estilos.azul}></span>
        </div>
      </section>

     
    </main>
  );
}
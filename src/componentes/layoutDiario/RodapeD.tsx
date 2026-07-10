import estilos from './RodapeD.module.css'

export function RodapeDiario (){
    return (
    <main className={estilos.container}>
      <section className={estilos.conteudo}>
        <h1 className={estilos.titulo}>
          Bem-vindo(a) ao Psico-Acessível
        </h1>

        <p className={estilos.texto}>
          Sua plata de apoio psicológico, e informação.
        </p>

        <p className={estilos.texto}>
          Explore os recursos no menu e aproveite a experiência.
        </p>
         <div className={estilos.formaSuperior}></div>
      <div className={estilos.formaInferior}></div>

      </section>

     
    </main>
  );
}
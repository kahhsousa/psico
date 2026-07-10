import estilos from './NovoRegistro.module.css'

export function NovoRegistro (){
    return (
    <main className={estilos.container}>
      <section className={estilos.conteudo}>
     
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
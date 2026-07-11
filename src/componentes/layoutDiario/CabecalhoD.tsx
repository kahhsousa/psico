import estilos from './CabecalhoD.module.css'
import logo from '../../assets/imagens/logoPsicoAcessivel.png'


export function CabecalhoDiario (){
    return (
      <header className={estilos.container}>

            <div className={estilos.logoContainer}>

                <img
                    src={logo}
                    alt="Logo Psico-Acessível"
                    className={estilos.logo}
                />

                <span className={estilos.nome}>
                    Diário Digital
                </span>

            </div>
            </header>
  );
}
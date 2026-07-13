import estilos from "./CabecalhoD.module.css";

import logo from "../../assets/imagens/logoPsicoAcessivel.png";


import { IoNotificationsOutline } from "react-icons/io5";
import { IoChevronDown } from "react-icons/io5";

export function CabecalhoDiario() {
    return (
        <header className={estilos.container}>

            {/* Lado esquerdo */}
            <div className={estilos.logoContainer}>

                <img
                    src={logo}
                    alt="Logo"
                    className={estilos.logo}
                />

                <h1 className={estilos.nome}>
                    Diário Digital
                </h1>

            </div>

            {/* Lado direito */}
            <div className={estilos.usuario}>

                <IoNotificationsOutline className={estilos.icone} />

                <img
                    alt="Usuário"
                    className={estilos.foto}
                />

                <span className={estilos.nomeUsuario}>
                    Karlene Sousa
                </span>

                <IoChevronDown className={estilos.seta} />

            </div>

        </header>
    );
}

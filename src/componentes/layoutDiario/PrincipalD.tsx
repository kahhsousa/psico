import estilos from "./PrincipalD.module.css";

import { MenuDiario } from "./MenuD";
import { CabecalhoDiario } from "./CabecalhoD";
import { RodapeDiario } from "./RodapeD";
import { Outlet } from "react-router-dom";

export function PrincipalDiario() {
    return (
        <div className={estilos.gridContainer}>

    <aside className={estilos.menu}>
        <MenuDiario />
    </aside>

    <header className={estilos.cabecalho}>
        <CabecalhoDiario />
    </header>

    <main className={estilos.conteudo}>
        <Outlet />
    </main>

    <footer className={estilos.rodape}>
        <RodapeDiario />
    </footer>

</div>
    );
}
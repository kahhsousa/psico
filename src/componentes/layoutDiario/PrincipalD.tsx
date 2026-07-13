// Importa o arquivo de estilos CSS Modules
import estilos from "./PrincipalD.module.css";

// Importa os componentes que compõem o layout fixo
import { MenuDiario } from "./MenuD";
import { CabecalhoDiario } from "./CabecalhoD";

// Outlet renderiza a página correspondente à rota atual
import { Outlet } from "react-router-dom";

export function PrincipalDiario() {
    return (

        // Container principal responsável pela estrutura da página
        <div className={estilos.gridContainer}>

            {/* Menu lateral do Diário */}
            <aside className={estilos.menu}>
                <MenuDiario />
            </aside>

            {/* Cabeçalho fixo que ocupa toda a largura da tela */}
            <header className={estilos.cabecalho}>
                <CabecalhoDiario />
            </header>

            {/* Área onde as páginas serão carregadas */}
            <main className={estilos.conteudo}>
                <Outlet />
            </main>

         
        </div>
    );
}
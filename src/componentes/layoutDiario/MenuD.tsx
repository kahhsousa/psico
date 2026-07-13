import estilos from './MenuD.module.css'
import { Link, useLocation } from 'react-router-dom'
import { MdHome } from "react-icons/md";
import { FaPencil,FaRegFaceGrin } from "react-icons/fa6";
import { VscGear } from "react-icons/vsc";
import { LuBookOpenText } from "react-icons/lu";
import type { IconType } from 'react-icons';

type ItemMenu = {
    icone: IconType
    rota: string
    rotulo: string
}

export function MenuDiario() {

    const location = useLocation()

    const itensMenu: ItemMenu[] = [
        {
            icone: MdHome,
            rota: 'homeDiario',
            rotulo: 'Início'
        },
        {
            icone: FaPencil,
            rota: 'novoRegistro',
            rotulo: 'Novo Registro'
        },
        {
            icone: LuBookOpenText,
            rota: 'registros',
            rotulo: 'Meus Registros'
        },
        {
            icone: FaRegFaceGrin,
            rota: 'humor',
            rotulo: 'Humor'
        },
        {
            icone: VscGear,
            rota: 'configurações',
            rotulo: 'Configurações'
        },
        {
            icone: MdHome,
            rota: '/',
            rotulo: '← Voltar ao Psico-Acessível'
        }
    ]

    return (
           <header className={estilos.container}>
     
<nav className={estilos.menu}>

    {/* Percorre o vetor de itensMenu e cria um Link para cada item */}
    {itensMenu.map((item) => {

        // Verifica se o item do menu corresponde à página atual.
        // Se for a rota "/", compara exatamente.
        // Caso contrário, verifica se a URL contém a rota do item.
        const ativo =
            item.rota === '/'
                ? location.pathname === '/'
                : location.pathname.includes(item.rota)

        return (
            <Link

                // Chave única utilizada pelo React para identificar cada item da lista
                key={item.rota}

                // Define para qual rota o usuário será direcionado ao clicar
                to={item.rota}

                // Aplica a classe "item" e, se a página estiver ativa,
                // adiciona também a classe "ativo"
                className={`${estilos.item} ${ativo ? estilos.ativo : ''}`}
            >

                {/* Renderiza o ícone armazenado no objeto item */}
                <item.icone className={estilos.icone}size={22} />

                {/* Renderiza o texto (rótulo) do item do menu */}
                <span>{item.rotulo}</span>

            </Link>
        )
    })}

</nav>
</header>
        
    )
}

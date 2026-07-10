import estilos from './MenuD.module.css'
import { Link, useLocation } from 'react-router-dom'

type ItemMenu = {
    rota: string
    rotulo: string
}

export function MenuDiario() {

    const location = useLocation()

    const itensMenu: ItemMenu[] = [
        {
            rota: 'homeDiario',
            rotulo: 'Início'
        },
        {
            rota: 'novoRegistro',
            rotulo: 'Novo Registro'
        },
        {
            rota: 'registros',
            rotulo: 'Meus Registros'
        },
        {
            rota: 'humor',
            rotulo: 'Humor'
        },
        {
            rota: 'configuracoes',
            rotulo: 'Configurações'
        },
        {
            rota: '/',
            rotulo: '← Voltar ao Psico-Acessível'
        }
    ]

    return (
     <div className={estilos.titulo}>Diario Digital
        <nav 
        className={estilos.menu}>

            {itensMenu.map((item) => {

                const ativo =
                    item.rota === '/'
                        ? location.pathname === '/'
                        : location.pathname.includes(item.rota)

                return (
                    <Link
                        key={item.rota}
                        to={item.rota}
                        className={`${estilos.item} ${ativo ? estilos.ativo : ''}`}
                    >
                        {item.rotulo}
                    </Link>
                )
            })}
        </nav>
        </div>

    )
}
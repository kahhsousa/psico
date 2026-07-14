import estilos from './Menu.module.css'
import logo from '../../assets/imagens/logoPsicoAcessivel.png'
import { Link, useLocation } from 'react-router-dom'

type ItemMenu = {
    rota: string
    rotulo: string
}

export function Menu() {

    const location = useLocation()

    const itensMenu: ItemMenu[] = [
        {
            rota: '/',
            rotulo: 'Inicial'
        },
        {
            rota: '/biblioteca',
            rotulo: 'Biblioteca de Conteúdos'
        },
        {
            rota: '/oficinas',
            rotulo: 'Oficinas'
        },
        {
            rota: '/profissionais',
            rotulo: 'Profissionais'
        },
        {
            rota: '/sobre',
            rotulo: 'Sobre'
        },
        {
            rota: '/login2',
            rotulo: 'Login'
        },
        {
            rota:'/homeDiario',
            rotulo:'Diario'

        }
    ]

    return (
        <header className={estilos.container}>

            <div className={estilos.logoContainer}>

                <img
                    src={logo}
                    alt="Logo Psico-Acessível"
                    className={estilos.logo}
                />

                <span className={estilos.nome}>
                    Psico-Acessível
                </span>

            </div>

            <nav className={estilos.menu}>
                {itensMenu.map((item) => {

                    const ativo =
                        item.rota === '/'
                            ? location.pathname === '/'
                            : location.pathname.startsWith(item.rota)

                    return (
                        <Link
                            key={item.rota}
                            to={item.rota}
                            className={
                                item.rota === '/login'
                                    ? estilos.botaoLogin
                                    : `${estilos.item} ${ativo ? estilos.ativo : ''}`
                            }
                        >
                            <span>{item.rotulo}</span>
                        </Link>
                    )
                })}
            </nav>

        </header>
    )
}
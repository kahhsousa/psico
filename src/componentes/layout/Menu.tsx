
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
            rota: '/cadastro',
            rotulo: 'Profissionais'
        },
        {
            rota: '/login',
            rotulo: 'Sobre'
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
    {/* Percorre todos os itens do menu */}
    {itensMenu.map((item) => {

        // Verifica se o item atual corresponde à página em que estamos
        const ativo =
            item.rota === '/'
                // Se for a página inicial, verifica se estamos exatamente em "/"
                ? location.pathname === '/'
                // Caso contrário, verifica se a página atual começa com a rota do item
                : location.pathname.startsWith(item.rota)

                    return (
                       <Link
                            // Identifica cada item da lista de forma única
                            key={item.rota}

                            // Define para qual página o usuário será levado ao clicar
                            to={item.rota}

                            // Aplica a classe padrão e, se o item estiver ativo, adiciona a classe "ativo"
                            className={`${estilos.item} ${ativo ? estilos.ativo : ''}`}
                        >
                            {/* Mostra o texto do item do menu */}
                            <span>{item.rotulo}</span>
                        </Link>
                    )
                })}
            </nav>

        </header>
    )
}

import estilos from './Login.module.css'
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImEnter } from 'react-icons/im'
import { FaUserPlus } from 'react-icons/fa'
import { LayoutContexto } from '../contextos/LayoutContexto'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { type TipoUsuario } from '../tipos/Usuario'

// Tipo dos dados do formulário
type FormValues = {
    email: string
    senha: string
}

// Validação do formulário utilizando Zod
const loginSchema = z.object({
    email: z.email({
        message: 'Informe um e-mail válido.'
    }),

    senha: z.string().length(6, {
        message: 'Informe uma senha com 6 caracteres.'
    })
})

export function Login() {

    // Recupera a função que salva o e-mail no Context
    const { setEmailUsuarioContexto } = useContext(LayoutContexto)

    // Controla se o modal está aberto ou fechado
    const [exibirModal, setExibirModal] = useState(false)

    // Armazena a mensagem que será exibida no modal
    const [mensagemModal, setMensagemModal] = useState('')

    // Configuração do React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<FormValues>({
        resolver: zodResolver(loginSchema)
    })

    // Permite navegar entre as páginas
    const navegacao = useNavigate()

    // Objeto para armazenar os dados do usuário
    const dadosUsuario: TipoUsuario = {
        nome: '',
        email: '',
        senha: ''
    }

    // Executada quando o usuário envia o formulário
    const autenticarUsuario = (data: FormValues) => {

        // Salva os dados digitados
        dadosUsuario.email = data.email
        dadosUsuario.senha = data.senha

        // Salva o e-mail no Context
        setEmailUsuarioContexto(dadosUsuario.email)

        // Define a mensagem que aparecerá no modal
        setMensagemModal(
            `E-mail: ${data.email}
Senha: ${data.senha}`
        )

        // Exibe o modal
        setExibirModal(true)
    }

    // Fecha o modal e navega para a Home
    const fecharModal = () => {
        setExibirModal(false)
        navegacao('/')
    }

    // Navega para a tela de cadastro
    const cadastro = () => {
        navegacao('/cadastro')
    }

    return (
        <div className={estilos.conteiner}>

            <h1 className={estilos.titulo}>
                Psico-Acessível
            </h1>

            <div className={estilos.card}>

                <h2 className={estilos.subtitulo}>
                    Login
                </h2>

                {/* Formulário de login */}
                <form
                    className={estilos.formulario}
                    onSubmit={handleSubmit(autenticarUsuario)}
                >

                    {/* Campo de e-mail */}
                    <input
                        {...register('email')}
                        className={estilos.campo}
                        placeholder='E-mail'
                    />

                    {/* Exibe erro do e-mail */}
                    {errors.email &&
                        <p className={estilos.mensagem}>
                            {errors.email.message}
                        </p>
                    }

                    {/* Campo de senha */}
                    <input
                        {...register('senha')}
                        className={estilos.campo}
                        placeholder='Senha'
                        type='password'
                    />

                    {/* Exibe erro da senha */}
                    {errors.senha &&
                        <p className={estilos.mensagem}>
                            {errors.senha.message}
                        </p>
                    }

                    {/* Botão de envio do formulário */}
                    <button
                        type='submit'
                        className={estilos.botao}
                    >
                        <ImEnter className={estilos.icone} />
                        Entrar
                    </button>

                </form>

                {/* Botão para ir para a tela de cadastro */}
                <button
                    className={estilos.novoUsuario}
                    onClick={cadastro}
                >
                    <FaUserPlus className={estilos.icone} />
                    Cadastre-se
                </button>

            </div>

            {/* Modal que exibe os dados digitados */}
            <ModalMensagem
                exibir={exibirModal}
                titulo="Dados informados"
                texto={mensagemModal}
                ocultar={fecharModal}
            />

        </div>
    )
}
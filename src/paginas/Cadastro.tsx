import estilos from './Cadastro.module.css'
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImEnter } from 'react-icons/im'
import { FaUserPlus } from 'react-icons/fa'
import { LayoutContexto } from '../contextos/LayoutContexto'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { type NovoUsuario } from '../tipos/NovoUsuario'

type FormValues = {
    name: string
    email: string
    senha: string
    confirmar: string
}

const loginSchema = z
    .object({
        name: z.string().min(3, {
            message: 'O nome deve ter pelo menos 3 caracteres.'
        }),

        email: z.email({
            message: 'Informe um e-mail válido.'
        }),

        senha: z.string().length(6, {
            message: 'A senha deve ter 6 caracteres.'
        }),

        confirmar: z.string().length(6, {
            message: 'Confirme sua senha.'
        })
    })
    .refine((dados) => dados.senha === dados.confirmar, {
        message: 'As senhas não coincidem.',
        path: ['confirmar']
    })

export function Cadastro() {

    const { setEmailUsuarioContexto } = useContext(LayoutContexto)

    const [exibirModal, setExibirModal] = useState(false)
    const [mensagemModal, setMensagemModal] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<FormValues>({
        resolver: zodResolver(loginSchema)
    })

    const navegacao = useNavigate()

    const dadosUsuario: NovoUsuario = {
        name: '',
        email: '',
        senha: '',
        confirmar: ''
    }

    const autenticarUsuario = (data: FormValues) => {

        dadosUsuario.name = data.name
        dadosUsuario.email = data.email
        dadosUsuario.senha = data.senha
        dadosUsuario.confirmar = data.confirmar

        setEmailUsuarioContexto(dadosUsuario.email)

        setMensagemModal(
`Nome: ${data.name}
E-mail: ${data.email}

Cadastro realizado com sucesso!`
        )

        setExibirModal(true)
    }

    const fecharModal = () => {
        setExibirModal(false)
        navegacao('/')
    }

  

    return (
        <div className={estilos.conteiner}>

            <h1 className={estilos.titulo}>
                Psico-Acessível
            </h1>

            <div className={estilos.card}>

                <h2 className={estilos.subtitulo}>
                    Cadastro
                </h2>

                <form
                    className={estilos.formulario}
                    onSubmit={handleSubmit(autenticarUsuario)}
                >

                    <input
                        {...register('name')}
                        className={estilos.campo}
                        placeholder='Nome'
                    />

                    {errors.name &&
                        <p className={estilos.mensagem}>
                            {errors.name.message}
                        </p>
                    }

                    <input
                        {...register('email')}
                        className={estilos.campo}
                        placeholder='E-mail'
                    />

                    {errors.email &&
                        <p className={estilos.mensagem}>
                            {errors.email.message}
                        </p>
                    }

                    <input
                        {...register('senha')}
                        className={estilos.campo}
                        placeholder='Senha'
                        type='password'
                    />

                    {errors.senha &&
                        <p className={estilos.mensagem}>
                            {errors.senha.message}
                        </p>
                    }

                    <input
                        {...register('confirmar')}
                        className={estilos.campo}
                        placeholder='Confirmar senha'
                        type='password'
                    />

                    {errors.confirmar &&
                        <p className={estilos.mensagem}>
                            {errors.confirmar.message}
                        </p>
                    }

                    <button
                        type='submit'
                        className={estilos.botao}
                    >
                        <ImEnter className={estilos.icone} />
                        Enviar
                    </button>

                </form>

              

            </div>

            <ModalMensagem
                exibir={exibirModal}
                titulo="Cadastro realizado"
                texto={mensagemModal}
                ocultar={fecharModal}
            />

        </div>
    )
}
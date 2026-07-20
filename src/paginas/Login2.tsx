import estilos from './Login.module.css'
import { FcGoogle } from "react-icons/fc";

import { useState } from 'react'

// Importações do Firebase Authentication
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword
} from 'firebase/auth'

// Importações do React Router
import { Link, useNavigate } from 'react-router-dom'

const Login2 = () => {

    // Inicializa o Firebase Authentication
    const auth = getAuth();

    // Hook responsável pela navegação entre páginas
    const navigate = useNavigate();

    // Estados da aplicação

    // Controla quando uma autenticação está em andamento
    const [autenticar, setAutenticar] = useState(false);

    // Armazena o e-mail digitado pelo usuário
    const [email, setEmail] = useState('');

    // Armazena a senha digitada pelo usuário
    const [senha, setSenha] = useState('');

    // Armazena mensagens de erro
    const [error, setError] = useState('');

    // Função responsável pelo login utilizando o Google
    const signInWithGoogle = async () => {

        // Limpa mensagens de erro anteriores
        setError('');

        // Informa que a autenticação começou
        setAutenticar(true);

        try {

            // Abre a janela de login do Google
            const response = await signInWithPopup(
                auth,
                new GoogleAuthProvider()
            );

            // Exibe o UID do usuário no console
            console.log(response.user.uid);

            // Redireciona para a página inicial
            navigate('/');

        } catch (error: any) {

            console.log(error);

            // Exibe mensagem de erro ao usuário
            setError('Não foi possível entrar com o Google.');

        } finally {

            // Finaliza o processo de autenticação
            setAutenticar(false);

        }

    };

    
    // Função responsável pelo login com e-mail e senha

    const signInWithEmail = async () => {

        // Remove mensagens de erro anteriores
        setError('');

        // Verifica se todos os campos foram preenchidos
        if (email.trim() === '' || senha.trim() === '') {

            setError('Preencha todos os campos.');

            return;
        }

        // Inicia a autenticação
        setAutenticar(true);

        try {

            // Realiza o login utilizando o Firebase
            const response = await signInWithEmailAndPassword(
                auth,
                email,
                senha
            );

            // Exibe o UID do usuário no console
            console.log(response.user.uid);

            // Redireciona para a página inicial
            navigate('/');

        } catch (error: any) {

            console.log(error);

            // Traduz os códigos de erro do Firebase
            switch (error.code) {

                case 'auth/invalid-credential':
                    setError('E-mail ou senha incorretos.');
                    break;

                case 'auth/invalid-email':
                    setError('E-mail inválido.');
                    break;

                case 'auth/user-disabled':
                    setError('Usuário desativado.');
                    break;

                case 'auth/too-many-requests':
                    setError('Muitas tentativas. Tente novamente mais tarde.');
                    break;

                default:
                    setError('Erro ao realizar o login.');

            }

        } finally {

            // Finaliza a autenticação
            setAutenticar(false);

        }

    };

    return (

        <div className={estilos.container}>

            <div className={estilos.formContainer}>

                {/* Cabeçalho da página */}
                <div className={estilos.header}>

                    <h3 className={estilos.titulo}>
                        Login
                    </h3>

                    <p className={estilos.subtitulo}>
                        Bem-Vindo de Volta
                    </p>

                </div>

                {/* Campos do formulário */}
                <div className={estilos.formulario}>

                    {/* Campo de e-mail */}
                    <input
                        type="email"
                        placeholder="Email"
                        className={estilos.input}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    {/* Campo de senha */}
                    <input
                        type="password"
                        placeholder="Senha"
                        className={estilos.input}
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                    />
                               {/* Exibe mensagem de erro caso exista */}
                {error && (
                    <div className={estilos.mensagem}>
                        {error}
                    </div>
                )}
    

                {/* Botão para login com e-mail e senha */}
                <div className={estilos.buttonContainer}>

                    <button
                        className={estilos.botaoLogin}
                        onClick={signInWithEmail}
                        disabled={autenticar}
                    >
                        {autenticar ? 'Entrando...' : 'Login'}
                    </button>

                </div>

                </div>
             

        
                {/* Divisor entre os métodos de login */}
                <div className={estilos.divisor}>

                    <div className={estilos.linha}></div>

                    <p className={estilos.textoDivisor}>
                        OU
                    </p>

                </div>

                {/* Botão para login utilizando o Google */}
                <button
                    className={estilos.botaoGoogle}
                    onClick={signInWithGoogle}
                    disabled={autenticar}
                >
                           <FcGoogle />

                    {autenticar ? 'Entrando...' : 'Login com Google'}
                </button>

                {/* Link para a página de cadastro */}
                <div className={estilos.footer}>

                    <p>

                        Não tem conta?

                        <Link
                            to="/cadastro2"
                            className={estilos.link}
                        >
                            Cadastre-se
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

};

export default Login2;
import estilos from './Login.module.css'
import {useState} from 'react'
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

const Login2 = () => {
    //Initialize Firebase authentication
    const auth = getAuth();
    const navigate = useNavigate();
    //State variables for managinh authentication state, password. and error messages
    const [autenticar, setAutenticar] = useState(false)
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [error, setError] = useState('');

    //function to handle sign-in with google
    const signInWithGoogle = async () => {
        setAutenticar(true);

        //use firebase to sign in with google
        signInWithPopup(auth, new GoogleAuthProvider())
        .then(response =>{
            console.log(response.user.uid);
            navigate('/');
        })
        .catch(error => {
            console.log(error);
            setAutenticar(false);
        });
    }
    // function to handle sign in with email and password
    const signInWithEmail = async () => {
        setAutenticar(true);
        setEmail('');

           signInWithEmailAndPassword(auth, email, senha)
           .then(response => {
            console.log(response.user.uid);
            navigate('/');
           })
           .catch(error => {
            console.log(error);
            setError(error.message);
            setAutenticar(false);
           })
    }

  
return (
        <div className={estilos.container}>

            {/* Lado esquerdo */}
            <div className={estilos.left}>
            </div>

            {/* Lado direito */}
            <div className={estilos.right}>

                <div className={estilos.formContainer}>

                    {/* Cabeçalho */}
                    <div className={estilos.header}>
                        <h3 className={estilos.titulo}>Login</h3>

                        <p className={estilos.subtitulo}>
                            Welcome Back! Please enter your details.
                        </p>
                    </div>

                    {/* Campos */}
                    <div className={estilos.inputGroup}>

                        <input
                            type="email"
                            placeholder="Email"
                            className={estilos.input}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Senha"
                            className={estilos.input}
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                        />

                    </div>

                    {/* Botão Login */}
                    <div className={estilos.buttonContainer}>

                        <button
                            className={estilos.botaoLogin}
                            onClick={signInWithEmail}
                            disabled={autenticar}
                        >
                           
                           Login 
                        </button>

                    </div>

                    {/* Mensagem de erro */}
                    {error && (
                        <div className={estilos.erro}>
                            {error}
                        </div>
                    )}

                    {/* Divisor */}
                    <div className={estilos.divisor}>

                        <div className={estilos.linha}></div>

                        <p className={estilos.textoDivisor}>
                            OR
                        </p>

                    </div>

                    {/* Google */}
                    <button
                        className={estilos.botaoGoogle}
                        onClick={signInWithGoogle}
                        disabled={autenticar}
                    >
                        Login com o Google
                    </button>

                </div>

                {/* Cadastro */}
                <div className={estilos.footer}>

                    <p>
                        Não tem Conta?
                        <span className={estilos.link}>
                            <a href="/cadastro2">
                                Cadastre-se
                            </a>
                        </span>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login2;
/*
import estilos from './Login.module.css'
import { useState } from 'react'
import { z } from 'zod'
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword
} from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

// Esquema de validação
const loginSchema = z.object({
    email: z.string().email("Digite um e-mail válido."),
    senha: z
        .string()
        .min(6, "A senha deve ter pelo menos 6 caracteres.")
})

const Login2 = () => {

    const auth = getAuth();
    const navigate = useNavigate();

    const [autenticar, setAutenticar] = useState(false)
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [error, setError] = useState('')

    // Login com Google
    const signInWithGoogle = async () => {

        setAutenticar(true)

        signInWithPopup(auth, new GoogleAuthProvider())
            .then(response => {
                console.log(response.user.uid)
                navigate('/')
            })
            .catch(error => {
                console.log(error)
                setError(error.message)
                setAutenticar(false)
            })
    }

    // Login com Email
    const signInWithEmail = async () => {

        // Limpa mensagens antigas
        setError('')

        // Validação com Zod
        const resultado = loginSchema.safeParse({
            email,
            senha
        })

        if (!resultado.success) {
            setError(resultado.error.issues[0].message)
            return
        }

        setAutenticar(true)

        signInWithEmailAndPassword(auth, email, senha)
            .then(response => {

                console.log(response.user.uid)

                navigate('/')

            })
            .catch(error => {

                console.log(error)

                setError(error.message)

                setAutenticar(false)

            })
    }

    return (
        <div className={estilos.container}>

            <div className={estilos.left}></div>

            <div className={estilos.right}>

                <div className={estilos.formContainer}>

                    <div className={estilos.header}>
                        <h3 className={estilos.titulo}>Login</h3>

                        <p className={estilos.subtitulo}>
                            Welcome Back! Please enter your details.
                        </p>
                    </div>

                    <div className={estilos.inputGroup}>

                        <input
                            type="email"
                            placeholder="Email"
                            className={estilos.input}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className={estilos.input}
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                        />

                    </div>

                    <div className={estilos.buttonContainer}>

                        <button
                            className={estilos.botaoLogin}
                            onClick={signInWithEmail}
                            disabled={autenticar}
                        >
                            Log In With Email and Password
                        </button>

                    </div>

                    {error && (
                        <div className={estilos.erro}>
                            {error}
                        </div>
                    )}

                    <div className={estilos.divisor}>

                        <div className={estilos.linha}></div>

                        <p className={estilos.textoDivisor}>
                            OR
                        </p>

                    </div>

                    <button
                        className={estilos.botaoGoogle}
                        onClick={signInWithGoogle}
                        disabled={autenticar}
                    >
                        Log In With Google
                    </button>

                </div>

                <div className={estilos.footer}>

                    <p>
                        Don't have an account?

                        <span className={estilos.link}>
                            <a href="/signup">
                                Sign Up
                            </a>
                        </span>

                    </p>

                </div>

            </div>

        </div>
    )
}

export default Login2
*/ 
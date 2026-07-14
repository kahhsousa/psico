import { useState } from 'react';
import estilos from './Cadastro2.module.css'
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Cadastro2 = () => {
    // Initialize Firebase authentication and navigation
    const auth = getAuth();
    const navigate = useNavigate();
    
    // State variables for managing authentication state, email, password, confirm password, and error messages
    const [authing, setAuthing] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    // Function to handle sign-up with Google
    const signUpWithGoogle = async () => {
        setAuthing(true);
        
        // Use Firebase to sign up with Google
        signInWithPopup(auth, new GoogleAuthProvider())
            .then(response => {
                console.log(response.user.uid);
                navigate('/');
            })
            .catch(error => {
                console.log(error);
                setAuthing(false);
            });
    };

    // Function to handle sign-up with email and password
    const signUpWithEmail = async () => {
        // Check if passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setAuthing(true);
        setError('');

        // Use Firebase to create a new user with email and password
        createUserWithEmailAndPassword(auth, email, password)
            .then(response => {
                console.log(response.user.uid);
                navigate('/');
            })
            .catch(error => {
                console.log(error);
                setError(error.message);
                setAuthing(false);
            });
    };

    return (
        <div className={estilos.container}>

            {/* Lado esquerdo */}
            <div className={estilos.left}></div>

            {/* Lado direito */}
            <div className={estilos.right}>

                <div className={estilos.formContainer}>

                    {/* Cabeçalho */}
                    <div className={estilos.header}>

                        <h3 className={estilos.titulo}>
                            Cadastro
                        </h3>

                        <p className={estilos.subtitulo}>
                            Welcome! Please enter your information below to begin.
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
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Confirmar"
                            className={estilos.input}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                    </div>

                    {/* Erro */}
                    {error && (
                        <div className={estilos.erro}>
                            {error}
                        </div>
                    )}

                    {/* Botão cadastro */}
                    <div className={estilos.buttonContainer}>

                        <button
                            className={estilos.botaoCadastro}
                            onClick={signUpWithEmail}
                            disabled={authing}
                        >
                            Cadastrar
                        </button>

                    </div>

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
                        onClick={signUpWithGoogle}
                        disabled={authing}
                    >
                        Login com Google
                    </button>

                </div>

                {/* Login */}
                <div className={estilos.footer}>

                    <p>
                        Já possui conta?
                        <span className={estilos.link}>
                            <a href="/login">
                                Login
                            </a>
                        </span>

                    </p>

                </div>

            </div>

        </div>
    )
}

export default Cadastro2;
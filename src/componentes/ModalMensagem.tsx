import estilos from './ModalMensagem.module.css'

// Propriedades recebidas pelo componente
interface ModalMensagemProps {
    exibir: boolean
    titulo: string
    texto: string
    ocultar: () => void
}

export function ModalMensagem({
    exibir,
    titulo,
    texto,
    ocultar
}: ModalMensagemProps) {

    // Se o modal não deve aparecer, não renderiza nada
    if (!exibir) {
        return null
    }

    return (
        <div className={estilos.conteiner}>

            {/* Título do modal */}
            <p className={estilos.titulo}>
                {titulo}
            </p>

            {/* Área onde a mensagem é exibida */}
            <div className={estilos.conteinerMensagem}>
                <p className={estilos.mensagem}>
                    {texto}
                </p>
            </div>

            {/* Fecha o modal ao clicar */}
            <button
                className={estilos.botao}
                onClick={ocultar}
            >
                Fechar
            </button>

        </div>
    )
}
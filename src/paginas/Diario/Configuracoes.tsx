import estilos from "./Configuracoes.module.css";

import {
    MdPerson,
    MdEmail,
    MdLock,
    MdPalette,
    MdLanguage,
    MdNotifications,
    MdCloudUpload,
    MdPrivacyTip,
    MdInfo,
    MdHelp,
    MdChevronRight,
    MdLogout
} from "react-icons/md";

import type { IconType } from "react-icons";

type ItemConfiguracao = {
    icone: IconType;
    titulo: string;
    descricao: string;
};

type SecaoConfiguracao = {
    titulo: string;
    itens: ItemConfiguracao[];
};

export function Configuracoes() {

    const secoes: SecaoConfiguracao[] = [

        {
            titulo: "Conta",

            itens: [
                {
                    icone: MdPerson,
                    titulo: "Nome",
                    descricao: "Karlene Sousa"
                },
                {
                    icone: MdEmail,
                    titulo: "E-mail",
                    descricao: "karlene@email.com"
                },
                {
                    icone: MdLock,
                    titulo: "Senha",
                    descricao: "Alterar senha"
                }
            ]
        },

        {
            titulo: "Preferências",

            itens: [
                {
                    icone: MdPalette,
                    titulo: "Tema",
                    descricao: "Claro"
                },
                {
                    icone: MdLanguage,
                    titulo: "Idioma",
                    descricao: "Português"
                },
                {
                    icone: MdNotifications,
                    titulo: "Notificações",
                    descricao: "Ativadas"
                }
            ]
        },

        {
            titulo: "Dados",

            itens: [
                {
                    icone: MdCloudUpload,
                    titulo: "Exportar Registros",
                    descricao: "Baixar seus registros"
                }
            ]
        },

        {
            titulo: "Privacidade",

            itens: [
                {
                    icone: MdPrivacyTip,
                    titulo: "Privacidade",
                    descricao: "Gerenciar permissões"
                }
            ]
        },

        {
            titulo: "Ajuda",

            itens: [
                {
                    icone: MdHelp,
                    titulo: "Central de Ajuda",
                    descricao: "Perguntas frequentes"
                },
                {
                    icone: MdInfo,
                    titulo: "Sobre",
                    descricao: "Versão 1.0.0"
                }
            ]
        }

    ];

    return (

        <div className={estilos.container}>

            <div className={estilos.cabecalho}>

                <h1>Configurações</h1>

                <p>
                    Gerencie sua conta, preferências e privacidade.
                </p>

            </div>

            {secoes.map((secao) => (

                <section
                    key={secao.titulo}
                    className={estilos.secao}
                >

                    <h2>{secao.titulo}</h2>

                    <div className={estilos.card}>

                        {secao.itens.map((item) => (

                            <button
                                key={item.titulo}
                                className={estilos.item}
                            >

                                <div className={estilos.esquerda}>

                                    <div className={estilos.iconeContainer}>

                                        <item.icone className={estilos.icone} />

                                    </div>

                                    <div>

                                        <h3>{item.titulo}</h3>

                                        <span>{item.descricao}</span>

                                    </div>

                                </div>

                                <MdChevronRight className={estilos.seta} />

                            </button>

                        ))}

                    </div>

                </section>

            ))}

            <button className={estilos.botaoSair}>

                <MdLogout size={22} />

                Sair da Conta

            </button>

        </div>

    );

}
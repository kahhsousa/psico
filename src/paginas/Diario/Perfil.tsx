import estilos from './Perfil.module.css'

export function Perfil (){
    return (
 <main className={estilos.container}>

    <div className={estilos.cabecalho}>

        <h1>Perfil</h1>

        <p>Gerencie suas informações pessoais.</p>

    </div>

    <div className={estilos.cardPerfil}>

        <img />

        <div>

            <h2>Karlene Sousa</h2>

            <p>Membro desde Julho de 2026</p>

            <button>

                Alterar Foto

            </button>

        </div>

    </div>

    <div className={estilos.card}>

        <label>Nome Completo</label>

        <input />

        <label>Email</label>

        <input />

        <label>Data de nascimento</label>

        <input type="date"/>

        <label>Gênero</label>

        <select>

            <option>Feminino</option>

            <option>Masculino</option>

            <option>Prefiro não informar</option>

        </select>

    </div>

    <button>

        Salvar Alterações

    </button>

</main>
  );
}
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Login } from '../paginas/Login'
import { Biblioteca } from '../paginas/Biblioteca'
import { Cadastro } from '../paginas/Cadastro'
import {Home} from '../paginas/Home'
import {Oficinas} from '../paginas/Oficinas'
import {ProfiRegiao} from '../paginas/ProfiRegiao'
import { Profissionais } from '../paginas/Profissionais'
import { Principal } from '../componentes/layout/Principal'
import { Sobre } from '../paginas/Sobre'
import {PrincipalDiario} from '../componentes/layoutDiario/PrincipalD'
import { Registro } from '../paginas/Diario/Registro'
import { NovoRegistro } from '../paginas/Diario/NovoRegistro'
import { Humor } from '../paginas/Diario/Humor'
import { Configuracoes } from '../paginas/Diario/Configuracoes'
import { HomeDiario } from '../paginas/Diario/HomeD'
import { Perfil } from '../paginas/Diario/Perfil'

export function Rotas(){
    return(
        <BrowserRouter>
       <Routes>

    {/* Sem Layout */}
    <Route path="/login" element={<Login />} />
    <Route path="/cadastro" element={<Cadastro />} />

     {/*Layout Diário*/}
    <Route element={<PrincipalDiario />}>
        <Route path="homeDiario" element={<HomeDiario />}/>
        <Route path="humor" element={<Humor />}/>       
        <Route path="registros" element={<Registro />}/>
        <Route path="novoRegistro" element={<NovoRegistro />}/>
        <Route path="perfil" element={<Perfil />}/>
        <Route path="configurações" element={<Configuracoes />}/>



    

    </Route>

    {/* Com Layout */}
    <Route element={<Principal />}>
        <Route path="/" element={<Home />} />
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/oficinas" element={<Oficinas />} />
        <Route path="/profiRegiao" element={<ProfiRegiao />} />
        <Route path="/profissionais" element={<Profissionais />} />
        <Route path="/sobre" element={<Sobre />} />

       


    </Route>

</Routes>       
 </BrowserRouter>
    )

}

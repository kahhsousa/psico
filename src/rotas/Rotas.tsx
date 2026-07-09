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

export function Rotas(){
    return(
        <BrowserRouter>
       <Routes>

    {/* Sem Layout */}
    <Route path="/login" element={<Login />} />
    <Route path="/cadastro" element={<Cadastro />} />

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

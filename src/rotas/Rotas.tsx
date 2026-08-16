import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Biblioteca } from '../paginas/Biblioteca'
import {Home} from '../paginas/Home'
import {Oficinas} from '../paginas/Oficinas'
import {ProfiRegiao} from '../paginas/ProfiRegiao'
import { Profissionais } from '../paginas/Profissionais'
import { Principal } from '../componentes/layout/Principal'
import { Sobre } from '../paginas/Sobre'
import  Ansiedade  from '../paginas/Biblioteca/Ansiedade'

import Login2 from '../paginas/Login2'
import Cadastro2 from '../paginas/Cadastro2'

export function Rotas(){
    return(
        <BrowserRouter>
       <Routes>

    {/* Sem Layout */}
 

    {/* Com Layout */}
    <Route element={<Principal />}>
        <Route path="/" element={<Home />} />
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/oficinas" element={<Oficinas />} />
        <Route path="/profiRegiao" element={<ProfiRegiao />} />
        <Route path="/profissionais" element={<Profissionais />} />
        <Route path="/ansiedade" element={<Ansiedade />} />
        <Route path="/sobre" element={<Sobre />} />
           <Route path="/login2" element={<Login2 />} />
    <Route path="/cadastro2" element={<Cadastro2 />} />

       


    </Route>

</Routes>       
 </BrowserRouter>
    )

}

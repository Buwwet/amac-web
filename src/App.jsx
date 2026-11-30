import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import RutaProtegida from "./components/RutaProtegida";
import { EmpresaVacantesProvider } from "./context/EmpresaVacantesContext";
import ListaVacantes from "./pages/ListaVacantes";
import DetalleVacante from "./pages/DetalleVacante";
import Login from "./pages/Login";
import RegistroCandidato from "./pages/RegistroCandidato";
import RegistroEmpresa from "./pages/RegistroEmpresa";
import PanelEmpresa from "./pages/PanelEmpresa";
import CrearVacante from "./pages/CrearVacante";
import SolicitudesVacante from "./pages/SolicitudesVacante";
import MisSolicitudes from "./pages/MisSolicitudes";
import PerfilUsuario from "./pages/PerfilUsuario";
import PanelAdmin from "./pages/PanelAdmin";

export default function App() {

    return <>
        <a className="saltar-contenido" href="#principal">Saltar al contenido</a>
        <Header/>
        <EmpresaVacantesProvider>
            <main className='main-content' id="principal">
                <Routes>
                    <Route path="login" element={<Login/>} />
                    <Route path="registro" element={<RegistroCandidato/>} />
                    <Route path="registro-empresa" element={<RegistroEmpresa/>} />
                    <Route path="" element={<ListaVacantes/>} />
                    <Route path="vacante/*" element={<DetalleVacante/>} />

                    {/* Candidato */}
                    <Route path="mis-solicitudes" element={
                        <RutaProtegida rol="candidato"><MisSolicitudes/></RutaProtegida>
                    } />
                    <Route path="perfil" element={
                        <RutaProtegida rol="candidato"><PerfilUsuario/></RutaProtegida>
                    } />

                    {/* Panel de Empresa */}
                    <Route path="empresa/vacantes" element={
                        <RutaProtegida rol="empresa"><PanelEmpresa/></RutaProtegida>
                    } />
                    <Route path="empresa/vacantes/nueva" element={
                        <RutaProtegida rol="empresa"><CrearVacante/></RutaProtegida>
                    } />
                    <Route path="empresa/vacantes/:id/solicitudes" element={
                        <RutaProtegida rol="empresa"><SolicitudesVacante/></RutaProtegida>
                    } />
                    <Route path="empresa/perfil" element={
                        <RutaProtegida rol="empresa"><PerfilUsuario/></RutaProtegida>
                    } />

                    {/* Admin */}
                    <Route path="admin" element={
                        <RutaProtegida rol="admin"><PanelAdmin/></RutaProtegida>
                    } />
                </Routes>
            </main>
        </EmpresaVacantesProvider>
        <Footer/>
    </>
}
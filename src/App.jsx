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
                </Routes>
            </main>
        </EmpresaVacantesProvider>
        <Footer/>
    </>
}

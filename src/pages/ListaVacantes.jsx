import { useEffect, useMemo, useState } from "react";
import VacanteItem from "../components/VacanteItem";
import { useAMACContext } from "../context/AMACContext";


export default function ListaVacantes() {
    const AMAC = useAMACContext();
    const [query, setQuery] = useState();
    const [horario, setHorario] = useState();
    const [categoria, setCategoria] = useState();

    const [filtroAbierto, setFiltroAbierto] = useState(false);


    const [vacantes, setVacantes] = useState([]);

    // Cargamos todos los vacantes
    useEffect(() => {
        const getVacantes = async () => {
            const nuevos = await AMAC.getVacantes({});
            if (nuevos != null) {
                setVacantes(nuevos);
            }
        };
        getVacantes();
    }, []);

    const filteredVacantes = useMemo(() => {
        return vacantes.filter(
            (v) => {
                var mostrar = !(query); // Si no tenemos query, mostramos todo sí o si
                if (query) {
                    if (v.titulo.toLowerCase().includes(query)) {
                        mostrar = true; 
                    }
                    if (v.ubicacion.toLowerCase().includes(query)) {
                        mostrar = true; 
                    }
                }
                if (horario) {
                    // Si no tiene nuestro horario, no lo mostramos.
                    if (!v.horario.toLowerCase().includes(horario)) {
                        mostrar = false;
                    }
                }

                if (categoria) {
                    if (v.categoria) {
                        if (!v.categoria.toLowerCase().includes(categoria)) {
                            mostrar = false;
                        }
                    }
                }

                return mostrar;
            }
        );
    }, [vacantes, query, horario, categoria]);

    const categoriasDisponibles = useMemo(() => {
        return [...new Set(vacantes.map((v) => v.categoria).filter(Boolean))];
    }, [vacantes]);

    const filtros = <div className="menu-filtro">
            <div className="item-menu-filtro">
                <label htmlFor="horario">Horario</label>
                <select name="horario" id="horario" onChange={(e) => setHorario(e.target.value)}>
                    <option value="">Cualquiera</option>
                    <option value="matutino">Matutino</option>
                    <option value="vespertino">Vespertino</option>
                    <option value="medio tiempo">Medio tiempo</option>
                    <option value="fines desemana">Fines desemana</option>
                </select>
            </div>

            <div className="item-menu-filtro">
                <label htmlFor="categoria">Categoria</label>
                <select name="categoria" id="categoria" onChange={(e) => setCategoria(e.target.value)}>
                    <option value="">Cualquiera</option>
                    {categoriasDisponibles.map(c => {
                        return <option value={c.toLowerCase()}>{c}</option>
                    })}
                </select>
            </div>

        </div>

    return <>
        <h1>Listado de vacantes</h1>

        <div className="search-bar">
            <img aria-label="busqueda" src="/icons/search.svg"/>
            <input type="text" placeholder="Ingrese su busqueda..." value={query} onChange={(e) => setQuery(e.target.value)}/>
            <img aria-label="ajuste" src="/icons/setting.svg" onClick={(e) => setFiltroAbierto(!filtroAbierto)}/>
        </div>

        <div className="centerer">
            {filtroAbierto ? filtros : <></>}
        </div>

        


        <div className="listado-vacantes-items">
            {filteredVacantes.map((vacante) => {
                return <VacanteItem key={vacante.id} vacante={vacante}/>
            })}
        </div>
    </>
}
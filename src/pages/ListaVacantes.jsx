import { useEffect, useMemo, useState } from "react";
import VacanteItem from "../components/VacanteItem";
import { useAMACContext } from "../context/AMACContext";

export default function ListaVacantes() {
    const AMAC = useAMACContext();

    const [query, setQuery] = useState("");
    const [categoriaFiltro, setCategoriaFiltro] = useState("");
    const [horarioFiltro, setHorarioFiltro] = useState("");
    const [mostrarFiltros, setMostrarFiltros] = useState(false);
    const [vacantes, setVacantes] = useState([]);

    // Cargamos todos los vacantes
    useEffect(() => {
        const getVacantes = async () => {
            const nuevos = await AMAC.getVacantes();
            if (nuevos != null) {
                setVacantes(nuevos);
            }
        };
        getVacantes();
    }, []);

    const categoriasDisponibles = useMemo(() => {
        return [...new Set(vacantes.map((v) => v.categoria).filter(Boolean))];
    }, [vacantes]);

    const filteredVacantes = useMemo(() => {
        const texto = query.toLowerCase().trim();
        return vacantes.filter((v) => {
            const coincideTexto =
                !texto ||
                v.titulo?.toLowerCase().includes(texto) ||
                v.ubicacion?.toLowerCase().includes(texto);
            const coincideCategoria = !categoriaFiltro || v.categoria === categoriaFiltro;
            const coincideHorario = !horarioFiltro || v.horario === horarioFiltro;
            return coincideTexto && coincideCategoria && coincideHorario;
        });
    }, [vacantes, query, categoriaFiltro, horarioFiltro]);

    return <>
        <h1>Listado de vacantes</h1>

        <div className="search-bar">
            <img aria-label="busqueda" src="/icons/search.svg"/>
            <input
                type="text"
                placeholder="Ingrese su busqueda..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <img
                aria-label="ajuste"
                src="/icons/setting.svg"
                style={{ cursor: "pointer" }}
                onClick={() => setMostrarFiltros((prev) => !prev)}
            />
        </div>

        {mostrarFiltros && (
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
                <select
                    aria-label="Filtrar por categoría"
                    value={categoriaFiltro}
                    onChange={(e) => setCategoriaFiltro(e.target.value)}
                >
                    <option value="">Todas las categorías</option>
                    {categoriasDisponibles.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>

                <select
                    aria-label="Filtrar por horario"
                    value={horarioFiltro}
                    onChange={(e) => setHorarioFiltro(e.target.value)}
                >
                    <option value="">Todos los horarios</option>
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                    <option value="Medio tiempo">Medio tiempo</option>
                    <option value="Fines de semana">Fines de semana</option>
                </select>

                {(categoriaFiltro || horarioFiltro || query) && (
                    <button
                        type="button"
                        className="btn btn-secundario"
                        onClick={() => {
                            setQuery("");
                            setCategoriaFiltro("");
                            setHorarioFiltro("");
                        }}
                    >
                        Limpiar filtros
                    </button>
                )}
            </div>
        )}

        <div className="listado-vacantes-items">
            {filteredVacantes.map((vacante) => {
                return <VacanteItem key={vacante.id} vacante={vacante}/>
            })}
        </div>
    </>
}
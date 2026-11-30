import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function PanelAdmin() {
    const [usuarios, setUsuarios] = useState([]);
    const [filtroRol, setFiltroRol] = useState("todos");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarPerfiles = async () => {
        setCargando(true);
        setError("");

        const { data, error: err } = await supabase
            .from("perfiles")
            .select("id, rol, nombre, telefono, colonia, giro, edad, aprobado, creado_en")
            .neq("rol", "admin")
            .order("aprobado", { ascending: true })
            .order("creado_en", { ascending: false });

        if (err) {
            setError("Error al cargar perfiles: " + err.message);
        } else {
            setUsuarios(data || []);
        }
        setCargando(false);
    };

    useEffect(() => {
        cargarPerfiles();
    }, []);

    const toggleAprobacion = async (id, estadoActual) => {
        const { error: err } = await supabase
            .from("perfiles")
            .update({ aprobado: !estadoActual })
            .eq("id", id);

        if (err) {
            alert("No se pudo actualizar: " + err.message);
            return;
        }

        setUsuarios((prev) =>
            prev.map((u) => (u.id === id ? { ...u, aprobado: !estadoActual } : u))
        );
    };

    const filtrados = usuarios.filter((u) =>
        filtroRol === "todos" ? true : u.rol === filtroRol
    );

    return (
        <section className="contenedor-pagina">
            <h1>Panel de Administración AMAC</h1>
            <p>Valida y aprueba cuentas de candidatos y empresas registradas.</p>

            <div className="filtros-admin" style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
                <button
                    type="button"
                    className={`btn ${filtroRol === "todos" ? "btn-primario" : "btn-secundario"}`}
                    onClick={() => setFiltroRol("todos")}
                >
                    Todos ({usuarios.length})
                </button>
                <button
                    type="button"
                    className={`btn ${filtroRol === "candidato" ? "btn-primario" : "btn-secundario"}`}
                    onClick={() => setFiltroRol("candidato")}
                >
                    Candidatos
                </button>
                <button
                    type="button"
                    className={`btn ${filtroRol === "empresa" ? "btn-primario" : "btn-secundario"}`}
                    onClick={() => setFiltroRol("empresa")}
                >
                    Empresas
                </button>
            </div>

            {error && <p className="mensaje-error">{error}</p>}

            {cargando ? (
                <p>Cargando registros…</p>
            ) : (
                <div className="lista-usuarios-admin">
                    {filtrados.map((u) => (
                        <article key={u.id} className="tarjeta-vacante">
                            <div className="tarjeta-vacante-cabecera">
                                <div>
                                    <h2>{u.nombre}</h2>
                                    <p>
                                        <span className="negrita">Rol:</span> {u.rol} ·{" "}
                                        <span className="negrita">Ubicación:</span> {u.colonia || "Sin especificar"}
                                    </p>
                                    {u.rol === "empresa" && u.giro && (
                                        <p><span className="negrita">Giro:</span> {u.giro}</p>
                                    )}
                                    {u.telefono && (
                                        <p><span className="negrita">Tel:</span> {u.telefono}</p>
                                    )}
                                </div>
                                <span className="negrita">
                                    {u.aprobado ? "Aprobado" : "Pendiente"}
                                </span>
                            </div>

                            <button
                                type="button"
                                className={`btn ${u.aprobado ? "btn-secundario" : "btn-primario"}`}
                                onClick={() => toggleAprobacion(u.id, u.aprobado)}
                            >
                                {u.aprobado ? "Revocar aprobación" : "Aprobar cuenta"}
                            </button>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
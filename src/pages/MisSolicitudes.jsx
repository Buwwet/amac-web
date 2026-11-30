import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { RUTAS } from "../lib/rutas";
import VacanteItem from "../components/VacanteItem";

const ESTILO_ESTATUS = {
    "Enviada": {
        backgroundColor: "#DBEAFE",
        color: "#1E40AF",
        border: "1px solid #93C5FD",
    },
    "En revisión": {
        backgroundColor: "#FEF3C7",
        color: "#92400E",
        border: "1px solid #FCD34D",
    },
    "Aceptada": {
        backgroundColor: "#D1FAE5",
        color: "#065F46",
        border: "1px solid #6EE7B7",
    },
    "Rechazada": {
        backgroundColor: "#FEE2E2",
        color: "#991B1B",
        border: "1px solid #FCA5A5",
    },
};

export default function MisSolicitudes() {
    const { perfil } = useAuth();
    const [solicitudes, setSolicitudes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [cancelandoId, setCancelandoId] = useState(null);

    const cargarSolicitudes = async () => {
        if (!perfil?.id) return;
        setCargando(true);
        setError("");

        const { data, error: err } = await supabase
            .from("solicitudes")
            .select(`
                id,
                estatus,
                vacantes (
                    *,
                    perfiles ( nombre, img_url )
                )
            `)
            .eq("candidato_id", perfil.id)
            .order("id", { ascending: false });

        if (err) {
            setError("No se pudieron cargar tus postulaciones: " + err.message);
        } else {
            setSolicitudes(data || []);
        }
        setCargando(false);
    };

    useEffect(() => {
        if (!perfil?.id) return;

        cargarSolicitudes();

        const canal = supabase
            .channel(`solicitudes-candidato-${perfil.id}`)
            .on(
                "postgres_changes",
                {
                    event: "UPDATE",
                    schema: "public",
                    table: "solicitudes",
                    filter: `candidato_id=eq.${perfil.id}`,
                },
                (payload) => {
                    setSolicitudes((prev) =>
                        prev.map((sol) =>
                            sol.id === payload.new.id
                                ? { ...sol, estatus: payload.new.estatus }
                                : sol
                        )
                    );
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(canal);
        };
    }, [perfil?.id]);

    const handleCancelar = async (solicitudId) => {
        if (!window.confirm("¿Seguro que deseas cancelar esta postulación?")) return;
        setCancelandoId(solicitudId);

        const { error: err } = await supabase
            .from("solicitudes")
            .delete()
            .eq("id", solicitudId);

        if (err) {
            alert("No se pudo cancelar: " + err.message);
        } else {
            setSolicitudes((prev) => prev.filter((s) => s.id !== solicitudId));
        }
        setCancelandoId(null);
    };

    return (
        <>
            <h1>Mis postulaciones</h1>
            <p>Consulta el estado de las vacantes a las que te has postulado.</p>

            {perfil && !perfil.aprobado && (
                <div className="alerta-info" role="status">
                    <strong>Cuenta pendiente de validación:</strong> Un administrador debe aprobar tu perfil antes de que puedas postularte a nuevas vacantes.
                </div>
            )}

            {error && <p className="mensaje-error">{error}</p>}

            {cargando ? (
                <p>Cargando tus postulaciones…</p>
            ) : solicitudes.length === 0 ? (
                <div>
                    <p>Aún no te has postulado a ninguna vacante.</p>
                    <Link to={RUTAS.inicio} className="btn btn-primario">
                        Explorar vacantes disponibles
                    </Link>
                </div>
            ) : (
                <div className="listado-vacantes-items">
                    {solicitudes.map((sol) => {
                        const vac = sol.vacantes;
                        const puedeCancelar =
                            sol.estatus === "Enviada" || sol.estatus === "En revisión";
                        const estiloBadge = ESTILO_ESTATUS[sol.estatus] || {
                            backgroundColor: "#F3F4F6",
                            color: "#374151",
                            border: "1px solid #D1D5DB",
                        };

                        if (!vac) return null;

                        return (
                            <div key={sol.id} className="postulacion-wrapper">
                                <VacanteItem vacante={vac} />
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        flexWrap: "wrap",
                                        gap: "0.75rem",
                                        marginTop: "0.5rem",
                                        marginBottom: "1.25rem",
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        <span className="negrita">Estatus:</span>
                                        <span
                                            style={{
                                                ...estiloBadge,
                                                padding: "0.25rem 0.75rem",
                                                borderRadius: "999px",
                                                fontWeight: 700,
                                                fontSize: "0.9rem",
                                            }}
                                        >
                                            {sol.estatus}
                                        </span>
                                    </div>

                                    {puedeCancelar && (
                                        <button
                                            type="button"
                                            className="btn btn-peligro"
                                            disabled={cancelandoId === sol.id}
                                            onClick={() => handleCancelar(sol.id)}
                                        >
                                            {cancelandoId === sol.id
                                                ? "Cancelando…"
                                                : "Cancelar postulación"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </>
    );
}
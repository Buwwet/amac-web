import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { RUTAS } from "../lib/rutas";

const estiloInput = {
    width: "100%",
    padding: "0.65rem 0.85rem",
    borderRadius: "8px",
    border: "1px solid #D1D5DB",
    fontSize: "1rem",
    backgroundColor: "#FFFFFF",
    boxSizing: "border-box",
    marginTop: "0.35rem",
};

export default function PerfilUsuario() {
    const { perfil, recargarPerfil } = useAuth();
    const navigate = useNavigate();
    const esEmpresa = perfil?.rol === "empresa";

    const [form, setForm] = useState({
        nombre: "",
        telefono: "",
        edad: "",
        colonia: "",
        experiencia: "",
        giro: "",
    });
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (!perfil) return;
        setForm({
            nombre: perfil.nombre || "",
            telefono: perfil.telefono || "",
            edad: perfil.edad ?? "",
            colonia: perfil.colonia || "",
            experiencia: perfil.experiencia || "",
            giro: perfil.giro || "",
        });
    }, [perfil]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMensaje("");

        if (!form.nombre.trim()) {
            setError("El nombre es obligatorio.");
            return;
        }

        setGuardando(true);

        const payload = {
            nombre: form.nombre.trim(),
            telefono: form.telefono.trim() || null,
            colonia: form.colonia.trim() || null,
            ...(esEmpresa
                ? { giro: form.giro.trim() || null }
                : {
                      edad: form.edad === "" ? null : Number(form.edad),
                      experiencia: form.experiencia.trim() || null,
                  }),
        };

        const { error: err } = await supabase
            .from("perfiles")
            .update(payload)
            .eq("id", perfil.id);

        if (err) {
            setError("No se pudo actualizar el perfil: " + err.message);
        } else {
            setMensaje("Tus datos se actualizaron correctamente.");
            if (typeof recargarPerfil === "function") {
                await recargarPerfil();
            }
        }
        setGuardando(false);
    };

    if (!perfil) return <p>Cargando perfil…</p>;

    const estiloEstatusCuenta = perfil.aprobado
        ? {
              backgroundColor: "#D1FAE5",
              color: "#065F46",
              border: "1px solid #6EE7B7",
          }
        : {
              backgroundColor: "#FEF3C7",
              color: "#92400E",
              border: "1px solid #FCD34D",
          };

    return (
        <div style={{ maxWidth: "850px", margin: "0 auto" }}>
            <div style={{ marginBottom: "1rem" }}>
                <button
                    type="button"
                    className="btn btn-secundario"
                    onClick={() =>
                        navigate(esEmpresa ? RUTAS.empresaVacantes : RUTAS.inicio)
                    }
                >
                    ← Volver
                </button>
            </div>

            <div
                style={{
                    backgroundColor: "#FFF5EB",
                    border: "2px solid #F28C28",
                    borderRadius: "12px",
                    padding: "1.75rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}
            >
                {/* Cabecera del perfil */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "1rem",
                        borderBottom: "1px solid #F5CBA7",
                        paddingBottom: "1rem",
                        marginBottom: "1.25rem",
                    }}
                >
                    <div>
                        <h1 style={{ margin: "0 0 0.35rem 0" }}>
                            {esEmpresa ? "Perfil de la empresa" : "Mi perfil"}
                        </h1>
                        <p style={{ margin: 0, fontSize: "1rem" }}>
                            Actualiza tu información de contacto y datos generales.
                        </p>
                    </div>

                    <span
                        style={{
                            ...estiloEstatusCuenta,
                            padding: "0.35rem 0.85rem",
                            borderRadius: "999px",
                            fontWeight: 700,
                            fontSize: "0.9rem",
                        }}
                    >
                        {perfil.aprobado
                            ? "Verificada y activa"
                            : "Pendiente de aprobación por AMAC"}
                    </span>
                </div>

                {/* Alertas */}
                {mensaje && (
                    <div
                        role="status"
                        style={{
                            backgroundColor: "#D1FAE5",
                            color: "#065F46",
                            border: "1px solid #6EE7B7",
                            padding: "0.75rem 1rem",
                            borderRadius: "8px",
                            marginBottom: "1.25rem",
                            fontWeight: 600,
                        }}
                    >
                        {mensaje}
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        style={{
                            backgroundColor: "#FEE2E2",
                            color: "#991B1B",
                            border: "1px solid #FCA5A5",
                            padding: "0.75rem 1rem",
                            borderRadius: "8px",
                            marginBottom: "1.25rem",
                            fontWeight: 600,
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Formulario estructurado */}
                <form onSubmit={handleSubmit}>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                            gap: "1rem",
                            backgroundColor: "#FFFFFF",
                            padding: "1.25rem",
                            borderRadius: "8px",
                        }}
                    >
                        <div>
                            <label htmlFor="nombre" className="negrita">
                                {esEmpresa ? "Nombre de la empresa *" : "Nombre completo *"}
                            </label>
                            <input
                                id="nombre"
                                name="nombre"
                                type="text"
                                style={estiloInput}
                                value={form.nombre}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="telefono" className="negrita">
                                Teléfono de contacto
                            </label>
                            <input
                                id="telefono"
                                name="telefono"
                                type="tel"
                                style={estiloInput}
                                value={form.telefono}
                                onChange={handleChange}
                                placeholder="8112345678"
                            />
                        </div>

                        <div>
                            <label htmlFor="colonia" className="negrita">
                                Colonia o municipio
                            </label>
                            <input
                                id="colonia"
                                name="colonia"
                                type="text"
                                style={estiloInput}
                                value={form.colonia}
                                onChange={handleChange}
                                placeholder="Ej. Centro, Monterrey"
                            />
                        </div>

                        {esEmpresa ? (
                            <div>
                                <label htmlFor="giro" className="negrita">
                                    Giro de la empresa
                                </label>
                                <input
                                    id="giro"
                                    name="giro"
                                    type="text"
                                    style={estiloInput}
                                    value={form.giro}
                                    onChange={handleChange}
                                    placeholder="Ej. Alimentos y Bebidas, Logística..."
                                />
                            </div>
                        ) : (
                            <>
                                <div>
                                    <label htmlFor="edad" className="negrita">
                                        Edad
                                    </label>
                                    <input
                                        id="edad"
                                        name="edad"
                                        type="number"
                                        min="18"
                                        max="99"
                                        style={estiloInput}
                                        value={form.edad}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div style={{ gridColumn: "1 / -1" }}>
                                    <label htmlFor="experiencia" className="negrita">
                                        Experiencia laboral / habilidades
                                    </label>
                                    <textarea
                                        id="experiencia"
                                        name="experiencia"
                                        rows="4"
                                        style={{ ...estiloInput, resize: "vertical" }}
                                        value={form.experiencia}
                                        onChange={handleChange}
                                        placeholder="Cuéntanos brevemente tu experiencia previa o qué puesto buscas"
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <div
                        style={{
                            marginTop: "1.5rem",
                            paddingTop: "1.25rem",
                            borderTop: "1px solid #F5CBA7",
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                    >
                        <button
                            type="submit"
                            className="btn btn-primario"
                            disabled={guardando}
                        >
                            {guardando ? "GUARDANDO…" : "GUARDAR CAMBIOS"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
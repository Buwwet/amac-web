import { useEffect, useState } from "react";
import { useAMACContext } from "../context/AMACContext";
import PopupGenerico from "../components/PopupGenerico";
import { useNavigate } from "react-router-dom";
import { RUTAS } from "../lib/rutas";

export default function DetalleVacante() {
    const { getSpecificVacante, postularse } = useAMACContext();
    const navigate = useNavigate();

    const [vacante, setVacante] = useState();
    const [cargando, setCargando] = useState(true);
    const [popup, setPopup] = useState();

    // Conseguir el ID
    const path = window.location.pathname;
    const id = parseInt(path.substring(path.lastIndexOf("/") + 1));

    useEffect(() => {
        const a = async () => {
            const data = await getSpecificVacante(id);
            setVacante(data);
            setCargando(false);
        };
        a();
    }, [id]);

    const closePopup = () => {
        setPopup(null);
    };

    const openSecondPopup = () => {
        postularse(id);
        setPopup(
            <PopupGenerico
                title={"Postulación exitosa"}
                body={"Se ha enviado su solicitud a la empresa. Este pendiente a su respuesta. ¿Desea ir a ver el estatus de sus solicitudes?"}
                primaryContent={"Sí, ver estatus"}
                secondaryContent={"No, quedarme aqui"}
                closePopup={closePopup}
                onPrimaryClick={() => {
                    navigate(RUTAS.misSolicitudes);
                }}
                onSecondaryClick={closePopup}
            />
        );
    };

    const openFirstPopup = () => {
        setPopup(
            <PopupGenerico
                title={"Confirmación"}
                body={`Vas a mandar una solicitud para postularte al puesto ${vacante.titulo} de la empresa ${vacante.perfiles.nombre} ubicada en ${vacante.ubicacion}. ¿Esta seguro?`}
                primaryContent={"Sí, postulame"}
                secondaryContent={"No, regresar"}
                closePopup={closePopup}
                onPrimaryClick={openSecondPopup}
                onSecondaryClick={closePopup}
            />
        );
    };

    if (cargando && !vacante) {
        return <p>Cargando detalle de la vacante…</p>;
    }

    if (!vacante) {
        return (
            <div>
                <p>No se encontró la vacante solicitada.</p>
                <button
                    type="button"
                    className="btn btn-secundario"
                    onClick={() => navigate(RUTAS.inicio)}
                >
                    Volver a vacantes
                </button>
            </div>
        );
    }

    return (
        <>
            {popup}

            <div style={{ maxWidth: "850px", margin: "0 auto" }}>
                <div style={{ marginBottom: "1rem" }}>
                    <button
                        type="button"
                        className="btn btn-secundario"
                        onClick={() => navigate(RUTAS.inicio)}
                    >
                        ← Volver a vacantes
                    </button>
                </div>

                <div
                    className="detalle-vacante"
                    style={{
                        backgroundColor: "#FFF5EB",
                        border: "2px solid #F28C28",
                        borderRadius: "12px",
                        padding: "1.75rem",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    }}
                >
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
                            <h1 style={{ margin: "0 0 0.35rem 0" }}>{vacante.titulo}</h1>
                            <p style={{ margin: 0, fontSize: "1.05rem" }}>
                                <span className="negrita">{vacante.perfiles?.nombre}</span> · {vacante.ubicacion}
                            </p>
                        </div>

                        {vacante.perfiles?.img_url && (
                            <img
                                className="logo-empresa"
                                alt={`Logo de ${vacante.perfiles.nombre}`}
                                src={vacante.perfiles.img_url}
                                style={{
                                    width: "64px",
                                    height: "64px",
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                }}
                            />
                        )}
                    </div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                            gap: "0.75rem",
                            backgroundColor: "#FFFFFF",
                            padding: "1rem",
                            borderRadius: "8px",
                            marginBottom: "1.5rem",
                        }}
                    >
                        <div>
                            <span className="negrita">Salario mensual:</span>
                            <p style={{ margin: "0.2rem 0 0 0" }}>${vacante.sueldo} MXN</p>
                        </div>
                        <div>
                            <span className="negrita">Horario:</span>
                            <p style={{ margin: "0.2rem 0 0 0" }}>{vacante.horario}</p>
                        </div>
                        <div>
                            <span className="negrita">Categoría:</span>
                            <p style={{ margin: "0.2rem 0 0 0" }}>{vacante.categoria}</p>
                        </div>
                        {vacante.telefono_contacto && (
                            <div>
                                <span className="negrita">Teléfono de contacto:</span>
                                <p style={{ margin: "0.2rem 0 0 0" }}>{vacante.telefono_contacto}</p>
                            </div>
                        )}
                    </div>

                    {vacante.img_url && (
                        <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
                            <img
                                alt={`Imagen de ${vacante.titulo}`}
                                src={vacante.img_url}
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: "300px",
                                    borderRadius: "8px",
                                    objectFit: "cover",
                                }}
                            />
                        </div>
                    )}

                    <div className="detalle-vacante-datos" style={{ display: "grid", gap: "1rem" }}>
                        <div>
                            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.3rem" }}>Descripción del puesto</h2>
                            <p style={{ margin: 0, lineHeight: 1.5 }}>{vacante.descripcion}</p>
                        </div>

                        <div>
                            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.3rem" }}>Requisitos</h2>
                            <p style={{ margin: 0, lineHeight: 1.5 }}>{vacante.requisitos}</p>
                        </div>

                        {vacante.prestaciones && (
                            <div>
                                <h2 style={{ fontSize: "1.1rem", marginBottom: "0.3rem" }}>Prestaciones</h2>
                                <p style={{ margin: 0, lineHeight: 1.5 }}>{vacante.prestaciones}</p>
                            </div>
                        )}
                    </div>

                    <div
                        style={{
                            marginTop: "1.75rem",
                            paddingTop: "1.25rem",
                            borderTop: "1px solid #F5CBA7",
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                    >
                        <button
                            type="button"
                            aria-label="postularse"
                            className="btn btn-primario"
                            onClick={openFirstPopup}
                        >
                            POSTULARME
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
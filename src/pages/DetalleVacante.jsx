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
        return <div>Cargando ...</div>;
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

            <div style={{ marginBottom: "1rem" }}>
                <button
                    type="button"
                    className="btn btn-secundario"
                    onClick={() => navigate(RUTAS.inicio)}
                >
                    ← Volver a vacantes
                </button>
            </div>

            <h1>Detalle de vacante</h1>

            {/* Cabecera de empresa con espacio dedicado para su logotipo */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    margin: "1rem 0 1.5rem 0",
                    flexWrap: "wrap",
                }}
            >
                {vacante.perfiles?.img_url && (
                    <img
                        className="logo-empresa"
                        alt={`Logo de ${vacante.perfiles.nombre}`}
                        src={vacante.perfiles.img_url}
                        style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "contain",
                            borderRadius: "10px",
                            padding: "6px",
                            border: "1px solid #E5E7EB",
                            backgroundColor: "#FFFFFF",
                            flexShrink: 0,
                        }}
                    />
                )}

                <div>
                    <p style={{ margin: "0 0 0.25rem 0", fontSize: "1.2rem" }}>
                        <span className="negrita">{vacante.titulo}</span> en {vacante.ubicacion}
                    </p>
                    <p style={{ margin: 0, color: "#4B5563" }}>
                        <span className="negrita">{vacante.perfiles?.nombre}</span>
                    </p>
                </div>
            </div>

            <div className="detalle-vacante">
                <div className="detalle-vacante-datos">
                    {vacante.img_url && (
                        <img alt={`Imagen de ${vacante.titulo}`} src={vacante.img_url} />
                    )}
                    <ul>
                        <li>
                            <p><span className="negrita">Requisitos: </span>{vacante.requisitos}</p>
                        </li>
                        <li>
                            <p><span className="negrita">Ubicación: </span>{vacante.ubicacion}</p>
                        </li>
                        <li>
                            <p><span className="negrita">Categoría: </span>{vacante.categoria}</p>
                        </li>
                        <li>
                            <p><span className="negrita">Descripción: </span>{vacante.descripcion}</p>
                        </li>
                        <li>
                            <p><span className="negrita">Horario: </span>{vacante.horario}</p>
                        </li>
                        <li>
                            <p><span className="negrita">Salario: </span>${vacante.sueldo} al mes</p>
                        </li>
                        {vacante.prestaciones && (
                            <li>
                                <p><span className="negrita">Prestaciones: </span>{vacante.prestaciones}</p>
                            </li>
                        )}
                        {vacante.telefono_contacto && (
                            <li>
                                <p><span className="negrita">Teléfono: </span>{vacante.telefono_contacto}</p>
                            </li>
                        )}
                    </ul>
                </div>

                <a aria-label="postularse" className="btn btn-primario" onClick={openFirstPopup}>
                    POSTULARME
                </a>
            </div>
        </>
    );
}
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useEmpresaVacantes } from '../context/EmpresaVacantesContext'
import { RUTAS } from '../lib/rutas'

function claseEstatusSolicitud(estatus) {
    if (estatus === 'Aceptada') return 'estado-solicitud estado-aceptado'
    if (estatus === 'Rechazada') return 'estado-solicitud estado-rechazado'
    return 'estado-solicitud estado-pendiente'
}

export default function SolicitudesVacante() {
    const { id } = useParams()
    const { vacantes, cargando, cambiarEstatusAplicante } = useEmpresaVacantes()

    const vacante = vacantes.find((v) => String(v.id) === id)

    useEffect(() => {
        document.title = vacante ? `Solicitudes: ${vacante.titulo} | AMAC` : 'Solicitudes | AMAC'
    }, [vacante])

    if (cargando) {
        return <p role="status">Cargando solicitudes…</p>
    }

    if (!vacante) {
        return (
            <div className="tarjeta">
                <h1>Vacante no encontrada</h1>
                <Link to={RUTAS.empresaVacantes} className="btn btn-primario">
                    VOLVER A MIS VACANTES
                </Link>
            </div>
        )
    }

    return (
        <div className="solicitudes-vacante">
            <p style={{ marginBottom: '1rem' }}>
                <Link className="enlace-fuerte" to={RUTAS.empresaVacantes}>
                    ← Volver a mis vacantes
                </Link>
            </p>

            <h1>Solicitudes para: {vacante.titulo}</h1>
            <p className="intro">
                Total de postulaciones: <strong>{vacante.aplicantes.length}</strong> — Estatus de vacante:{' '}
                <strong style={{ textTransform: 'capitalize' }}>{vacante.estado}</strong>
            </p>

            {vacante.aplicantes.length === 0 ? (
                <div className="tarjeta">
                    <p>Aún no hay candidatos postulados a esta vacante.</p>
                </div>
            ) : (
                <div className="tarjetas-postulaciones">
                    {vacante.aplicantes.map((a) => (
                        <article key={a.id} className="tarjeta-postulacion">
                            <h2>{a.nombre}</h2>

                            <p>
                                <strong>Edad:</strong> {a.edad} años
                            </p>
                            <p>
                                <strong>Colonia:</strong> {a.colonia}
                            </p>
                            <p style={{ gridColumn: '1 / -1', textAlign: 'left' }}>
                                <strong>Experiencia:</strong> {a.experiencia}
                            </p>

                            <div className={`${claseEstatusSolicitud(a.estatus)} elemento-centrado`}>
                                <p><strong>{a.estatus}</strong></p>
                            </div>

                            <div className="campo-formulario" style={{ gridColumn: '1 / -1', margin: '1rem 1rem 0' }}>
                                <label htmlFor={`estatus-${a.id}`}>Cambiar estatus de solicitud</label>
                                <select
                                    id={`estatus-${a.id}`}
                                    value={a.estatus}
                                    onChange={(e) => cambiarEstatusAplicante(vacante.id, a.id, e.target.value)}
                                >
                                    <option value="Enviada" disabled>Enviada</option>
                                    <option value="En revisión">En revisión</option>
                                    <option value="Aceptada">Aceptada</option>
                                    <option value="Rechazada">Rechazada</option>
                                </select>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    )
}
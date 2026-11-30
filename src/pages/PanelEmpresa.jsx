import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEmpresaVacantes } from '../context/EmpresaVacantesContext'
import { RUTAS } from '../lib/rutas'

function claseEstatusVacante(estado) {
    if (estado === 'activa') return 'estado-solicitud estado-aceptado'
    if (estado === 'pausada') return 'estado-solicitud estado-pendiente'
    return 'estado-solicitud estado-rechazado'
}

function etiquetaEstado(estado) {
    if (estado === 'activa') return 'Activa'
    if (estado === 'pausada') return 'Pausada'
    return 'Cerrada'
}

export default function PanelEmpresa() {
    const { perfil } = useAuth()
    const { vacantes, cargando, cambiarEstatusVacante } = useEmpresaVacantes()
    const [busqueda, setBusqueda] = useState('')

    useEffect(() => {
        document.title = 'Mis vacantes | AMAC'
    }, [])

    const vacantesFiltradas = vacantes.filter((v) =>
        v.titulo.toLowerCase().includes(busqueda.toLowerCase())
    )

    return (
        <div className="panel-empresa">
            <h1>Mis vacantes{perfil?.nombre ? ` — ${perfil.nombre}` : ''}</h1>
            <p className="intro">
                Administra tus vacantes publicadas, cambia su disponibilidad o revisa las solicitudes recibidas.
            </p>

            <div style={{ marginBottom: '1.5rem' }}>
                <Link to={RUTAS.empresaCrearVacante} className="btn btn-primario max-w" style={{ display: 'block' }}>
                    + PUBLICAR NUEVA VACANTE
                </Link>
            </div>

            <div className="search-bar" style={{ marginBottom: '1.5rem' }}>
                <input
                    type="text"
                    placeholder="Buscar entre mis vacantes..."
                    aria-label="Buscar entre mis vacantes"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
            </div>

            {cargando ? (
                <p role="status">Cargando tus vacantes…</p>
            ) : vacantesFiltradas.length === 0 ? (
                <div className="tarjeta">
                    <p>No tienes vacantes publicadas todavía.</p>
                </div>
            ) : (
                <div className="tarjetas-postulaciones">
                    {vacantesFiltradas.map((v) => (
                        <article key={v.id} className="tarjeta-postulacion">
                            <h2>{v.titulo}</h2>

                            <p>
                                Solicitudes recibidas: <strong>{v.aplicantes.length}</strong>
                            </p>
                            <p>Publicada: {v.fechaPublicacion}</p>
                            <p>{v.ubicacion} ({v.horario})</p>
                            <p>
                                Postulación:{' '}
                                <strong>
                                    {v.telefono_contacto ? `Teléfono (${v.telefono_contacto})` : 'En plataforma'}
                                </strong>
                            </p>

                            <div className={`${claseEstatusVacante(v.estado)} elemento-centrado`}>
                                <p><strong>{etiquetaEstado(v.estado)}</strong></p>
                            </div>

                            <Link
                                to={`/user/empresa/vacantes/${v.id}/solicitudes`}
                                className="btn btn-primario"
                            >
                                VER SOLICITUDES ({v.aplicantes.length})
                            </Link>

                            <div
                                style={{
                                    gridColumn: '1 / -1',
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '0.75rem',
                                    margin: '0 1rem 0.5rem',
                                }}
                            >
                                {v.estado === 'activa' && (
                                    <button
                                        type="button"
                                        className="btn btn-secundario"
                                        style={{ flex: 1, margin: 0, fontSize: '1.25rem' }}
                                        onClick={() => cambiarEstatusVacante(v.id, 'pausada')}
                                    >
                                        PAUSAR
                                    </button>
                                )}

                                {v.estado === 'pausada' && (
                                    <button
                                        type="button"
                                        className="btn btn-primario"
                                        style={{ flex: 1, margin: 0, fontSize: '1.25rem' }}
                                        onClick={() => cambiarEstatusVacante(v.id, 'activa')}
                                    >
                                        REACTIVAR
                                    </button>
                                )}

                                {v.estado !== 'cerrada' && (
                                    <button
                                        type="button"
                                        className="btn btn-secundario"
                                        style={{ flex: 1, margin: 0, fontSize: '1.25rem' }}
                                        onClick={() => cambiarEstatusVacante(v.id, 'cerrada')}
                                    >
                                        CERRAR VACANTE
                                    </button>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    )
}
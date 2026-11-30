import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useEmpresaVacantes } from '../context/EmpresaVacantesContext'
import { RUTAS } from '../lib/rutas'
import {
    validarObligatorio,
    validarTelefono,
    limpiarTelefono,
    soloErrores,
    enfocarPrimerError,
} from '../lib/validaciones'
import {
    Tarjeta,
    GrupoCampos,
    CampoFormulario,
    Opcion,
    MensajeError,
    Nota,
} from '../components/formulario/Formulario'

const INICIAL = {
    titulo: '',
    ubicacion: '',
    salario: '',
    descripcion: '',
    postulacionTelefono: false,
    telefono: '',
}

const ORDEN = ['titulo', 'ubicacion', 'salario', 'descripcion', 'telefono']

function validar(d) {
    return soloErrores({
        titulo: validarObligatorio(d.titulo, 'Escribe el nombre del puesto.'),
        ubicacion: validarObligatorio(d.ubicacion, 'Indica la colonia o municipio de la vacante.'),
        salario: validarObligatorio(d.salario, 'Indica el sueldo o rango salarial.'),
        descripcion: validarObligatorio(d.descripcion, 'Describe las actividades y requisitos del puesto.'),
        telefono: d.postulacionTelefono ? validarTelefono(d.telefono, true) : '',
    })
}

export default function CrearVacante() {
    const navigate = useNavigate()
    const { crearVacante } = useEmpresaVacantes()

    const [datos, setDatos] = useState(INICIAL)
    const [errores, setErrores] = useState({})
    const [mensaje, setMensaje] = useState('')

    useEffect(() => {
        document.title = 'Publicar vacante | AMAC'
    }, [])

    const cambiar = (e) => {
        const { name, type, checked, value } = e.target
        setDatos((d) => ({
            ...d,
            [name]: type === 'checkbox' ? checked : value,
            ...(name === 'postulacionTelefono' && !checked ? { telefono: '' } : {}),
        }))

        if (errores[name]) {
            const { [name]: _quitado, ...resto } = errores
            setErrores(resto)
            if (Object.keys(resto).length === 0) setMensaje('')
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setMensaje('')

        const nuevos = validar(datos)
        setErrores(nuevos)
        if (Object.keys(nuevos).length > 0) {
            setMensaje('Revisa los campos marcados en rojo.')
            enfocarPrimerError(nuevos, ORDEN)
            return
        }

        crearVacante({
            titulo: datos.titulo.trim(),
            ubicacion: datos.ubicacion.trim(),
            salario: datos.salario.trim(),
            descripcion: datos.descripcion.trim(),
            postulacionTelefono: datos.postulacionTelefono,
            telefono: datos.postulacionTelefono ? limpiarTelefono(datos.telefono) : '',
        })

        navigate(RUTAS.empresaVacantes)
    }

    return (
        <div className="pagina-formulario">
            <h1>Publicar nueva vacante</h1>
            <p className="intro">Completa los datos del puesto. Los campos con * son obligatorios.</p>

            <Tarjeta onSubmit={handleSubmit}>
                <MensajeError>{mensaje}</MensajeError>

                <GrupoCampos titulo="Información del puesto">
                    <div className="rejilla-campos">
                        <CampoFormulario
                            id="titulo"
                            etiqueta="Nombre del puesto *"
                            completo
                            value={datos.titulo}
                            onChange={cambiar}
                            error={errores.titulo}
                            required
                        />
                        <CampoFormulario
                            id="ubicacion"
                            etiqueta="Colonia o municipio *"
                            value={datos.ubicacion}
                            onChange={cambiar}
                            error={errores.ubicacion}
                            required
                        />
                        <CampoFormulario
                            id="salario"
                            etiqueta="Sueldo ofrecido *"
                            value={datos.salario}
                            onChange={cambiar}
                            error={errores.salario}
                            ayuda="Ejemplo: $9,000 mensuales."
                            required
                        />
                        <CampoFormulario
                            id="descripcion"
                            etiqueta="Descripción y requisitos *"
                            como="textarea"
                            completo
                            value={datos.descripcion}
                            onChange={cambiar}
                            error={errores.descripcion}
                            required
                        />
                    </div>
                </GrupoCampos>

                <GrupoCampos titulo="Forma de postulación">
                    <Opcion
                        id="postulacionTelefono"
                        checked={datos.postulacionTelefono}
                        onChange={cambiar}
                        etiqueta="Permitir postulaciones por teléfono"
                    />

                    {datos.postulacionTelefono && (
                        <CampoFormulario
                            id="telefono"
                            etiqueta="Teléfono de contacto *"
                            type="tel"
                            inputMode="numeric"
                            value={datos.telefono}
                            onChange={cambiar}
                            error={errores.telefono}
                            ayuda="10 dígitos. Solo se pide porque elegiste postulaciones por teléfono."
                            required
                        />
                    )}
                </GrupoCampos>

                <Nota>La vacante se publicará como Activa y podrás pausarla o cerrarla en cualquier momento.</Nota>

                <button className="btn btn-primario max-w" type="submit">
                    PUBLICAR VACANTE
                </button>
            </Tarjeta>

            <p className="pregunta-cuenta">
                <Link className="enlace-fuerte" to={RUTAS.empresaVacantes}>
                    ← Volver a mis vacantes
                </Link>
            </p>
        </div>
    )
}
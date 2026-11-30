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

const HORARIOS = ['Matutino', 'Vespertino', 'Medio tiempo', 'Fines de semana']

const CATEGORIAS = [
    'Almacén y Logística',
    'Atención a Clientes y Ventas',
    'Alimentos y Bebidas',
    'Limpieza y Mantenimiento',
    'Manufactura / Producción',
    'Administración / Oficina',
    'Otro',
]

const INICIAL = {
    titulo: '',
    categoria: '',
    horario: '',
    ubicacion: '',
    sueldo: '',
    descripcion: '',
    requisitos: '',
    prestaciones: '',
    postulacionTelefono: false,
    telefono: '',
}

const ORDEN = [
    'titulo', 'categoria', 'horario', 'ubicacion', 'sueldo',
    'descripcion', 'requisitos', 'prestaciones', 'telefono',
]

function validarSueldo(valor) {
    const err = validarObligatorio(valor, 'Indica el sueldo mensual.')
    if (err) return err
    const num = Number(valor)
    if (Number.isNaN(num) || num <= 0) return 'Escribe una cantidad numérica mayor a 0.'
    return ''
}

function validar(d) {
    return soloErrores({
        titulo: validarObligatorio(d.titulo, 'Escribe el nombre del puesto.'),
        categoria: validarObligatorio(d.categoria, 'Selecciona una categoría.'),
        horario: validarObligatorio(d.horario, 'Selecciona un horario.'),
        ubicacion: validarObligatorio(d.ubicacion, 'Indica la colonia o municipio de la vacante.'),
        sueldo: validarSueldo(d.sueldo),
        descripcion: validarObligatorio(d.descripcion, 'Describe las actividades del puesto.'),
        requisitos: validarObligatorio(d.requisitos, 'Escribe los requisitos del puesto.'),
        prestaciones: validarObligatorio(d.prestaciones, 'Indica las prestaciones ofrecidas.'),
        telefono: d.postulacionTelefono ? validarTelefono(d.telefono, true) : '',
    })
}

export default function CrearVacante() {
    const navigate = useNavigate()
    const { crearVacante } = useEmpresaVacantes()

    const [datos, setDatos] = useState(INICIAL)
    const [errores, setErrores] = useState({})
    const [mensaje, setMensaje] = useState('')
    const [enviando, setEnviando] = useState(false)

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

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMensaje('')

        const nuevos = validar(datos)
        setErrores(nuevos)
        if (Object.keys(nuevos).length > 0) {
            setMensaje('Revisa los campos marcados en rojo.')
            enfocarPrimerError(nuevos, ORDEN)
            return
        }

        setEnviando(true)
        const { error } = await crearVacante({
            titulo: datos.titulo.trim(),
            categoria: datos.categoria,
            horario: datos.horario,
            ubicacion: datos.ubicacion.trim(),
            sueldo: Number(datos.sueldo),
            descripcion: datos.descripcion.trim(),
            requisitos: datos.requisitos.trim(),
            prestaciones: datos.prestaciones.trim(),
            postulacionTelefono: datos.postulacionTelefono,
            telefono: datos.postulacionTelefono ? limpiarTelefono(datos.telefono) : '',
        })
        setEnviando(false)

        if (error) {
            setMensaje(`No se pudo publicar la vacante: ${error.message}`)
            window.scrollTo({ top: 0, behavior: 'smooth' })
            return
        }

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
                            id="categoria"
                            etiqueta="Categoría *"
                            como="select"
                            opciones={CATEGORIAS}
                            value={datos.categoria}
                            onChange={cambiar}
                            error={errores.categoria}
                            required
                        />
                        <CampoFormulario
                            id="horario"
                            etiqueta="Horario *"
                            como="select"
                            opciones={HORARIOS}
                            value={datos.horario}
                            onChange={cambiar}
                            error={errores.horario}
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
                            id="sueldo"
                            etiqueta="Sueldo mensual ($) *"
                            type="number"
                            min="1"
                            step="any"
                            value={datos.sueldo}
                            onChange={cambiar}
                            error={errores.sueldo}
                            ayuda="Solo números, por ejemplo: 9500"
                            required
                        />
                        <CampoFormulario
                            id="descripcion"
                            etiqueta="Descripción de actividades *"
                            como="textarea"
                            completo
                            value={datos.descripcion}
                            onChange={cambiar}
                            error={errores.descripcion}
                            required
                        />
                        <CampoFormulario
                            id="requisitos"
                            etiqueta="Requisitos *"
                            como="textarea"
                            completo
                            value={datos.requisitos}
                            onChange={cambiar}
                            error={errores.requisitos}
                            required
                        />
                        <CampoFormulario
                            id="prestaciones"
                            etiqueta="Prestaciones *"
                            como="textarea"
                            completo
                            value={datos.prestaciones}
                            onChange={cambiar}
                            error={errores.prestaciones}
                            ayuda="Ejemplo: Prestaciones de ley, vales de despensa, bono de puntualidad."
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

                <Nota>La vacante se guardará como activa y podrás pausarla o cerrarla en cualquier momento.</Nota>

                <button className="btn btn-primario max-w" type="submit" disabled={enviando}>
                    {enviando ? 'PUBLICANDO…' : 'PUBLICAR VACANTE'}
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
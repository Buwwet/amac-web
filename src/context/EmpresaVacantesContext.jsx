import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const EmpresaVacantesContext = createContext(null)

export function EmpresaVacantesProvider({ children }) {
    const { perfil } = useAuth()
    const [vacantes, setVacantes] = useState([])
    const [cargando, setCargando] = useState(false)

    // Obtener vacantes de la empresa logueada junto con sus solicitudes y datos del candidato
    const getVacantes = useCallback(async () => {
        if (!perfil || perfil.rol !== 'empresa') {
            setVacantes([])
            return
        }

        setCargando(true)
        const { data, error } = await supabase
            .from('vacantes')
            .select(`
                id,
                empresa_id,
                titulo,
                sueldo,
                ubicacion,
                horario,
                categoria,
                descripcion,
                requisitos,
                prestaciones,
                telefono_contacto,
                estado,
                creada_en,
                solicitudes (
                    id,
                    estatus,
                    creada_en,
                    candidato:perfiles (
                        id,
                        nombre,
                        edad,
                        colonia,
                        experiencia
                    )
                )
            `)
            .eq('empresa_id', perfil.id)
            .order('creada_en', { ascending: false })

        setCargando(false)

        if (error) {
            console.error('Error al cargar vacantes:', error)
            return
        }

        const formateadas = (data || []).map((v) => ({
            ...v,
            fechaPublicacion: new Date(v.creada_en).toLocaleDateString('es-MX', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            }),
            aplicantes: (v.solicitudes || []).map((s) => ({
                id: s.id, // id de la solicitud
                estatus: s.estatus,
                nombre: s.candidato?.nombre || 'Candidato',
                edad: s.candidato?.edad ?? 'N/D',
                colonia: s.candidato?.colonia || 'No especificada',
                experiencia: s.candidato?.experiencia || 'Sin experiencia registrada',
            })),
        }))

        setVacantes(formateadas)
    }, [perfil])

    useEffect(() => {
        getVacantes()
    }, [getVacantes])

    // RF-019: Insertar vacante en Supabase
    const crearVacante = async (nueva) => {
        if (!perfil?.id) return { error: { message: 'No hay sesión de empresa activa.' } }

        const payload = {
            empresa_id: perfil.id,
            titulo: nueva.titulo,
            sueldo: Number(nueva.sueldo),
            ubicacion: nueva.ubicacion,
            horario: nueva.horario,
            categoria: nueva.categoria,
            descripcion: nueva.descripcion,
            requisitos: nueva.requisitos,
            prestaciones: nueva.prestaciones,
            telefono_contacto: nueva.postulacionTelefono ? nueva.telefono : null,
            estado: 'activa',
        }

        const { data, error } = await supabase
            .from('vacantes')
            .insert(payload)
            .select()
            .single()

        if (!error) {
            await getVacantes()
        }

        return { data, error }
    }

    // RF-021: Pausar / Reactivar / Cerrar vacante en Supabase ('activa' | 'pausada' | 'cerrada')
    const cambiarEstatusVacante = async (vacanteId, nuevoEstado) => {
        const { error } = await supabase
            .from('vacantes')
            .update({ estado: nuevoEstado })
            .eq('id', vacanteId)

        if (error) {
            console.error('Error al actualizar estado de vacante:', error)
            return
        }

        setVacantes((prev) =>
            prev.map((v) => (v.id === vacanteId ? { ...v, estado: nuevoEstado } : v))
        )
    }

    // RF-024: Cambiar estatus de solicitud en Supabase ('En revisión' | 'Aceptada' | 'Rechazada')
    const cambiarEstatusAplicante = async (vacanteId, solicitudId, nuevoEstatus) => {
        const { error } = await supabase
            .from('solicitudes')
            .update({ estatus: nuevoEstatus })
            .eq('id', solicitudId)

        if (error) {
            console.error('Error al actualizar estatus de solicitud:', error)
            return
        }

        setVacantes((prev) =>
            prev.map((v) => {
                if (v.id !== vacanteId) return v
                return {
                    ...v,
                    aplicantes: v.aplicantes.map((a) =>
                        a.id === solicitudId ? { ...a, estatus: nuevoEstatus } : a
                    ),
                }
            })
        )
    }

    return (
        <EmpresaVacantesContext.Provider
            value={{
                vacantes,
                cargando,
                getVacantes,
                crearVacante,
                cambiarEstatusVacante,
                cambiarEstatusAplicante,
            }}
        >
            {children}
        </EmpresaVacantesContext.Provider>
    )
}

export function useEmpresaVacantes() {
    return useContext(EmpresaVacantesContext)
}
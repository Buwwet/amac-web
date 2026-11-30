import { createContext, useContext, useState } from 'react'

const EmpresaVacantesContext = createContext(null)

// Datos iniciales de ejemplo para probar toda la funcionalidad al instante
const VACANTES_INICIALES = [
    {
        id: '1',
        titulo: 'Auxiliar de Almacén',
        descripcion: 'Carga, descarga, acomodo de mercancía y control básico de inventario.',
        salario: '$9,500 mensuales',
        ubicacion: 'Col. Centro, Monterrey',
        postulacionTelefono: true,
        telefono: '8112345678',
        estatus: 'Activa', // 'Activa' | 'Pausada' | 'Cerrada'
        fechaPublicacion: '25 Nov 2026',
        aplicantes: [
            {
                id: 'a1',
                nombre: 'Carlos Mendoza',
                edad: 26,
                colonia: 'Centro',
                experiencia: '2 años en almacén y manejo de patín hidráulico',
                estatus: 'En revisión', // 'En revisión' | 'Aceptada' | 'Rechazada'
            },
            {
                id: 'a2',
                nombre: 'Laura Ríos',
                edad: 31,
                colonia: 'Mitras Centro',
                experiencia: '3 años en logística y control de inventarios',
                estatus: 'Aceptada',
            },
        ],
    },
    {
        id: '2',
        titulo: 'Cajero / Atención a Clientes',
        descripcion: 'Cobro en caja, atención cordial al público y limpieza de área de trabajo.',
        salario: '$8,800 mensuales',
        ubicacion: 'San Nicolás de los Garza',
        postulacionTelefono: false,
        telefono: '',
        estatus: 'Pausada',
        fechaPublicacion: '20 Nov 2026',
        aplicantes: [
            {
                id: 'a3',
                nombre: 'Jorge Salinas',
                edad: 22,
                colonia: 'Anáhuac',
                experiencia: '1 año como cajero en tienda de autoservicio',
                estatus: 'En revisión',
            },
        ],
    },
]

export function EmpresaVacantesProvider({ children }) {
    const [vacantes, setVacantes] = useState(VACANTES_INICIALES)

    // RF-019: Crear vacante
    const crearVacante = (nueva) => {
        const vacanteCreada = {
            ...nueva,
            id: String(Date.now()),
            estatus: 'Activa',
            fechaPublicacion: new Date().toLocaleDateString('es-MX', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            }),
            aplicantes: [],
        }
        setVacantes((prev) => [vacanteCreada, ...prev])
    }

    // RF-021: Pausar / Reactivar / Cerrar vacante
    const cambiarEstatusVacante = (vacanteId, nuevoEstatus) => {
        setVacantes((prev) =>
            prev.map((v) => (v.id === vacanteId ? { ...v, estatus: nuevoEstatus } : v))
        )
    }

    // RF-024: Cambiar estatus de solicitud (En revisión / Aceptada / Rechazada)
    const cambiarEstatusAplicante = (vacanteId, aplicanteId, nuevoEstatus) => {
        setVacantes((prev) =>
            prev.map((v) => {
                if (v.id !== vacanteId) return v
                return {
                    ...v,
                    aplicantes: v.aplicantes.map((a) =>
                        a.id === aplicanteId ? { ...a, estatus: nuevoEstatus } : a
                    ),
                }
            })
        )
    }

    return (
        <EmpresaVacantesContext.Provider
            value={{ vacantes, crearVacante, cambiarEstatusVacante, cambiarEstatusAplicante }}
        >
            {children}
        </EmpresaVacantesContext.Provider>
    )
}

export function useEmpresaVacantes() {
    return useContext(EmpresaVacantesContext)
}
// src/lib/rutas.js
// Rutas de la app en un solo lugar. Todo vive bajo /user (ver main.jsx).
// Si cambian una ruta de las páginas de empresa o candidato, cámbienla aquí
// y el navbar, el login y RutaProtegida se actualizan solos.

export const RUTAS = {
    inicio: '/',
    login: '/login',
    registroCandidato: '/registro',
    registroEmpresa: '/registro-empresa',
    ayuda: '/ayuda',

    // Candidato
    perfilCandidato: '/perfil',
    misSolicitudes: '/mis-solicitudes',

    // Empresa
    empresaVacantes: '/empresa/vacantes',
    empresaCrearVacante: '/empresa/vacantes/nueva',
    empresaSolicitudes: '/empresa/solicitudes',
    perfilEmpresa: '/empresa/perfil',

    // Admin
    admin: '/admin',
}

// RF-008: después de iniciar sesión, cada rol va a su página principal.
// TODO: cuando exista la página del panel de empresa en React,
// cambiar RUTAS.inicio por RUTAS.empresaVacantes.
export function rutaInicioPorRol(rol) {
    if (rol === 'empresa') return RUTAS.empresaVacantes
    if (rol === 'admin') return RUTAS.admin
    return RUTAS.inicio
}


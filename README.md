# Importante

## How to view
Puedes ir directamente al sitio:


Link a Vercel: https://amac-web-six.vercel.app/

O puedes construirlo tú.


`npm install`

`.env.local` Se colocan los environment variables de la base de datos

`npm run dev` para correr el proyecto.


*Cuentas de Prueba*

Usuario

giorgiofurberini@gmail.com

pruebauser$


Empresa

contacto@espigaregia.mx

EspigaRegia$


# Integrantes y aportaciones
**Valeria Edith Rodarte Martínez**

Yo fui responsable de las páginas de `mis-solicitudes.html`, en la que los usuarios (adultos mayores) tienen acceso a la información sobre sus postulaciones y pueden cancelar aquellas que no han sido respondidas, y `registro.empresa.html`, en la que las empresas pueden registrarse para poder publicar sus vacantes. Asimismo, modifiqué los archivos .css (variables y componentes) para poder crear dichas páginas.

**Ricardo Miguel Villarreal De Ochoa**

Entrega 2:
Yo aporte los componentes globales del `Header`, `Navbar`, `Footer` y `HelpButton` que se usan en la mayoría de páginas,
Además de ser responsable de las páginas `index.html`, `vacante.html`, `empresa-vacantes-html`, `extra/mi-perfil.html`, `404.html` y los componentes que requirieron.

También dí de alta el Vercel (https://amac-web-six.vercel.app/).

Entrega 3:
Todos los componentes y páginas que cree en el entregable 2 los pase a React. Además fui el quien initializo toda la base de datos y puse las rutas para que el usuario pueda interactuar con la página. Tambien tome la desición de añadir un `image_url` a todas las tablas predeterminadas para tener logotipos y imagenes de vacante en nuestro sitio.


**Jorge Eduardo Furber Rodríguez** 

Entrega 2:
Yo hice todo lo relacionado a las interfaces que ven las empresas, siendo `Mi-perfil-empresa`, `panel-vacante-empresa` y `solicitudes-recibidas-empresa`. Por esto mismo, los diseños son un poco distintos (aunque se mantiene la paleta de colores y la base de la página como tal), ya que el usuario-empresa no necesita las mismas configuraciones que el usuario-empleado. Estas páginas permiten a los reclutadores de empresas gestionar sus vacantes, revisar las métricas y dar seguimiento a las solicitudes de candidatos.

**Manuel Pineda Arroyo**

Entrega 2:
Yo aporté los componentes de formularios `Tarjeta`, `GrupoCampos`, `CampoFormulario`, `Opcion`, `MensajeError` y `Nota`, que se usan en las páginas de acceso y registro,
además de las reglas de accesibilidad globales de `base.css` (foco visible y enlace "Saltar al contenido").
También soy responsable de las páginas `login.html` y `registro-candidato.html` y de los componentes que requirieron.

Entrega 3:
Hice en React las pantallas de inicio de sesión (RF-008), registro de candidato (RF-011, RF-012 y RF-013) y registro de empresa (RF-015), conectadas a Supabase Auth, y el navbar que cambia según la sesión y el rol, con el nombre del usuario y el botón SALIR (RF-009 y RF-010). Todas cumplen con la accesibilidad de RF-050: etiquetas visibles, foco visible y navegación con teclado. También pasé a React los componentes de formulario, corregí RutaProtegida y agregué rutas.js, validaciones.js y vercel.json.

# Diagrama de la base de datos
<img width="1212" height="580" alt="image" src="https://github.com/user-attachments/assets/dbc5d6a1-201b-49e1-a6fb-558769c94f03" />

RLS es muy importante para asegurarnos que los usuarios solo puedan interactuar con lo que deban.

# Requerimientos funcionales implementados

| Feature | Implementación hecha | Nivel de cumplimiento |
|---|---|---|
| Consultar vacantes (RF-001) | El listado lee de Supabase solo las vacantes con estado `activa`. | ✅ Completo |
| Filtrar vacantes (RF-002) | Filtros por horario y categoría. Falta el mensaje "No hay vacantes para mostrar" y el filtro "Fines de semana" no coincide con el valor guardado. | 🟡 Parcial |
| Detalle de vacante (RF-003) | Muestra puesto, empresa, sueldo, ubicación, horario, categoría, descripción, requisitos y prestaciones; el teléfono solo si la empresa lo habilitó. | ✅ Completo |
| Postularme (RF-004) | Botón POSTULARME con confirmación; la base de datos bloquea a candidatos no aprobados y postulaciones repetidas. Falta que la pantalla avise cuando se bloquea (hoy siempre dice "Postulación exitosa"). | 🟡 Parcial |
| Mis solicitudes (RF-005) | Lista de postulaciones con vacante, empresa y estatus; el estatus se actualiza en tiempo real; mensaje cuando no hay solicitudes. Falta mostrar la fecha de aplicación. | 🟡 Parcial |
| Cancelar solicitud (RF-006) | Botón con confirmación, solo en solicitudes "Enviada" o "En revisión". La pantalla intenta borrar la fila, pero no hay política RLS de borrado: la solicitud no se cancela en la base de datos. Debe cambiar el estatus a "Cancelada". | ❌ Pendiente |
| Buscar vacantes (RF-007) | Búsqueda por título y ubicación. Falta buscar por empresa, ignorar mayúsculas en lo que escribe el usuario y el mensaje sin resultados. | 🟡 Parcial |
| Iniciar sesión (RF-008) | Correo y contraseña; mensaje de campo obligatorio; mensaje genérico con datos incorrectos; redirige según el rol (candidato, empresa o admin). | ✅ Completo |
| Cerrar sesión (RF-009) | Botón SALIR en el navbar; cierra la sesión y regresa al inicio; las páginas protegidas mandan al login. | ✅ Completo |
| Acceso según el rol (RF-010) | `RutaProtegida` en todas las páginas de candidato, empresa y admin; navbar distinta por rol; políticas RLS en las tres tablas. | ✅ Completo |
| Registrar candidato (RF-011) | Nombre, apellidos, edad, colonia, correo, celular y contraseña; no permite correos repetidos; cuenta pendiente de aprobación. Falta: registro solo con celular, medio preferido, sexo, estudios y calle. | 🟡 Parcial |
| Perfil profesional (RF-012) | Experiencia laboral y habilidades en el registro, guardadas en `perfiles`. | ✅ Completo |
| Términos y privacidad (RF-013) | Ambas casillas obligatorias para registrarse. Falta guardar la fecha y la versión aceptada. | 🟡 Parcial |
| Editar perfil del candidato (RF-014) | Datos precargados (nombre, teléfono, colonia, edad, experiencia) y confirmación al guardar. | ✅ Completo |
| Registrar empresa (RF-015) | Nombre, giro, teléfono, colonia, correo y contraseña (versión simplificada de la Entrega 3). Falta: RFC, dirección completa y datos de contacto. | 🟡 Parcial |
| Editar perfil de empresa (RF-017) | Nombre, teléfono, colonia y giro precargados, con confirmación. Falta logo, banner y dirección completa. | 🟡 Parcial |
| Publicar vacante (RF-019) | Formulario con todos los campos obligatorios validados; teléfono solo si se eligen postulaciones por teléfono. | ✅ Completo |
| Mis vacantes (RF-020) | Lista de las vacantes de la empresa con fecha, estado y número de solicitudes. | ✅ Completo |
| Pausar / reactivar / cerrar vacante (RF-021) | Botones para pausar, reactivar y cerrar; la vacante pausada desaparece del listado público. Falta editar los datos de la vacante. | 🟡 Parcial |
| Solicitudes recibidas (RF-022) | Por vacante: nombre, edad, colonia y experiencia del candidato. | ✅ Completo |
| Cambiar estatus de solicitud (RF-024) | Selector En revisión / Aceptada / Rechazada; el candidato lo ve en Mis solicitudes. | ✅ Completo |
| Accesibilidad (RF-050) | Login, registros y publicar vacante: etiquetas visibles, errores accesibles, foco visible y teclado. En otras páginas faltan detalles (p. ej. el ícono de filtros no se puede usar con teclado). | 🟡 Parcial |
| Botón Llamar (RF-051) | El detalle muestra el teléfono cuando la vacante lo tiene. Falta el botón "Llamar" (`<a href="tel:...">`). | 🟡 Parcial |
| Ayuda de AMAC (RF-052) | Botón de ayuda visible en todas las páginas y teléfono en el pie. Falta que el número permita llamar y la página de ayuda. | 🟡 Parcial |
| Aprobar candidatos (RF-054) | Panel de administrador para aprobar o revocar cuentas de candidatos y empresas. Requiere políticas RLS para que el admin vea todos los perfiles y cambie `aprobado`. | 🟡 Parcial |

# Estilos

Para los estilos tomamos en base el kit de estilo que proporciono AMAC y los requerimientos proporcionados por el profesor. Como hemos mencionado antes, decidimos en aumentar el tamaño de texto regular y en botones para ser más accesibles. Lo bueno del CSS es que podemos cambiar esto en un instante.

**Estilos actuales:**

```css
/* css/variables.css */

/* Google fonts */
@import url('https://fonts.googleapis.com/css2?family=Baskervville:ital,wght@0,400..700;1,400..700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');
:root {
  /* Colores (copiar los hex de los estilos de Figma) */
  --color-primario: #202945;
  --color-texto: #111827;
  --color-fondo: #ffffff;
  
  --color-acento: #FF815C;
  --color-complemento: #A8A8A8;
  
  --color-exito: #15803d;
  --color-error: #b91c1c;
  
  --color-aceptado: #91d38e;
  --color-pendiente: #d4d184;
  --color-rechazado: #da7676;
  
  --color-btn-inhabilitado: #dbdbdb;
  --color-texto-inhabilitado: #818181;
  
  /* Tipografía */
  --fuente-base: "Work Sans", system-ui, sans-serif;
  --fuente-header: "Baskervville", serif;
  --texto-base: 2.15rem; /* 18 px */
  --texto-h2: 1.5rem;
  --texto-h1: 2rem;
  /* Espaciados y bordes */
  --espacio-s: 0.5rem;
  --espacio-m: 1rem;
  --espacio-l: 2rem;
  --radio: 0.75rem;
  
  /*login y registro */
  --color-error-fondo: #fdecea;
  --color-azul-suave: #cae4ef; /* manual de marca */
  --color-acento-oscuro: #f2663c; /* hover de botones */
  --altura-control: 3.5rem; /* campos y botones cómodos de tocar */

}
```
# Componentes identificados

* `Header`
* `NavBar`
* `Searchbar`
* `Popup`
* `ListadoVacanteItem`
* `BottonAyuda`
* `Footer`
* `DetalleVacante`
* `TarjetaPostulacion`
* `EstadoSolicitud`
* `CampoFormulario`
* `BotonCancelar`
* `BotonEnviar`


# Capturas de `index.html`

Imagen del desktop

<img width="1920" height="1080" alt="index_desktop" src="https://github.com/user-attachments/assets/39a5a310-bea2-4837-bf12-d65b8c71849c" />


Imagen del móvil

<img width="380" height="1928" alt="index_movil" src="https://github.com/user-attachments/assets/210b4d2c-f36a-414c-a200-a370383bc057" />


# Puntuación de Lighthouse

<img width="403" height="498" alt="Screenshot 2026-11-09 213847" src="https://github.com/user-attachments/assets/d0536784-a917-4635-837a-62e3973a0796" />


# Recursos usados
## Atribuciones de fotografías
[Foto supermercado] - Nathália Rosa en Unspash https://unsplash.com/photos/grocery-store-aisle-with-stocked-shelves-rWMIbqmOxrY

[Foto persona] - engin akyurt en Unsplash https://unsplash.com/photos/man-in-blue-button-up-shirt-GQeHbaf05Z0

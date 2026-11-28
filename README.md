# Dashboard Académico - Examen Final Desarrollo Web

Aplicación web desarrollada como evidencia final para la asignatura de Desarrollo de Aplicaciones Web y Sistemas Operativos.

##  Tecnologías Usadas
*   **Vue 3** (Composition API) - Framework front-end.
*   **Vite** - Herramienta de construcción y servidor de desarrollo.
*   **JavaScript** - Lógica y asincronía.
*   **CSS Vanilla** - Estilos y diseño responsive.

##  Instalación y Ejecución Local
1. Clona este repositorio:
   `git clone https://github.com/kavegari-crypto/Dashboard-academico.git`
2. Entra a la carpeta del proyecto:
   `cd dashboard-academico`
3. Instala las dependencias:
   `npm install`
4. Ejecuta el servidor de desarrollo:
   `npm run dev`

##  Descripción Funcional
El sistema es un Dashboard Académico que permite visualizar una lista de estudiantes. 
*   Consume datos asíncronos desde un archivo JSON local (simulando una API).
*   Muestra un estado de **carga (loading)** mientras espera la respuesta.
*   Muestra un estado de **error** con opción de reintentar.
*   Muestra un estado **vacío** si los filtros no arrojan resultados.
*   Permite filtrar por **nombre** y por **programa académico**.
*   Calcula dinámicamente indicadores como el total de estudiantes y el promedio general.

##  Enlace de Despliegue
Puedes ver el proyecto en vivo aquí: [dashboard-academico.netlify.app](https://dashboard-academico.netlify.app)

##  Autores
*   Kamila Alejandra Vega Rincon 0192723
*   Maria Jose Vega Coronel 0192749
# 🎮 Tienda de Videojuegos (Angular + Bootstrap)

Este proyecto es una aplicación web Single Page Application (SPA) desarrollada con **Angular 17** y **Bootstrap 5**, diseñada para simular una tienda de videojuegos moderna y responsiva.

## 📋 Descripción General

La aplicación se centra en el desarrollo Frontend, gestionando el estado de la aplicación mediante un servicio en cliente (mock data). Permite a los usuarios navegar entre una vista de tienda pública y un panel de administración privado.

### Características Principales

- **🛒 Catálogo de Juegos (Shop)**:
  - Vista de cuadrícula responsive que se adapta a móviles y escritorio.
  - Tarjetas de productos con imagen, título, descripción y categoría.
  - **Precios Dinámicos**: Los precios se generan aleatoriamente en el servicio para simular variedad.
- **⚙️ Panel de Administración**:
  - Gestión de inventario (CRUD simulado).
  - **Agregar Juegos**: Formulario con validación para añadir nuevos títulos al catálogo.
  - **Editar Juegos**: Función para cargar datos existentes y actualizar la información de un juego.
  - **Eliminar Juegos**: Opción para borrar items del listado.
  - Los cambios persisten en memoria mientras la aplicación está abierta (BehaviorSubject).
- **🔒 Autenticación**:
  - Página unificada de Login y Registro.
  - Validación de campos: Correo, Nickname, Contraseña y Confirmación de Contraseña.
  - Alternancia dinámica entre formularios sin recargar.
- **📱 Diseño Responsive**:
  - Interfaz moderna utilizando el sistema de grillas y componentes de Bootstrap 5.
  - Tema oscuro (Dark Mode) para una estética "gaming".
- **🔄 Enrutamiento SPA**:
  - Navegación fluida sin recargas de página entre las secciones.

## 🛠️ Tecnologías Utilizadas

- **Angular 17**: Framework principal (Standalone Components, Signals, Router).
- **Bootstrap 5**: Framework CSS para estilos y responsive design.
- **RxJS**: Manejo de estado reactivo (BehaviorSubjects).
- **TypeScript**: Lógica de negocio tipada.

## 🚀 Instalación y Ejecución

Si acabas de clonar o descargar este proyecto:

1.  **Instalar dependencias**:
    Abre una terminal en la carpeta raíz del proyecto y ejecuta:

    ```bash
    npm install
    ```

2.  **Iniciar el servidor de desarrollo**:

    ```bash
    ng serve
    ```

3.  **Ver la aplicación**:
    Abre tu navegador y ve a `http://localhost:4200`.

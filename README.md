# Biblioteca de Técnicas de Artes Marciales (AAMM)

Aplicación web para la gestión, consulta y visualización de técnicas de artes marciales con soporte multimedia y control de accesos por roles.

## 🌐 Acceso a la Aplicación
Se puede acceder a través de la siguiente URL:

**[https://aamm.alsdev.com](https://aamm.alsdev.com)**

> **Acceso demo (sin registro):** Puedes probar la aplicación directamente pulsando el botón *"Entrar como invitado (demo)"* en la pantalla de inicio de sesión o usando las credenciales compartidas:
> - **Email:** `invitado@a.com`
> - **Contraseña:** `12345678`
---

## 🚀 Características Principales

### Para Usuarios
* **Diseño Moderno y Adaptable:** Interfaz Web Responsive optimizada al milímetro para móviles, tablets y ordenadores.
* **Modo Oscuro Integrado:** Selector nativo para conmutar fácilmente entre interfaz clara y oscura.
* **Sistema de Autenticación Seguro:**
  * Registro de usuarios con validación de identidad mediante envío de email de verificación.
  * Inicio de sesión protegido utilizando cookies de seguridad cifradas (`HttpOnly`).
  * Panel de perfil con opciones para cambiar contraseña y eliminación definitiva de la cuenta.
* **Buscador Avanzado y Biblioteca:** Consulta rápida de técnicas con filtrado dinámico, ordenación y sistema de paginación eficiente.
* **Fichas de Detalle Multimedia:** Visualización interactiva de cada técnica, taxonomías asociadas y reproductor de vídeo integrado con medidas que dificultan la descarga directa del archivo.
* **Parrilla de Horarios:** Consulta pública de los horarios y clases de la escuela organizados por días de la semana.
* **Sección Acerca de:** Información corporativa y detalles técnicos sobre la plataforma web.

### Para Administradores (Panel de Control)
* **Gestión de Técnicas:** Control total para crear, editar y borrar las técnicas del catálogo.
* **Gestión de Usuarios:** Panel administrativo para activar cuentas, banear infractores, forzar cambios de contraseña o eliminar usuarios.
* **Mantenimiento de Taxonomías:** Herramientas para añadir y purgar Disciplinas y Etiquetas.
* **Administración Multimedia:** Subida directa de archivos de vídeo al servidor y borrado físico de los mismos.
* **Control de Horarios:** Panel específico para añadir y editar clases en línea con flujos de trabajo protegidos contra borrados accidentales.
* **Automatización con Telegram:** Notificación instantánea en canal de Telegram cuando un usuario valida su mail, permitiendo su activación en el sistema directamente haciendo clic desde la propia app de Telegram.
* **Monitorización del Sistema:** Pantalla web de visualización de logs en tiempo real respaldada por un sistema de log dual (escritura simultánea en la terminal de salida y en ficheros de disco duro).
---

## 🛠️ Tecnologías Utilizadas
* **Backend**: Python 3.10+, FastAPI (Asíncrono), Uvicorn.
* **Base de Datos**: SQL Server / MySQL (gestionado mediante SQLAlchemy ORM).
* **Seguridad**: Tokens JWT (PyJWT), Hashes seguros con Passlib (bcrypt), Cookies HttpOnly / Secure Flags.
* **Frontend**: HTML5, Jinja2 Templates, Tailwind CSS (Layout adaptable y soporte nativo Dark Mode) y JavaScript vanilla (ES6+).
* **Integraciones**: Telegram Bot API para administración remota.
* **Despliegue**: Docker, Cloudflare (CDN/Proxy y caché).


---

## 🛠️ YAML para despliegue desde Docker

```YAML
version: '3.8'

services:
  aamm-app:
    build: 
      context: https://github.com/ALSREPO/web_aamm.git#main
      dockerfile: Dockerfile
    container_name: aamm-app
    restart: always
    labels:
      - "com.centurylinklabs.watchtower.enable=false"
    
    environment:
      - TZ=Europe/Madrid
      - PYTHONUNBUFFERED=1  # Solución para los prints

    volumes:
      # MAPEAMOS EL .env del servidor al .env interno
      - /home/usuario/Web/web_aamm/.env.main:/app/.env
      # MAPEAMOS LOS VÍDEOS
      - /home/usuario/Web/web_aamm/videos:/app/videos_privados
      # MAPEAMOS LOS LOGS
      - /home/usuario/Web/web_aamm/logs_main:/app/logs
      # Guarda los paquetes de pip en un volumen seguro de Docker
      - cache_static_main:/app/static
      
    dns:
      - 8.8.8.8
      - 8.8.4.4
    extra_hosts:
      - "host.docker.internal:host-gateway"
    ports:
      - "8893:8888"  
```


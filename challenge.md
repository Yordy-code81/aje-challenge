# Reto de Desarrollo FullStack

[cite_start]**Autor:** Transformación Digital [cite: 2, 7]  
[cite_start]**Año:** 2025 [cite: 7]  
[cite_start]**Versión:** 1.0 [cite: 7]  

> [cite_start]*"You can only manage what you measure."* [cite: 3]

---

## 1. INTRODUCCIÓN
AJE actualmente se encuentra en proceso de selección de candidatos para el perfil de desarrollador Fullstack que participará en los futuros proyectos del área. [cite_start]Para validar la experiencia del postulante se ha planteado el siguiente reto de desarrollo[cite: 24].

## 2. ALCANCE
[cite_start]Este desafío de programación consiste en construir una aplicación web completa que implemente las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para la gestión de registros de clientes, incorporando una integración con una API pública de prueba y la actualización de datos en un repositorio relacional[cite: 26].

## 3. OBJETIVOS DEL RETO
* [cite_start]Crear una interfaz de usuario (Frontend) moderna y reactiva con SPA[cite: 29].
* [cite_start]Implementar una API REST (Backend) robusta con operaciones CRUD que cumpla con una Arquitectura Limpia y exponga sus APIs con Open API 3.0 y documentado con Swagger[cite: 30].
* [cite_start]El backend debe integrarse con una API pública para completar las operaciones y almacenar los resultados en el repositorio de datos[cite: 31].
* [cite_start]Implementar el Backend usando un ORM para acceder a la base de datos relacional (PostgreSQL)[cite: 32].
* [cite_start]Implementar pruebas siguiendo Test-Driven Development (TDD)[cite: 33].

## 4. COMPONENTES DEL RETO
El flujo de la arquitectura solicitada funciona de la siguiente manera:
1. [cite_start]El frontend (React) realiza solicitudes a los endpoints del backend API REST[cite: 36].
2. [cite_start]El backend procesa las solicitudes (crea, lee, actualiza o elimina registros) invocando a los métodos de la API Pública usando los endpoints de `https://retoolapi.dev/`[cite: 37].
3. [cite_start]Luego, el backend guarda los datos en una tabla en la BD Postgresql[cite: 38].
4. [cite_start]El frontend muestra los resultados de cada operación procesada por el backend[cite: 39].
5. [cite_start]Los componentes de frontend, backend y base de datos se ejecutan en contenedores Docker[cite: 40].

---

## 5. REQUERIMIENTOS

### 5.1. BASE DE DATOS
[cite_start]Crear una base de datos en POSTGRESQL llamada **retoDB** y una tabla llamada **cliente** con los siguientes campos (los campos pueden variar según el payload de la API externa)[cite: 43]:

| Campo | Tipo de Dato | Restricción | Descripción |
| :--- | :--- | :--- | :--- |
| **id** | INTEGER | PRIMARY KEY | Identificador único del cliente. |
| **nombres** | VARCHAR(255) | NOT NULL | Nombres y apellidos del cliente. |
| **email** | VARCHAR(255) | UNIQUE, NOT NULL | Correo electrónico. |
| **telefono** | VARCHAR(50) | NULL | Número de teléfono. |
| **fecha_creacion** | TIMESTAMP | NOT NULL | Fecha de registro. |
| **estado** | INTEGER | NOT NULL | Estado del cliente. 1 activo y 0 no activo. |

[cite_start][cite: 44]

### 5.2. BACKEND EN NODEJS o PYTHON
[cite_start]El backend deberá exponer al frontend una API REST con **OPEN API 3.0** con los siguientes métodos[cite: 46]:

| Método HTTP | Endpoint | Descripción |
| :--- | :--- | :--- |
| **POST** | `/api/clientes` | Crear un nuevo registro de cliente invocando primero al endpoint del API método POST y luego guarda los datos del cliente en la tabla cliente. Crear un número random integer para generar el código único del cliente. Retorna el id del cliente creado. |
| **GET** | `/api/clientes` | Consultar y obtener todos los registros de clientes. Consulta los datos de la tabla clientes en la BD Postgresql y retorna todos los datos de los clientes registrados. |
| **GET** | `/api/clientes/:id` | Consultar y obtener un cliente por su id. Busca en la tabla cliente por el id y retorna los datos del cliente. |
| **PUT** | `/api/clientes/:id` | Actualizar un registro de cliente existente. Invocando primero al endpoint del API método PUT y luego guarda los datos del cliente en la tabla cliente. |
| **DELETE** | `/api/clientes/:id` | Eliminar un registro de cliente. Invocando primero al endpoint del API método DELETE y luego elimina lógicamente los datos del cliente de la tabla cliente. |

[cite_start][cite: 47]

### 5.3. INTEGRACION API PUBLICA (RETOOL.COM)
* [cite_start]Se debe crear una API de TEST usando la herramienta online [https://retool.com/api-generator](https://retool.com/api-generator)[cite: 49].
* [cite_start]Una vez generada la data de prueba y los endpoints, usarlos para el reto[cite: 50].
* El Backend debe realizar una petición por cada operación POST, PUT, DELETE a la API publicada, por ejemplo: `https://retoolapi.dev/YOUR_RESOURCE_ID/clientes` (o la ruta del recurso generado)[cite: 51].

### 5.4. FRONTEND
* **Pantalla de Registro (Create):**
  * Formulario para ingresar los datos del cliente: Nombre, Email, Teléfono, etc[cite: 54].
  * [cite_start]Validación de los campos de entrada[cite: 55].
  * [cite_start]Al hacer submit, los datos se enviarán al backend por el método POST[cite: 56].
  * Deberá mostrar el listado de clientes actualizado con el nuevo registro[cite: 57].
* **Pantalla de Consulta (Read):**
  * Mostrar una lista de los clientes registrados[cite: 59].
  * [cite_start]Obtendrá los datos del cliente usando el método GET[cite: 60].
  * [cite_start]Cada cliente debe tener botones para editar o eliminar su registro[cite: 61].
* **Pantalla de Edición (Update):**
  * [cite_start]Al hacer clic en un cliente desde la lista de consulta, se abrirá un formulario con los datos del cliente[cite: 63].
  * [cite_start]Usará el método GET por el id del cliente seleccionado[cite: 64].
  * Permitirá actualizar los datos y luego enviarlos al backend para que se modifiquen[cite: 65].
  * [cite_start]Usará el método PUT con los datos del cliente[cite: 66].
  * [cite_start]Deberá mostrar el listado de clientes actualizado con el registro modificado[cite: 67].
* **Pantalla de Eliminación (Delete):**
  * [cite_start]Permitir eliminar un cliente seleccionado en la lista[cite: 69].
  * [cite_start]Al hacer click en el botón o link eliminar, se debe hacer una solicitud al backend para eliminar el cliente de la base de datos[cite: 70].
  * Usará el método DELETE del backend[cite: 71].
  * [cite_start]Deberá mostrar el listado de clientes actualizado sin el registro[cite: 72].

---

## 6. TECNOLOGIAS RECOMENDADAS
[cite_start]A continuación, el stack tecnológico base[cite: 74]:
* **Frontend:**
  * [cite_start]React (v18 o superior) [cite: 76]
  * [cite_start]React Router [cite: 77]
  * Fetch API [cite: 78]
  * [cite_start]Bootstrap o Material UI (opcional para estilos) [cite: 79]
* **Backend:**
  * [cite_start]Node.js con Express o Python con Flask/FastAPI [cite: 81]
  * Axios o Requests para consumir la API externa [cite: 82]
  * [cite_start]Pycircuitbreaker (Python) o CircuitBreaker para NodeJS [cite: 83]
  * [cite_start]Se recomienda usar un ORM como Sequelize para Node.js o SQLAlchemy para Python[cite: 84].
* **Base de datos:**
  * [cite_start]PostgreSQL 17.x o superior [cite: 86]
* **Entorno:**
  * [cite_start]Docker 22.x o superior [cite: 88]
* **Calidad de código:**
  * [cite_start]Usar plugin SonarQube para el IDE de desarrollo[cite: 90].

---

## 7. CRITERIOS DE EVALUACION DEL RETO
* [cite_start]Estructura del proyecto de frontend y backend usando **Clean Architecture**[cite: 93].
* Ejecución exitosa de todas las **pruebas unitarias** considerando flujo de excepciones[cite: 94].
* [cite_start]Implementar **validación de formularios** en el Frontend y mensajes de confirmación de éxito o fallo[cite: 95].
* Implementar **validación de datos de entrada** en los métodos del Backend. [cite_start]Uso correcto de los códigos de respuesta HTTP[cite: 96].
* Documentación de API de backend con **Swagger y OPEN API 3.0**[cite: 97].
* [cite_start]Implementación de **Patrón Circuit Breaker** para la integración con el API pública de prueba[cite: 98].
* [cite_start]Cumplimiento de métricas de calidad de código usando scanner de la herramienta **SonarQube**[cite: 99].
* Uso de **Docker y docker-compose** para el despliegue local de la aplicación (Frontend, Backend y PostgreSQL)[cite: 100].
* [cite_start]Elaboración de archivo **README** con el procedimiento de instalación y ejecución[cite: 101].

## 8. ENTREGABLE
[cite_start]El código deberá entregarse en un archivo zip conteniendo el nombre del participante y su apellido[cite: 103].
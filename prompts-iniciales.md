# prompt 1: actualizar openspec/config.yaml
Quiero que actualices el archivo `openspec/config.yaml` con contexto útil para OpenSpec a partir de la documentación existente del proyecto.

Objetivo:
- Leer y analizar la carpeta `docs/`.
- Revisar especialmente estos archivos:
  - `docs/api-spec.yml`
  - `docs/backend-standards.mdc`
  - `docs/base-standards.mdc`
  - `docs/data-model.md`
  - `docs/development_guide.md`
  - `docs/documentation-standards.mdc`
  - `docs/frontend-standards.mdc`
- Extraer solo la información de interés para guiar futuras propuestas, diseños, tareas y specs de OpenSpec.
- Añadir esa información al archivo `openspec/config.yaml`.

Instrucciones importantes:
- No copies literalmente todo el contenido de los documentos.
- Resume de forma estructurada el contexto del proyecto.
- Mantén el YAML válido.
- Si `openspec/config.yaml` ya tiene contenido, consérvalo y amplíalo sin romper su estructura.
- Usa una sección `context: |` para el contexto global del proyecto.
- Usa una sección `rules:` para reglas aplicables a `proposal`, `design`, `specs` y `tasks`.
- Incluye referencias explícitas a los documentos de `docs/` que deben consultarse según el tipo de cambio.
- No crees `openspec/project.md`.
- No modifiques código de backend ni frontend.
- No modifiques archivos dentro de `openspec/changes/` ni `openspec/specs/`.
- No inventes información que no esté en la documentación.
- Si falta información importante, añade una nota breve en el propio `config.yaml` indicando qué falta documentar.

Estructura deseada aproximada:

```yaml
schema: spec-driven

context: |
  [Resumen del proyecto]
  [Estructura principal]
  [Stack técnico si aparece en docs]
  [Convenciones relevantes]
  [Documentación que debe consultarse antes de cambios]
  [Reglas sobre API, backend, frontend, datos, tests y documentación]

rules:
  proposal:
    - [Reglas para propuestas]
  design:
    - [Reglas para diseño técnico]
  specs:
    - [Reglas para requisitos y escenarios]
  tasks:
    - [Reglas para tareas de implementación]
```

# prompt 2: Planificar migración de base de datos
Planifica una migración inicial de base de datos usando la información del proyecto.

Objetivo:
- Leer `docs/data-model.md` para entender el modelo de datos.
- Leer `docker-compose.yml` para identificar:
  - motor de base de datos usado
  - nombre del servicio de base de datos
  - puerto expuesto
  - usuario
  - contraseña
  - nombre de la base de datos
  - variables de entorno relevantes
- Revisar el backend para detectar si ya existe una herramienta de migraciones, por ejemplo:
  - Alembic
  - Prisma
  - TypeORM
  - Sequelize
  - Knex
  - Django migrations
  - Laravel migrations
  - SQLAlchemy
  - Drizzle
  - Flyway
  - Liquibase
  - scripts SQL propios

Instrucciones importantes:
- No inventes tablas, columnas, tipos ni relaciones que no estén en `docs/data-model.md`.
- Si el modelo de datos está incompleto o ambiguo, detente y explícame qué falta antes de crear la migración.
- No modifiques datos existentes.
- No borres tablas existentes.
- No ejecutes comandos destructivos.
- No uses `DROP DATABASE`, `DROP SCHEMA`, `TRUNCATE`, ni `DELETE`.
- Si la base de datos ya tiene tablas, inspecciona el estado actual antes de aplicar la migración.
- Si ya existe un sistema de migraciones en el backend, úsalo.
- Si no existe sistema de migraciones, propón primero una opción compatible con el stack del proyecto antes de crear archivos.
- Usa la configuración real encontrada en `docker-compose.yml`; no uses credenciales inventadas.
- Si hay `.env`, `.env.example` o variables referenciadas desde Docker Compose, revísalas para resolver la configuración.
- Mantén la migración idempotente en la medida de lo posible.
- Añade índices y claves foráneas solo si están documentados en `docs/data-model.md`.
- Respeta las convenciones del proyecto documentadas en:
  - `docs/backend-standards.mdc`
  - `docs/base-standards.mdc`
  - `docs/development_guide.md`

Pasos a seguir:
1. Analiza `docs/data-model.md`.
2. Analiza `docker-compose.yml`.
3. Identifica el stack de backend y el sistema de migraciones existente.
4. Resume el modelo de datos detectado.
5. Resume la configuración de base de datos detectada.
6. Indica qué herramienta de migración vas a usar y por qué.
7. Genera la migración inicial.
8. Levanta los servicios necesarios con Docker Compose si no están activos.
9. Ejecuta la migración contra la base de datos definida en `docker-compose.yml`.
10. Verifica que las tablas, columnas, claves primarias, claves foráneas e índices se hayan creado correctamente.
11. Muéstrame:
    - archivos creados o modificados
    - comandos ejecutados
    - resultado de la verificación
    - cualquier advertencia o información ambigua detectada

Restricciones:
- No modifiques frontend.
- No cambies `docs/data-model.md`.
- No cambies `docker-compose.yml` salvo que sea estrictamente necesario y antes explícame por qué.
- No generes datos seed salvo que te lo pida explícitamente.
- No hagas cambios fuera del sistema de migraciones.

# prompt 3: Después de responder algunas preguntas y revisar el plan. Lo aplicamos
apply

# prompt 4: Enriquecer historia de usuario
/enrich-us Añadir Candidato al Sistema
Como reclutador,
Quiero tener la capacidad de añadir candidatos al sistema ATS,
Para que pueda gestionar sus datos y procesos de selección de manera eficiente.

Criterios de Aceptación:

Accesibilidad de la función: Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.

Formulario de ingreso de datos: Al seleccionar la opción de añadir candidato, se debe presentar un formulario que incluya los campos necesarios para capturar la información del candidato como nombre, apellido, correo electrónico, teléfono, dirección, educación y experiencia laboral.

Validación de datos: El formulario debe validar los datos ingresados para asegurar que son completos y correctos. Por ejemplo, el correo electrónico debe tener un formato válido y los campos obligatorios no deben estar vacíos.

Carga de documentos: El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.

Confirmación de añadido: Una vez completado el formulario y enviada la información, debe aparecer un mensaje de confirmación indicando que el candidato ha sido añadido exitosamente al sistema.

Errores y manejo de excepciones: En caso de error (por ejemplo, fallo en la conexión con el servidor), el sistema debe mostrar un mensaje adecuado al usuario para informarle del problema.

Accesibilidad y compatibilidad: La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.

Notas:

La interfaz debe ser intuitiva y fácil de usar para minimizar el tiempo de entrenamiento necesario para los nuevos reclutadores.

Considerar la posibilidad de integrar funcionalidades de autocompletado para los campos de educación y experiencia laboral, basados en datos preexistentes en el sistema.

Tareas Técnicas:

Implementar la interfaz de usuario para el formulario de añadir candidato.

Desarrollar el backend necesario para procesar la información ingresada en el formulario.

Asegurar la seguridad y privacidad de los datos del candidato.

# Prompt 5: Uso openspec para que cree la propuesta de cambio de la tarea enriquecida
/openspec-propose enhanced User story

# Prompt 6: Aplicar los cambios de la porpuesta add-candidate
/openspec-apply-change add-candidate

# Prompt 7: Durante la ejecución hubo un problema con la implementación de upload. Así que le pedí que comprobar que todo estaba correctamente ejecutado
Estamos cerrando el cambio OpenSpec `add-candidate`.

Antes de archivar nada, haz una revisión completa de implementación.

Objetivo:
Comprobar que todo lo definido en `openspec/changes/add-candidate/` está implementado correctamente y que no hay cambios fuera de alcance.

Revisa:
- `openspec/changes/add-candidate/proposal.md`
- `openspec/changes/add-candidate/design.md`, si existe
- `openspec/changes/add-candidate/tasks.md`
- specs dentro de `openspec/changes/add-candidate/specs/`
- `docs/api-spec.yml`
- backend
- frontend
- tests

Verifica especialmente:
1. Qué tareas de `tasks.md` están completadas.
2. Qué tareas siguen pendientes.
3. Si alguna tarea fue marcada como completada sin evidencia suficiente.
4. Si el endpoint de candidate creation funciona según la spec.
5. Si el comportamiento de `/upload` está implementado, documentado y probado.
6. Si `/upload` estaba realmente dentro del alcance aprobado o fue inferido durante la implementación.
7. Si se añadieron dependencias nuevas, como `multer`, y si están justificadas.
8. Si `docs/api-spec.yml` está alineado con lo implementado.
9. Si hay cambios no relacionados con `add-candidate`.
10. Si hay deuda técnica o riesgos pendientes.

Ejecuta las verificaciones necesarias:
- tests de backend
- tests de frontend, si aplica
- lint/typecheck, si existen
- validación de Prisma o migraciones, si aplica
- revisión de rutas API disponibles
- revisión de errores de build

No archives el cambio todavía.

Al final dame un informe con:
- resumen de archivos modificados
- comandos ejecutados y resultados
- tareas completadas con evidencia
- tareas pendientes
- problemas encontrados
- recomendación: listo para archivar / no listo para archivar

Haz una auditoría específica de `/upload`.

Revisa:
- `docs/api-spec.yml`
- rutas del backend
- controladores
- servicios
- middleware
- tests
- dependencias instaladas

Necesito saber:
1. Si `/upload` está definido en la API spec.
2. Qué método usa: POST, multipart/form-data, etc.
3. Qué tipos de archivo permite.
4. Qué tamaño máximo permite.
5. Qué respuesta devuelve.
6. Si la implementación coincide exactamente con `docs/api-spec.yml`.
7. Si hay tests para:
   - archivo válido
   - tipo inválido
   - tamaño máximo
   - ausencia de archivo
   - error interno
8. Si el frontend lo usa correctamente.
9. Si hay riesgos de seguridad: path traversal, nombres de archivo, validación MIME, almacenamiento local, límites de tamaño.
10. Qué falta corregir.

No cambies código todavía. Solo audita y dame conclusiones.

# promtp 8: Tras analizar el resultado hice meta prompting usando chatGPT para analizar la respuesta y construir un prompt para continuar.
Vamos a cerrar correctamente el cambio OpenSpec `add-candidate`.

Decisión de alcance:
- `/upload` NO se implementará dentro de este cambio.
- `/upload` debe moverse a un cambio OpenSpec separado posterior.
- Este cambio `add-candidate` debe limitarse a la creación de candidatos y al uso opcional de metadata de CV si ya está definida como parte de CreateCandidateRequest.

Tareas que debes hacer ahora:

1. Arregla el fallo de build del frontend:
   - Corrige el error TS2802 en `CreateCandidatePage.tsx`.
   - No cambies `tsconfig` salvo que sea estrictamente necesario.
   - Preferentemente evita `educations.entries()` si el target actual es ES5.
   - Después ejecuta `npm run build` en frontend y confirma que pasa.

2. Revisa `openspec/changes/add-candidate/tasks.md`:
   - Desmarca o deja pendientes las tareas 2.1 y 2.2 relacionadas con `/upload`.
   - Si 5.1/5.2 están marcadas como completadas pero la API spec todavía contiene `/upload` como parte de este cambio, corrige el estado.
   - No marques como completada ninguna tarea sin evidencia.

3. Corrige el alcance documental:
   - Si `docs/api-spec.yml` ya contenía `/upload` antes de este cambio, no lo elimines necesariamente, pero deja claro que no forma parte de `add-candidate`.
   - Si `/upload` fue añadido por este cambio y no se va a implementar ahora, elimínalo de este cambio o muévelo conceptualmente a un futuro cambio OpenSpec.
   - Asegura que `POST /candidates` está alineado entre spec, backend y frontend.

4. Revisa el frontend:
   - Confirma si el formulario de alta de candidato usa únicamente campos soportados por `POST /candidates`.
   - Si hay campos de CV, deben ser metadata opcional ya aceptada por `CreateCandidateRequest`.
   - No debe intentar subir archivos reales si `/upload` no existe.

5. Ejecuta verificaciones:
   - Backend: `npm test`
   - Backend: `npm run build`
   - Frontend: `npm test`
   - Frontend: `npm run build`
   - Si existe lint/typecheck separado, ejecútalo también.

6. Dame un informe final con:
   - Archivos modificados.
   - Comandos ejecutados y resultado.
   - Tareas OpenSpec completadas con evidencia.
   - Tareas pendientes.
   - Confirmación explícita de que `/upload` queda fuera de alcance de `add-candidate`.
   - Recomendación final: listo/no listo para archivar.

No archives todavía. Solo deja el cambio listo para revisión.

# Prompt 9: ejecuto el comando /commit para obtener el texto de los cambios
/commit

# Prompt 10: Durante la implementación hublo problemas con la tarea de upload. Así que he realizado meta prompting con chatGPT para que revise el estado y la implemente
Quiero completar las tareas pendientes 2.1 y 2.2 del cambio OpenSpec `add-candidate`, relativas a `/upload`, antes de archivar.

Contexto:
- Ya hay un commit previo con la implementación de `add-candidate`.
- `POST /candidates` ya funciona y tiene tests.
- `/upload` está definido en `docs/api-spec.yml`, pero actualmente no está implementado en backend.
- El objetivo ahora es implementar `/upload` de forma mínima, segura y alineada con la spec, sin modificar innecesariamente el resto del cambio.

Antes de tocar código:
1. Revisa:
   - `openspec/changes/add-candidate/tasks.md`
   - `openspec/changes/add-candidate/proposal.md`
   - `openspec/changes/add-candidate/design.md`, si existe
   - specs dentro de `openspec/changes/add-candidate/specs/`
   - `docs/api-spec.yml`
   - backend actual
   - frontend actual
   - tests existentes
2. Confirma exactamente qué exige la spec para `POST /upload`.
3. Confirma si ya existe alguna convención del proyecto para subida de archivos, almacenamiento, rutas estáticas o validación.
4. Si hay ambigüedad importante, no inventes arquitectura compleja: implementa la opción mínima compatible con la spec.

Alcance permitido:
- Implementar endpoint backend `POST /upload`.
- Aceptar `multipart/form-data`.
- Campo requerido: `file`.
- Permitir solo PDF y DOCX.
- Tamaño máximo: 10MB.
- Responder con `{ filePath, fileType }`.
- Devolver 400 para:
  - archivo ausente
  - tipo no permitido
  - tamaño superior al máximo
- Devolver 500 para errores internos controlados.
- Añadir tests backend para `/upload`.
- Añadir dependencia backend solo si es necesaria, por ejemplo `multer`.
- Añadir configuración de almacenamiento local si no existe otra convención.
- Añadir `.gitignore` para archivos subidos si corresponde.
- Actualizar `openspec/changes/add-candidate/tasks.md` solo cuando haya evidencia real.

Restricciones:
- No modifiques el contrato de `POST /candidates` salvo que sea estrictamente necesario.
- No cambies el modelo de datos salvo que la spec lo exija explícitamente.
- No modifiques frontend salvo que sea imprescindible para que el flujo existente funcione.
- No añadas subida real de archivos al formulario frontend salvo que ya esté especificado en las tareas.
- No implementes lectura pública de archivos ni descarga de CV si no está especificado.
- No crees autenticación/autorización nueva.
- No uses servicios externos de almacenamiento.
- No subas archivos reales al repositorio.
- No hagas cambios destructivos.
- No archives el cambio todavía.

Requisitos técnicos de seguridad:
- No usar el nombre original del archivo directamente como ruta final sin sanitizar.
- Evitar path traversal.
- Validar extensión y MIME type.
- Limitar tamaño a 10MB.
- Usar nombres de archivo únicos.
- Guardar en una carpeta controlada, por ejemplo `backend/uploads/`, solo si no existe otra convención.
- Asegurar que los archivos subidos no se versionan en Git.
- Mantener tests aislados: los tests deben limpiar cualquier archivo temporal que creen.

Plan de trabajo:
1. Inspecciona el backend y decide dónde encaja `/upload`.
2. Implementa la ruta `POST /upload`.
3. Añade tests backend para:
   - subida válida PDF
   - subida válida DOCX
   - ausencia de archivo
   - tipo no permitido
   - tamaño superior a 10MB, si es viable
   - error interno, si es viable sin sobrecomplicar
4. Ejecuta:
   - backend `npm test`
   - backend `npm run build`
   - frontend `npm test`
   - frontend `npm run build`
5. Si hay Cypress configurado y procede, ejecuta:
   - frontend `npx cypress run`
6. Marca como completadas 2.1 y 2.2 en `openspec/changes/add-candidate/tasks.md` solo si los tests y build pasan.
7. Dame un informe final.

Informe final requerido:
- Archivos creados/modificados.
- Dependencias añadidas.
- Comandos ejecutados y resultados.
- Evidencia de que `/upload` cumple `docs/api-spec.yml`.
- Evidencia de tests para `/upload`.
- Estado final de `tasks.md`.
- Riesgos o limitaciones.
- Recomendación final: listo/no listo para archivar.

Importante:
Si durante la implementación detectas que `/upload` requiere decisiones de arquitectura no documentadas, detente antes de hacer cambios grandes y explícame las opciones.

# prompt 11: Una vez revisada la implementación de la tarea y finalizadas las pruebas ejecuto el comando /commit
/commit

# Prompt 12: archivo la propuesta add-candidate
/openspec-archive-change  add-candidate

# Prompt 13: se ejecuta commit para obtener mensaje para el commit de git
/commit
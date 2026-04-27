Quiero que implementes un middleware global de manejo de errores en mi backend Express y que actualices el proyecto completo para integrarlo correctamente.

Contexto:
- Arquitectura: Controller → Service → Repository
- Uso Prisma y repository pattern
- NO uso use cases
- Tengo services con lógica de negocio
- Los controllers actualmente usan try/catch

Objetivo:
1. Crear un middleware global de errores
2. Crear un asyncHandler para evitar try/catch en controllers
3. Refactorizar TODOS los controllers para eliminar try/catch
4. Mantener la arquitectura actual (NO cambiarla)
5. NO mover lógica de services a otros lados
6. NO modificar repositories excepto si es estrictamente necesario
7. Mantener el código simple (sin sobreingeniería)

Reglas importantes:
- Los errores deben lanzarse desde el service
- El controller NO debe manejar errores manualmente
- El middleware debe centralizar la respuesta HTTP
- Mantener tipado correcto en TypeScript

Entrega esperada:
1. Nuevo archivo middleware/error.middleware.ts
2. Nuevo archivo middleware/asyncHandler.ts
3. Controllers refactorizados
4. Ejemplo de cómo conectar el middleware en app.ts
5. Explicación breve de los cambios

Antes de escribir código:
Analiza mi proyecto y confirma que entiendes la estructura actual.
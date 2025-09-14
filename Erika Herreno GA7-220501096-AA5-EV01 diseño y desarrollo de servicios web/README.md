# Servicio Web de Autenticación

Este proyecto implementa un servicio web simple en **Node.js + Express + SQLite** para cumplir con la evidencia **GA7-220501096-AA5-EV01**.

## Funcionalidad
- Registro de usuario (`/auth/register`).
- Inicio de sesión (`/auth/login`).

## Instrucciones
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor:
   ```bash
   npm start
   ```
3. Probar en Postman o curl:
   - Registro:
     ```json
     POST http://localhost:3000/auth/register
     { "username": "prueba", "password": "1234" }
     ```
   - Login:
     ```json
     POST http://localhost:3000/auth/login
     { "username": "prueba", "password": "1234" }
     ```

## Notas
- Se usa SQLite como base de datos local.
- Contraseñas encriptadas con **bcrypt**.
- El código está comentado según la evidencia solicitada.

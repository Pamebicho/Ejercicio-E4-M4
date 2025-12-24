# 🛠️ E4-M4 – Simulación de Consulta a Múltiples APIs (Asincronía)

Proyecto desarrollado como parte del **Módulo 4 – JavaScript Asíncrono** del curso  
**Desarrollo de Aplicaciones Full Stack JavaScript – Trainee V2.0**.

El objetivo del ejercicio es comprender y comparar los distintos enfoques de la
programación asíncrona en JavaScript: **Callbacks**, **Promesas** y **Async/Await**,
utilizando funciones que simulan llamadas a una API con tiempos de respuesta variables.

## 🎯 Objetivo del Ejercicio

Simular la construcción del perfil de un usuario consultando tres APIs ficticias
de forma **secuencial y dependiente**:

1. Obtener los datos del usuario.
2. Obtener los posts del usuario a partir de su ID.
3. Obtener los comentarios del primer post.

El mismo flujo se implementa utilizando tres técnicas diferentes para analizar
su legibilidad, manejo de errores y estructura.

Dentro del archivo `app.js` se separan claramente las tres partes mediante
comentarios.

## 📌 Parte 1: Callbacks (Callback Hell)

- Uso de funciones con callbacks tradicionales.
- Manejo de errores en cada nivel.
- Se observa el anidamiento excesivo de funciones
  conocido como **Callback Hell** o **Pyramid of Doom**.

## 📌 Parte 2: Promesas

- Refactorización de las funciones para que retornen `Promise`.
- Encadenamiento de llamadas usando `.then()`.
- Manejo centralizado de errores con un único `.catch()`.
- Código más lineal y legible en comparación con los callbacks.

## 📌 Parte 3: Async / Await

- Uso de funciones `async` y la palabra clave `await`.
- Manejo de errores con `try...catch`.
- Código asíncrono con apariencia síncrona, mejorando notablemente
  la claridad y mantenibilidad.

## ▶️ Ejecución

1. Clonar el repositorio:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   ```

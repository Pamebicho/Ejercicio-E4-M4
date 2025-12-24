/*
  🛠️ E4-M4 Ejercicio - Simulación de Consulta a Múltiples APIs (Asincronía)
  Un único archivo app.js con 3 partes:
  1) Callbacks (Callback Hell)
  2) Promesas (.then/.catch)
  3) Async/Await (try/catch)

  NOTA: Las funciones simuladas originales NO se modifican.
*/

// Código Base (NO MODIFICAR)//

// API para obtener datos de un usuario
const obtenerUsuario = (id, callback) => {
  // Simula una demora aleatoria entre 0.5 y 1.5 segundos
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    // Simula un posible error
    if (!id) {
      callback("Error: ID de usuario no proporcionado.", null);
      return;
    }
    console.log(`Buscando usuario con ID: ${id}...`);
    const usuario = {
      id: id,
      nombre: "John Doe",
      email: "john.doe@example.com",
    };
    callback(null, usuario);
  }, demora);
};

// API para obtener los posts de un usuario
const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) {
      callback(
        "Error: ID de usuario no proporcionado para buscar posts.",
        null
      );
      return;
    }
    console.log(`Buscando posts del usuario con ID: ${userId}...`);
    const posts = [
      { id: 101, titulo: "Mi primer post", contenido: "..." },
      { id: 102, titulo: "Mi segundo post", contenido: "..." },
    ];
    callback(null, posts);
  }, demora);
};

// API para obtener los comentarios de un post
const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) {
      callback(
        "Error: ID de post no proporcionado para buscar comentarios.",
        null
      );
      return;
    }
    console.log(`Buscando comentarios del post con ID: ${postId}...`);
    const comentarios = [
      { id: 1, texto: "¡Excelente post!" },
      { id: 2, texto: "Muy informativo, gracias." },
    ];
    callback(null, comentarios);
  }, demora);
};

// PARTE 1: Callbacks (Callback Hell / Pyramid of Doom)//

console.log("==============================================");
console.log("PARTE 1 - Callbacks (Callback Hell)");
console.log("==============================================");

obtenerUsuario(1, (errorUsuario, usuario) => {
  if (errorUsuario) {
    console.error(errorUsuario);
    return;
  }

  obtenerPosts(usuario.id, (errorPosts, posts) => {
    if (errorPosts) {
      console.error(errorPosts);
      return;
    }

    // Validación defensiva: si no hay posts, no se puede continuar
    if (!Array.isArray(posts) || posts.length === 0) {
      console.error(
        "Error: el usuario no tiene posts para obtener comentarios."
      );
      return;
    }

    obtenerComentarios(posts[0].id, (errorComentarios, comentarios) => {
      if (errorComentarios) {
        console.error(errorComentarios);
        return;
      }

      console.log("✅ Comentarios obtenidos (Callbacks):", comentarios);
    });
  });
});

// PARTE 2: Refactorización a Promesas (.then / .catch)//

/*
  Ahora se crean funciones nuevas que RETORNAN Promesas.
  No aceptan callbacks.
*/

const obtenerUsuarioPromesa = (id) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!id) {
        reject("Error: ID de usuario no proporcionado.");
        return;
      }
      console.log(`Buscando usuario con ID: ${id}... (Promesa)`);
      const usuario = {
        id: id,
        nombre: "John Doe",
        email: "john.doe@example.com",
      };
      resolve(usuario);
    }, demora);
  });
};

const obtenerPostsPromesa = (userId) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!userId) {
        reject("Error: ID de usuario no proporcionado para buscar posts.");
        return;
      }
      console.log(`Buscando posts del usuario con ID: ${userId}... (Promesa)`);
      const posts = [
        { id: 101, titulo: "Mi primer post", contenido: "..." },
        { id: 102, titulo: "Mi segundo post", contenido: "..." },
      ];
      resolve(posts);
    }, demora);
  });
};

const obtenerComentariosPromesa = (postId) => {
  return new Promise((resolve, reject) => {
    const demora = Math.random() * 1000 + 500;
    setTimeout(() => {
      if (!postId) {
        reject("Error: ID de post no proporcionado para buscar comentarios.");
        return;
      }
      console.log(
        `Buscando comentarios del post con ID: ${postId}... (Promesa)`
      );
      const comentarios = [
        { id: 1, texto: "¡Excelente post!" },
        { id: 2, texto: "Muy informativo, gracias." },
      ];
      resolve(comentarios);
    }, demora);
  });
};

// Ejecutar Parte 2
console.log("==============================================");
console.log("PARTE 2 - Promesas (.then / .catch)");
console.log("==============================================");

obtenerUsuarioPromesa(1)
  .then((usuario) => {
    return obtenerPostsPromesa(usuario.id);
  })
  .then((posts) => {
    if (!Array.isArray(posts) || posts.length === 0) {
      throw new Error(
        "Error: el usuario no tiene posts para obtener comentarios."
      );
    }
    return obtenerComentariosPromesa(posts[0].id);
  })
  .then((comentarios) => {
    console.log("✅ Comentarios obtenidos (Promesas):", comentarios);
  })
  .catch((error) => {
    // Si usamos throw new Error(...) llega como Error, si reject(...) llega como string.
    console.error("❌ Error en Promesas:", error?.message || error);
  });

// PARTE 3: Async/Await (try / catch)//

console.log("==============================================");
console.log("PARTE 3 - Async/Await (try / catch)");
console.log("==============================================");

async function mostrarPerfilDeUsuario() {
  try {
    const usuario = await obtenerUsuarioPromesa(1);
    const posts = await obtenerPostsPromesa(usuario.id);

    if (!Array.isArray(posts) || posts.length === 0) {
      throw new Error(
        "Error: el usuario no tiene posts para obtener comentarios."
      );
    }

    const comentarios = await obtenerComentariosPromesa(posts[0].id);
    console.log("✅ Comentarios obtenidos (Async/Await):", comentarios);
  } catch (error) {
    console.error("❌ Error en Async/Await:", error?.message || error);
  }
}

mostrarPerfilDeUsuario();

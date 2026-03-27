// SISTEMA DE NOTAS MARKDOWN
// ctrl + d : selecciona todos los elementos con la misma palabra

/* UTILIDADES: aquellos fragmentos de codigo diseñados para realizar una tarea especifica comun y repetitiva, son las herramientas que usas para manipular datos, formatear fechas o validar información sin tener que reescribir la lógica cada vez*/

/* UTILIDADES DE TEXTO: Esa sección no es un comentario cualquiera. Es JSDoc, un estándar que los editores de código (como VS Code) leen para darte ayuda visual.

@param {string} content: Define que la función espera recibir una entrada llamada content y que DEBE ser una cadena de texto.

@returns {string}: Indica qué tipo de dato va a devolver la función.

Beneficio: Cuando escribas el nombre de la función en otra parte, el editor te mostrará un cuadrito flotante explicándote exactamente qué enviarle, ¡sin que tengas que abrir el archivo de la función! */

/* función de validacion que el contenido existe, para evitar escribir lo mismo muchas veces */

/**
 * Verifica si el contenido es válido (no nulo, definido o vacío)
 * @param {string} content 
 * @returns {boolean}
 */
function isValidContent(content) {
  return content !== undefined && content !== null && content.trim() !== "";
}

/**
 * Extrae el título de una nota desde su contenido
 * @param {string} content - Contenido de la nota
 * @returns {string} Título derivado del contenido
 */
function deriveTitle(content) {
  if (!isValidContent(content)) {
    return "Sin título";
  }

  // Obtenemos la primera línea dividiendo por el salto de línea
  const lines = content.trim().split("\n");
  let firstLine = lines[0].trim();

  if (firstLine === "") {
    return "Sin título";
  }

  // Limitamos la longitud a 50 caracteres
  if (firstLine.length > 50) {
    firstLine = firstLine.slice(0, 50) + "...";
  }

  return firstLine;
}

/**
 * Extrae un resumen corto del contenido de la nota
 * @param {string} content - Contenido de la nota
 * @param {number} maxLen - Longitud máxima del resumen (opcional)
 * @returns {string} Resumen del contenido
 */
function deriveExcerpt(content, maxLen) {
  if (!isValidContent(content)) {
    return "";
  }

  const maxLength = maxLen ?? 100; // Si es null/undefined, usa 100
  const cleanContent = content.trim();

  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }

  return cleanContent.slice(0, maxLength) + "...";
}

/**
 * Genera un ID único basado en la fecha actual
 * @returns {number} Timestamp
 */
function generateId() {
  return Date.now();
}

/* ----------------------------------------------------------
FUNCIONES CRUD DE NOTAS
---------------------------------------------------------
*/

function createNote(content, title) {
  if (!isValidContent(content)) {
    return null;
  }

  const currentTime = Date.now();
  
  // Si no hay título, lo derivamos del contenido
  const noteTitle = (title !== undefined && title !== null && title !== "") 
    ? title 
    : deriveTitle(content);

  return {
    id: generateId(),
    content: content,
    title: noteTitle,
    excerpt: deriveExcerpt(content, 100),
    createdAt: currentTime,
    updatedAt: currentTime,
    favorite: false,
  };
}

/* ----------------------------------------------------------------------
STORE DE NOTAS
----------------------------------------------------------------------
*/

function createNotesStore() {
  let notes = [];

  function addNote(content, title) {
    const newNote = createNote(content, title);
    if (!newNote) {
      return { success: false, message: "El contenido no puede estar vacío" };
    }
    notes.push(newNote);
    return { success: true, note: newNote };
  }

  function getAllNotes() {
    return notes.map(note => ({ ...note }));
  }

  function getNoteById(noteId) {
    const foundNote = notes.find(note => note.id === noteId);
    return foundNote ? { ...foundNote } : null;
  }

  function updateNote(noteId, updates) {
    const noteToUpdate = notes.find(note => note.id === noteId);
    
    if (!noteToUpdate) {
      return { success: false, message: "Nota no encontrada" };
    }

    // Si se actualiza el contenido, recalculamos título y resumen
    if (updates.content !== undefined) {
      if (!isValidContent(updates.content)) {
        return { success: false, message: "El contenido no puede estar vacío" };
      }
      noteToUpdate.content = updates.content;
      noteToUpdate.title = deriveTitle(updates.content);
      noteToUpdate.excerpt = deriveExcerpt(updates.content, 100);
    }

    // Si viene un título específico en el update, lo priorizamos
    if (updates.title) {
      noteToUpdate.title = updates.title;
    }

    if (updates.favorite !== undefined) {
      noteToUpdate.favorite = updates.favorite;
    }

    noteToUpdate.updatedAt = Date.now();
    return { success: true, note: { ...noteToUpdate } };
  }

  function deleteNote(noteId) {
    const initialLength = notes.length;
    notes = notes.filter(note => note.id !== noteId);

    if (notes.length === initialLength) {
      return { success: false, message: "Nota no encontrada" };
    }
    return { success: true, message: "Nota eliminada exitosamente" };
  }

  function searchNotes(query) {
    if (!query || query.trim() === "") return [];
    
    const normalizedQuery = query.toLowerCase().trim();
    return notes
      .filter(note => 
        note.title.toLowerCase().includes(normalizedQuery) || 
        note.content.toLowerCase().includes(normalizedQuery)
      )
      .map(note => ({ ...note }));
  }

  function getNotesOrderedByDate() {
    return [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function getFavoriteNotes() {
    return notes.filter(note => note.favorite).map(note => ({ ...note }));
  }

  function getNotesCount() {
    return notes.length;
  }

  // Retornamos el API del store
  return {
    addNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote,
    searchNotes,
    getNotesOrderedByDate,
    getFavoriteNotes,
    getNotesCount,
  };
}

// 1. Inicializamos nuestro Store
const miBlog = createNotesStore();

console.log("--- 📝 Probando Creación de Notas ---");

// Creamos una nota con título automático
miBlog.addNote(
  "Aprender JavaScript es divertido\nLas utilidades nos ayudan a escribir código más limpio y reutilizable.",
);

// Creamos una nota con título personalizado
miBlog.addNote(
  "Comprar leche y pan para la cena.",
  "Lista de Super"
);

// 2. Verificamos cuántas notas tenemos
console.log("Total de notas:", miBlog.getNotesCount()); // Debería ser 2

// 3. Probando la búsqueda
console.log("\n--- 🔍 Probando Búsqueda ---");
const resultados = miBlog.searchNotes("divertido");
console.log("Resultado de búsqueda:", resultados[0]?.title); 
// Debería mostrar: "Aprender JavaScript es divertido"

// 4. Marcar como favorita y actualizar
console.log("\n--- ⭐ Probando Favoritos y Update ---");
const todas = miBlog.getAllNotes();
const idPrimeraNota = todas[0].id;

miBlog.updateNote(idPrimeraNota, { favorite: true });

const favoritas = miBlog.getFavoriteNotes();
console.log("Notas favoritas:", favoritas.length); // Debería ser 1
console.log("Título favorita:", favoritas[0].title);

// 5. Probando seguridad (Inmutabilidad)
console.log("\n--- 🛡️ Probando Seguridad del Store ---");
const notaExtraida = miBlog.getNoteById(idPrimeraNota);
notaExtraida.title = "HACKEADO"; // Intentamos cambiarlo desde fuera

const notaEnStore = miBlog.getNoteById(idPrimeraNota);
console.log("¿Se cambió el título en el Store?:", notaEnStore.title === "HACKEADO" ? "SÍ (Mal)" : "NO (Bien, el store es seguro)");

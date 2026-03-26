// SISTEMA DE NOTAS MARKDOWN
// ctrl + d : selecciona todos los elementos con la misma palabra 

/* UTILIDADES: aquellos fragmentos de codigo diseñados para realizar una tarea especifica comun y repetitiva, son las herramientas que usas para manipular datos, formatear fechas o validar información sin tener que reescribir la lógica cada vez*/

function generateId() {
    const timestamp = Date.now(); // cuenta los milisegundos desde 1970
    return timestamp;
}

function validatedNoteId(noteId) {
    if(noteId === undefined || noteId === null || noteId === ""){
        return 'Error: ID invalido';
    }
}

/* 
-------------------------------------------------------
FUNCIONES CRUD DE NOTAS
-------------------------------------------------------
*/

function createNote(content, title) {
    const trimmedContent = content.trim();
    
    if(trimmedContent === ''){
        return 'Error: El contenido no puede estar vacio';
    }

    const noteId = generateId();
    const currentTime = Date.now();
    const noteTitle = title || 'Nota sin titulo';
    const notaExcerpt = content.length > 100 ? `${content.slice(0,100)}...`   : content;

    const noteInfo = `
        ID: ${noteId} | Título: ${noteTitle} | Contenido: ${content} | Excerpt: ${notaExcerpt} | Creado: ${currentTime} | Actualizado: ${currentTime} 
    
    `

    return noteInfo;
}


function updateNote(noteId, newContent) {

    validatedNoteId(noteId);

    const trimmedContent = content.trim();
    
    if(trimmedContent === ''){
        return 'Error: El contenido no puede estar vacio';
    }

    const currentTime = Date.now();
    const noteTitle = title || 'Nota sin titulo';
    const notaExcerpt = newContent.length > 100 ? `${newContent.slice(0,100)}...`   : content;

    const updateNoteInfo = `
        ID: ${noteId} | Título: ${noteTitle} | Contenido: ${newContent} | Excerpt: ${notaExcerpt} | Creado: ${currentTime} | Actualizado: ${currentTime} 
    
    `

    return updateNoteInfo;
}

function deleteNote(noteId){

    validatedNoteId(noteId);

    const message = `Nota con el ID: ${noteId}, fue eliminada`

    return message;
}

function listNotes(){
    const message = 'Listando todas las notas disponibles... ';
    return message;
}


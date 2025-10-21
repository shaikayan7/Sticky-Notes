const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

// Load saved notes
window.onload = () => {
  const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  savedNotes.forEach(noteText => {
    createNote(noteText);
  });
};

// Add new note
addNoteBtn.addEventListener("click", () => {
  createNote("");
});

function createNote(text = "") {
  // Note container
  const noteDiv = document.createElement("div");
  noteDiv.classList.add("note");

  // Textarea
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.width = "100%";
  textarea.style.height = "80%";

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "×";
  deleteBtn.classList.add("deleteBtn");

  deleteBtn.addEventListener("click", () => {
    noteDiv.remove();
    saveNotes();
  });

  // Save changes on input
  textarea.addEventListener("input", saveNotes);

  // Append
  noteDiv.appendChild(deleteBtn);
  noteDiv.appendChild(textarea);
  notesContainer.appendChild(noteDiv);

  saveNotes();
}

// Save all notes to localStorage
function saveNotes() {
  const notes = [];
  document.querySelectorAll(".note textarea").forEach(note => {
    notes.push(note.value);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

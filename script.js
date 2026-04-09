const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];
displayNotes();

function addNote() {
  const text = noteInput.value.trim();
  if (text === "") {
    alert("Please write something!");
    return;
  }

  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));

  noteInput.value = "";
  displayNotes();
}

function displayNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${note}
      <button class="delete-btn" onclick="deleteNote(${index})">X</button>
    `;
    notesList.appendChild(li);
  });
}

function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}